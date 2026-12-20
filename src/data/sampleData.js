/**
 * Sample demo data for the WarmthLink NGO Dashboard prototype.
 * All records below are fictional placeholder data loaded on first launch
 * and stored locally in the browser via localStorage.
 */

export const STORAGE_KEYS = {
  donations: 'warmthlink_donations_v1',
  requests: 'warmthlink_requests_v1',
  allocations: 'warmthlink_allocations_v1',
}

export const DONATION_CATEGORIES = ['Blankets', 'Clothes', 'Sweaters', 'Other']
export const DONATION_STATUSES = ['Available', 'Partially Allocated', 'Reserved', 'Distributed']
export const REQUEST_PRIORITIES = ['High', 'Medium', 'Low']
export const ALLOCATION_STATUSES = ['Pending', 'In Progress', 'Distributed']

/**
 * Normalizes legacy allocation status names (e.g. from earlier localStorage saves)
 * into the three standard distribution statuses: Pending, In Progress, Distributed.
 */
export function normalizeAllocationStatus(status) {
  if (status === 'Completed' || status === 'Distributed') return 'Distributed'
  if (status === 'In Transit' || status === 'In Progress') return 'In Progress'
  return 'Pending'
}

function safeText(value, fallback = '') {
  return typeof value === 'string' ? value.trim() : fallback
}

function safeWholeNumber(value, fallback = 0) {
  const number = Number(value)
  return Number.isFinite(number) ? Math.max(0, Math.floor(number)) : fallback
}

function normalizeDonation(donation, index) {
  if (!donation || typeof donation !== 'object') return null

  const quantity = safeWholeNumber(donation.quantity)
  let availableQuantity = safeWholeNumber(donation.availableQuantity)
  availableQuantity = quantity > 0 ? Math.min(availableQuantity, quantity) : availableQuantity

  const category = DONATION_CATEGORIES.includes(donation.category)
    ? donation.category
    : 'Other'
  const status = availableQuantity === 0
    ? 'Distributed'
    : DONATION_STATUSES.includes(donation.status)
      ? donation.status
      : 'Available'

  return {
    id: safeText(donation.id, `don-restored-${index}`),
    itemName: safeText(donation.itemName, 'Unnamed Donation'),
    category,
    quantity,
    availableQuantity,
    location: safeText(donation.location, 'Location unavailable'),
    status,
  }
}

function normalizeRequest(request, index) {
  if (!request || typeof request !== 'object') return null

  const quantityNeeded = safeWholeNumber(request.quantityNeeded)
  const allocatedQuantity = Math.min(
    safeWholeNumber(request.allocatedQuantity),
    quantityNeeded
  )
  const category = DONATION_CATEGORIES.includes(request.category)
    ? request.category
    : 'Other'

  let status = safeText(request.status)
  if (status !== 'Matched' && status !== 'Fulfilled' && status !== 'Partially Matched') {
    status = 'Pending'
  }
  if (allocatedQuantity >= quantityNeeded && quantityNeeded > 0 && status !== 'Fulfilled') {
    status = 'Matched'
  } else if (allocatedQuantity > 0 && allocatedQuantity < quantityNeeded) {
    status = 'Partially Matched'
  }

  return {
    id: safeText(request.id, `req-restored-${index}`),
    communityName: safeText(request.communityName, 'Unnamed Community'),
    requiredItem: safeText(request.requiredItem, 'Unspecified Item'),
    category,
    quantityNeeded,
    allocatedQuantity,
    location: safeText(request.location, 'Location unavailable'),
    priority: REQUEST_PRIORITIES.includes(request.priority) ? request.priority : 'Medium',
    status,
  }
}

function normalizeAllocation(allocation, index) {
  if (!allocation || typeof allocation !== 'object') return null

  return {
    id: safeText(allocation.id, `alloc-restored-${index}`),
    matchKey: safeText(allocation.matchKey),
    requestId: safeText(allocation.requestId),
    donationId: safeText(allocation.donationId),
    donationItem: safeText(allocation.donationItem, 'Unspecified Item'),
    communityName: safeText(allocation.communityName, 'Unnamed Community'),
    quantityAllocated: safeWholeNumber(allocation.quantityAllocated),
    location: safeText(allocation.location, 'Location unavailable'),
    date: safeText(allocation.date, ''),
    status: normalizeAllocationStatus(allocation.status),
  }
}

function normalizeStoredArray(key, values) {
  if (!Array.isArray(values)) return null

  if (key === STORAGE_KEYS.donations) {
    return values.map(normalizeDonation).filter(Boolean)
  }
  if (key === STORAGE_KEYS.requests) {
    return values.map(normalizeRequest).filter(Boolean)
  }
  if (key === STORAGE_KEYS.allocations) {
    return values.map(normalizeAllocation).filter(Boolean)
  }
  return values
}

export const INITIAL_DONATIONS = [
  {
    id: 'don-101',
    itemName: 'Heavy Wool Blankets',
    category: 'Blankets',
    quantity: 120,
    availableQuantity: 84,
    location: 'Northside Hub Warehouse',
    status: 'Partially Allocated',
  },
  {
    id: 'don-102',
    itemName: 'Insulated Winter Jackets',
    category: 'Clothes',
    quantity: 85,
    availableQuantity: 85,
    location: 'Central Relief Depot',
    status: 'Available',
  },
  {
    id: 'don-103',
    itemName: 'Knit Thermal Sweaters',
    category: 'Sweaters',
    quantity: 140,
    availableQuantity: 92,
    location: 'Eastside Community Center',
    status: 'Partially Allocated',
  },
  {
    id: 'don-104',
    itemName: 'Fleece Scarves & Gloves Sets',
    category: 'Other',
    quantity: 95,
    availableQuantity: 60,
    location: 'Westpark Storage Unit',
    status: 'Reserved',
  },
  {
    id: 'don-105',
    itemName: 'Children Quilted Blankets',
    category: 'Blankets',
    quantity: 60,
    availableQuantity: 42,
    location: 'Northside Hub Warehouse',
    status: 'Available',
  },
]

export const INITIAL_REQUESTS = [
  {
    id: 'req-201',
    communityName: 'Riverbend Night Shelter',
    requiredItem: 'Heavy Wool Blankets',
    category: 'Blankets',
    quantityNeeded: 40,
    location: 'Riverbend District',
    priority: 'High',
    status: 'Pending',
  },
  {
    id: 'req-202',
    communityName: 'Oakridge Family Housing',
    requiredItem: 'Insulated Winter Jackets',
    category: 'Clothes',
    quantityNeeded: 30,
    location: 'Oakridge East',
    priority: 'High',
    status: 'Pending',
  },
  {
    id: 'req-203',
    communityName: 'Harborview Senior Care',
    requiredItem: 'Knit Thermal Sweaters',
    category: 'Sweaters',
    quantityNeeded: 25,
    location: 'Harborview Quarter',
    priority: 'Medium',
    status: 'Pending',
  },
  {
    id: 'req-204',
    communityName: 'Pinecrest Youth Outreach',
    requiredItem: 'Fleece Scarves & Gloves Sets',
    category: 'Other',
    quantityNeeded: 35,
    location: 'Pinecrest South',
    priority: 'Low',
    status: 'Pending',
  },
]

export const INITIAL_ALLOCATIONS = [
  {
    id: 'alloc-301',
    donationItem: 'Heavy Wool Blankets',
    communityName: 'Old Town Transit Shelter',
    quantityAllocated: 36,
    location: 'Old Town',
    date: '2026-12-14',
    status: 'Distributed',
  },
  {
    id: 'alloc-302',
    donationItem: 'Knit Thermal Sweaters',
    communityName: 'Cedar Lane Outreach',
    quantityAllocated: 48,
    location: 'Cedar Lane',
    date: '2026-12-16',
    status: 'Distributed',
  },
  {
    id: 'alloc-303',
    donationItem: 'Fleece Scarves & Gloves Sets',
    communityName: 'Maplewood Community Kitchen',
    quantityAllocated: 35,
    location: 'Maplewood',
    date: '2026-12-19',
    status: 'In Progress',
  },
  {
    id: 'alloc-304',
    donationItem: 'Children Quilted Blankets',
    communityName: 'Westpark Family Center',
    quantityAllocated: 18,
    location: 'Westpark',
    date: '2026-12-20',
    status: 'Pending',
  },
]

/**
 * Safely read an array from localStorage, falling back to default sample data
 * on first launch or if stored JSON cannot be parsed.
 */
export function loadStoredArray(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return fallback.map((item) => ({ ...item }))
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return fallback.map((item) => ({ ...item }))
    return normalizeStoredArray(key, parsed) || fallback.map((item) => ({ ...item }))
  } catch {
    return fallback.map((item) => ({ ...item }))
  }
}

/**
 * Safely save an array to localStorage.
 */
export function saveStoredArray(key, data) {
  try {
    window.localStorage.setItem(key, JSON.stringify(data))
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}
