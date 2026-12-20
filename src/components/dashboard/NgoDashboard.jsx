import { useEffect, useRef, useState } from 'react'
import {
  INITIAL_ALLOCATIONS,
  INITIAL_DONATIONS,
  INITIAL_REQUESTS,
  STORAGE_KEYS,
  loadStoredArray,
  normalizeAllocationStatus,
  saveStoredArray,
} from '../../data/sampleData'
import { getRemainingRequestQty, runDonationMatching } from '../../utils/matchingEngine'
import DashboardSidebar from './DashboardSidebar'
import OverviewPanel from './OverviewPanel'
import DonationsPanel from './DonationsPanel'
import RequestsPanel from './RequestsPanel'
import MatchingPanel from './MatchingPanel'
import AllocationsPanel from './AllocationsPanel'
import ReportsPanel from './ReportsPanel'
import '../../dashboard.css'

const SECTION_META = {
  overview: {
    title: 'NGO Overview',
    subtitle: 'Winter relief summary using sample prototype data',
  },
  donations: {
    title: 'Donations',
    subtitle: 'Add, review, filter, and remove winter essential entries',
  },
  requests: {
    title: 'Community Requests',
    subtitle: 'Track and log winter supply needs across neighborhoods',
  },
  matching: {
    title: 'Donation Matching',
    subtitle: 'Rule-based same-category matching with stock validation',
  },
  allocations: {
    title: 'Allocation & Distribution Tracking',
    subtitle: 'Track confirmed allocations and update simulated distribution status',
  },
  reports: {
    title: 'Reports',
    subtitle: 'Live breakdown of your current sample inventory and requests',
  },
}

function NgoDashboard({ onBackHome }) {
  const [activeTab, setActiveTab] = useState('overview')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const allocatedMatchKeys = useRef(new Set())

  // Persistent prototype state loaded from localStorage (or sample defaults on first launch)
  const [donations, setDonations] = useState(() =>
    loadStoredArray(STORAGE_KEYS.donations, INITIAL_DONATIONS)
  )
  const [requests, setRequests] = useState(() =>
    loadStoredArray(STORAGE_KEYS.requests, INITIAL_REQUESTS)
  )
  const [allocations, setAllocations] = useState(() =>
    loadStoredArray(STORAGE_KEYS.allocations, INITIAL_ALLOCATIONS).map((alloc) => ({
      ...alloc,
      status: normalizeAllocationStatus(alloc.status),
    }))
  )

  useEffect(() => {
    allocatedMatchKeys.current = new Set(
      allocations
        .map((allocation) => allocation.matchKey)
        .filter(Boolean)
    )
  }, [allocations])

  // Persist every update to localStorage
  useEffect(() => {
    saveStoredArray(STORAGE_KEYS.donations, donations)
  }, [donations])

  useEffect(() => {
    saveStoredArray(STORAGE_KEYS.requests, requests)
  }, [requests])

  useEffect(() => {
    saveStoredArray(STORAGE_KEYS.allocations, allocations)
  }, [allocations])

  // Close mobile sidebar on Escape
  useEffect(() => {
    if (!isSidebarOpen) return
    const handleKey = (event) => {
      if (event.key === 'Escape') setIsSidebarOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isSidebarOpen])

  const handleAddDonation = (newDonation) => {
    setDonations((prev) => [newDonation, ...prev])
  }

  const handleDeleteDonation = (donationId) => {
    setDonations((prev) => prev.filter((item) => item.id !== donationId))
  }

  const handleAddRequest = (newRequest) => {
    setRequests((prev) => [newRequest, ...prev])
  }

  /**
   * Applies one or more rule-based match suggestions safely.
   * Re-validates against CURRENT stock and remaining request need so
   * duplicate or excessive allocations can never occur.
   */
  const applySuggestions = (suggestions) => {
    const today = new Date().toISOString().slice(0, 10)

    // Work on cloned copies before committing state updates
    const nextDonations = donations.map((d) => ({ ...d }))
    const nextRequests = requests.map((r) => ({ ...r }))
    const newAllocations = []
    let totalUnitsAllocated = 0

    const liveMatching = runDonationMatching(donations, requests)
    const liveMatchesByKey = new Map(
      liveMatching.matches
        .filter((match) => match.matchKey)
        .map((match) => [match.matchKey, match])
    )

    for (const suggestion of suggestions) {
      if (!suggestion.matchKey) continue

      const liveSuggestion = liveMatchesByKey.get(suggestion.matchKey)
      if (
        !liveSuggestion ||
        allocations.some((existing) => existing.matchKey === liveSuggestion.matchKey) ||
        allocatedMatchKeys.current.has(liveSuggestion.matchKey)
      ) {
        continue
      }

      if (liveSuggestion.matchedQuantity <= 0) continue

      const targetReq = nextRequests.find((r) => r.id === liveSuggestion.requestId)
      if (!targetReq) continue

      let reqRemaining = getRemainingRequestQty(targetReq)
      if (reqRemaining <= 0) continue

      let reqAdded = 0

      // Prevent allocating the exact same match key twice
      for (const source of liveSuggestion.sourceDonations || []) {
        if (reqRemaining <= 0) break

        const targetDon = nextDonations.find((d) => d.id === source.donationId)
        if (!targetDon) continue

        // Strict category check (defense in depth)
        if (
          (targetDon.category || '').trim().toLowerCase() !==
          (liveSuggestion.category || '').trim().toLowerCase()
        ) {
          continue
        }

        const safeQty = Math.min(
          Math.floor(Number(source.quantity) || 0),
          Math.floor(Number(targetDon.availableQuantity) || 0),
          reqRemaining
        )

        if (safeQty <= 0) continue

        // Deduct from available donation stock
        targetDon.availableQuantity -= safeQty
        targetDon.status =
          targetDon.availableQuantity === 0 ? 'Distributed' : 'Partially Allocated'

        // Track allocation record (starts as Pending distribution)
        newAllocations.push({
          id: `alloc-${Date.now()}-${Math.floor(Math.random() * 10000)}-${newAllocations.length}`,
          matchKey: liveSuggestion.matchKey || '',
          requestId: targetReq.id,
          donationId: targetDon.id,
          donationItem: targetDon.itemName,
          communityName: targetReq.communityName,
          quantityAllocated: safeQty,
          location: targetReq.location,
          date: today,
          status: 'Pending',
        })

        reqRemaining -= safeQty
        reqAdded += safeQty
        totalUnitsAllocated += safeQty
      }

      if (reqAdded > 0) {
        allocatedMatchKeys.current.add(liveSuggestion.matchKey)
        const updatedAllocated = (Number(targetReq.allocatedQuantity) || 0) + reqAdded
        targetReq.allocatedQuantity = updatedAllocated
        targetReq.status =
          updatedAllocated >= targetReq.quantityNeeded
            ? 'Matched'
            : 'Partially Matched'
      }
    }

    if (newAllocations.length === 0 || totalUnitsAllocated <= 0) {
      return {
        ok: false,
        message:
          'Allocation skipped: stock is no longer available or this request is already fulfilled. Click Run Matching to refresh.',
      }
    }

    setDonations(nextDonations)
    setRequests(nextRequests)
    setAllocations((prev) => [...newAllocations, ...prev])

    return {
      ok: true,
      message: `Allocated ${totalUnitsAllocated} unit(s) across ${newAllocations.length} allocation record(s). Available stock and request balances have been updated.`,
    }
  }

  const handleAllocateSuggestion = (suggestion) => applySuggestions([suggestion])
  const handleAllocateAll = (suggestions) => applySuggestions(suggestions)

  const handleUpdateAllocationStatus = (allocationId, nextStatus) => {
    const normalizedNext = normalizeAllocationStatus(nextStatus)
    setAllocations((prev) =>
      prev.map((alloc) =>
        alloc.id === allocationId ? { ...alloc, status: normalizedNext } : alloc
      )
    )
  }

  const handleResetDemoData = () => {
    setDonations(INITIAL_DONATIONS.map((donation) => ({ ...donation })))
    setRequests(INITIAL_REQUESTS.map((request) => ({ ...request })))
    setAllocations(
      INITIAL_ALLOCATIONS.map((allocation) => ({
        ...allocation,
        status: normalizeAllocationStatus(allocation.status),
      }))
    )
  }

  const meta = SECTION_META[activeTab] || SECTION_META.overview
  const sidebarCounts = {
    donations: donations.length,
    requests: requests.filter(
      (req) => req.status === 'Pending' || req.status === 'Partially Matched'
    ).length,
    allocations: allocations.length,
  }

  return (
    <div className="dash-shell">
      <div className="page-grain" aria-hidden="true" />

      <DashboardSidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onBackHome={onBackHome}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        counts={sidebarCounts}
      />

      <div className="dash-main">
        <header className="dash-topbar">
          <div className="dash-topbar__left">
            <button
              type="button"
              className="dash-menu-btn"
              onClick={() => setIsSidebarOpen(true)}
              aria-label="Open dashboard menu"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </svg>
            </button>

            <div>
              <h1 className="dash-topbar__title">{meta.title}</h1>
              <p className="dash-topbar__subtitle">{meta.subtitle}</p>
            </div>
          </div>

          <div className="dash-topbar__right">
            <span className="dash-sim-pill">
              <span className="dash-sim-pill__dot" aria-hidden="true" />
              Demo Data · Prototype
            </span>
            <button
              type="button"
              className="btn btn--secondary btn--compact"
              onClick={onBackHome}
            >
              Back to Home
            </button>
          </div>
        </header>

        <main className="dash-content">
          {activeTab === 'overview' && (
            <OverviewPanel
              donations={donations}
              requests={requests}
              allocations={allocations}
              onNavigate={setActiveTab}
              onResetDemoData={handleResetDemoData}
            />
          )}

          {activeTab === 'donations' && (
            <DonationsPanel
              donations={donations}
              onAddDonation={handleAddDonation}
              onDeleteDonation={handleDeleteDonation}
            />
          )}

          {activeTab === 'requests' && (
            <RequestsPanel
              requests={requests}
              onAddRequest={handleAddRequest}
            />
          )}

          {activeTab === 'matching' && (
            <MatchingPanel
              donations={donations}
              requests={requests}
              onAllocateSuggestion={handleAllocateSuggestion}
              onAllocateAll={handleAllocateAll}
            />
          )}

          {activeTab === 'allocations' && (
            <AllocationsPanel
              allocations={allocations}
              onUpdateAllocationStatus={handleUpdateAllocationStatus}
              onNavigate={setActiveTab}
            />
          )}

          {activeTab === 'reports' && (
            <ReportsPanel
              donations={donations}
              requests={requests}
              allocations={allocations}
            />
          )}
        </main>
      </div>
    </div>
  )
}

export default NgoDashboard
