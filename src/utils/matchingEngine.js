/**
 * WarmthLink — Rule-Based Smart Donation Matching Engine
 * Pure JavaScript logic (no external packages or paid AI APIs).
 *
 * Rules:
 * 1. Consider only donations with availableQuantity > 0.
 * 2. Normalize and match strictly within the SAME item category.
 * 3. Order pending/partial requests by priority (High -> Medium -> Low),
 *    preserving existing order within the same priority.
 * 4. Deduct each suggested allocation from a temporary stock pool so
 *    two requests never get promised the same units twice.
 * 5. Compute matched quantity, remaining unfulfilled quantity, and status.
 */

const PRIORITY_RANK = {
  High: 0,
  Medium: 1,
  Low: 2,
}

const KNOWN_CATEGORY_KEYWORDS = {
  Blankets: ['blanket', 'quilt', 'duvet', 'comforter'],
  Clothes: ['jacket', 'coat', 'pant', 'trouser', 'clothes', 'clothing', 'parka', 'hoodie', 'shirt'],
  Sweaters: ['sweater', 'pullover', 'cardigan', 'knit', 'jumper', 'fleece top'],
  Other: ['scarf', 'scarves', 'glove', 'sock', 'beanie', 'hat', 'cap', 'mitten', 'thermal'],
}

/**
 * Safely resolve a category for any request.
 * Uses the explicit category when present; falls back to simple keyword
 * detection for older localStorage records saved before category was required.
 */
export function resolveRequestCategory(request) {
  if (request.category && typeof request.category === 'string') {
    return request.category.trim()
  }

  const itemText = (request.requiredItem || '').toLowerCase()
  for (const [category, keywords] of Object.entries(KNOWN_CATEGORY_KEYWORDS)) {
    if (keywords.some((word) => itemText.includes(word))) {
      return category
    }
  }

  return 'Other'
}

/**
 * Returns how many units a community request still needs.
 */
export function getRemainingRequestQty(request) {
  const needed = Math.max(Number(request.quantityNeeded) || 0, 0)
  const alreadyAllocated = Math.max(Number(request.allocatedQuantity) || 0, 0)
  return Math.max(needed - alreadyAllocated, 0)
}

/**
 * Runs deterministic category-based matching across available donations
 * and unfulfilled community requests.
 *
 * Does NOT mutate the input arrays.
 */
export function runDonationMatching(donations, requests) {
  // 1. Copy available donations into a temporary stock pool
  const stockPool = donations
    .filter((don) => Number(don.availableQuantity) > 0)
    .map((don) => ({
      id: don.id,
      itemName: don.itemName,
      category: (don.category || '').trim(),
      location: don.location,
      remainingStock: Math.max(Math.floor(Number(don.availableQuantity) || 0), 0),
      originalAvailable: Math.max(Math.floor(Number(don.availableQuantity) || 0), 0),
    }))

  // 2. Select requests that still need units and sort by priority (stable tie-break)
  const activeRequests = requests
    .map((req, originalIndex) => ({
      ...req,
      category: resolveRequestCategory(req),
      alreadyAllocated: Math.max(Math.floor(Number(req.allocatedQuantity) || 0), 0),
      remainingNeed: getRemainingRequestQty(req),
      originalIndex,
    }))
    .filter((req) => req.remainingNeed > 0 && req.status !== 'Matched' && req.status !== 'Fulfilled')
    .sort((a, b) => {
      const rankA = PRIORITY_RANK[a.priority] ?? 99
      const rankB = PRIORITY_RANK[b.priority] ?? 99
      if (rankA !== rankB) return rankA - rankB
      return a.originalIndex - b.originalIndex
    })

  // 3. Allocate strictly from donations in the EXACT same category
  const matches = activeRequests.map((req) => {
    const reqCategoryNormalized = req.category.toLowerCase()
    let stillNeeded = req.remainingNeed
    const sourceDonations = []

    // Prefer same-category donations with available stock
    for (const stock of stockPool) {
      if (stillNeeded <= 0) break
      if (stock.category.toLowerCase() !== reqCategoryNormalized) continue
      if (stock.remainingStock <= 0) continue

      const takeQty = Math.min(stock.remainingStock, stillNeeded)
      stock.remainingStock -= takeQty
      stillNeeded -= takeQty

      sourceDonations.push({
        donationId: stock.id,
        itemName: stock.itemName,
        category: stock.category,
        location: stock.location,
        quantity: takeQty,
      })
    }

    const matchedQuantity = req.remainingNeed - stillNeeded
    const remainingQuantity = stillNeeded

    let matchStatus = 'Unfulfilled'
    if (matchedQuantity === req.remainingNeed && req.remainingNeed > 0) {
      matchStatus = 'Fully Matched'
    } else if (matchedQuantity > 0 && remainingQuantity > 0) {
      matchStatus = 'Partially Matched'
    }

    return {
      matchKey: `${req.id}::${sourceDonations.map((s) => `${s.donationId}:${s.quantity}`).join('|')}`,
      requestId: req.id,
      communityName: req.communityName,
      requiredItem: req.requiredItem,
      category: req.category,
      location: req.location,
      priority: req.priority,
      quantityNeeded: req.quantityNeeded,
      previouslyAllocated: req.alreadyAllocated,
      requestedRemaining: req.remainingNeed,
      matchedQuantity,
      remainingQuantity,
      matchStatus,
      sourceDonations,
    }
  })

  // 4. Build summary figures
  const summary = matches.reduce(
    (acc, item) => {
      acc.requestsChecked += 1
      acc.totalRequested += item.requestedRemaining
      acc.totalMatched += item.matchedQuantity
      acc.totalUnfulfilled += item.remainingQuantity

      if (item.matchStatus === 'Fully Matched') acc.fullyMatchedCount += 1
      if (item.matchStatus === 'Partially Matched') acc.partiallyMatchedCount += 1
      if (item.matchStatus === 'Unfulfilled') acc.unfulfilledCount += 1

      return acc
    },
    {
      requestsChecked: 0,
      totalRequested: 0,
      totalMatched: 0,
      totalUnfulfilled: 0,
      fullyMatchedCount: 0,
      partiallyMatchedCount: 0,
      unfulfilledCount: 0,
    }
  )

  return {
    matches,
    summary,
    remainingStockPool: stockPool,
  }
}
