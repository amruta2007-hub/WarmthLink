import { useState } from 'react'
import { ALLOCATION_STATUSES, normalizeAllocationStatus } from '../../data/sampleData'

function getAllocationBadgeClass(status) {
  if (status === 'Distributed') return 'badge--completed'
  if (status === 'In Progress') return 'badge--transit'
  return 'badge--pending'
}

function getStatusStep(status) {
  if (status === 'Distributed') return 3
  if (status === 'In Progress') return 2
  return 1
}

function AllocationsPanel({ allocations, onUpdateAllocationStatus, onNavigate }) {
  const [statusFilter, setStatusFilter] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [feedback, setFeedback] = useState(null)

  const normalizedAllocations = allocations.map((alloc) => ({
    ...alloc,
    status: normalizeAllocationStatus(alloc.status),
  }))

  // Live allocation statistics
  const totalCount = normalizedAllocations.length
  const totalUnits = normalizedAllocations.reduce(
    (sum, item) => sum + (Number(item.quantityAllocated) || 0),
    0
  )

  const pendingItems = normalizedAllocations.filter((item) => item.status === 'Pending')
  const pendingUnits = pendingItems.reduce(
    (sum, item) => sum + (Number(item.quantityAllocated) || 0),
    0
  )

  const inProgressItems = normalizedAllocations.filter(
    (item) => item.status === 'In Progress'
  )
  const inProgressUnits = inProgressItems.reduce(
    (sum, item) => sum + (Number(item.quantityAllocated) || 0),
    0
  )

  const completedItems = normalizedAllocations.filter(
    (item) => item.status === 'Distributed'
  )
  const completedUnits = completedItems.reduce(
    (sum, item) => sum + (Number(item.quantityAllocated) || 0),
    0
  )

  const stats = [
    {
      id: 'total',
      label: 'Total allocations',
      value: totalCount,
      sub: `${totalUnits.toLocaleString()} total units allocated`,
      tone: 'cream',
    },
    {
      id: 'pending',
      label: 'Pending distributions',
      value: pendingItems.length,
      sub: `${pendingUnits.toLocaleString()} units awaiting dispatch`,
      tone: 'amber',
    },
    {
      id: 'progress',
      label: 'In-progress distributions',
      value: inProgressItems.length,
      sub: `${inProgressUnits.toLocaleString()} units on the way`,
      tone: 'ember',
    },
    {
      id: 'completed',
      label: 'Completed distributions',
      value: completedItems.length,
      sub: `${completedUnits.toLocaleString()} units marked distributed`,
      tone: 'green',
    },
  ]

  const filteredAllocations = normalizedAllocations.filter((alloc) => {
    const matchesStatus = statusFilter === 'All' || alloc.status === statusFilter
    const query = searchTerm.trim().toLowerCase()
    const matchesSearch =
      !query ||
      alloc.communityName.toLowerCase().includes(query) ||
      alloc.donationItem.toLowerCase().includes(query) ||
      alloc.location.toLowerCase().includes(query)

    return matchesStatus && matchesSearch
  })

  const handleStatusChange = (alloc, nextStatus) => {
    if (nextStatus === alloc.status) return
    onUpdateAllocationStatus(alloc.id, nextStatus)
    setFeedback(
      `Updated ${alloc.communityName} (${alloc.donationItem}) to "${nextStatus}". Dashboard statistics updated.`
    )
  }

  return (
    <div className="tracking-page">
      {/* Prototype notice banner */}
      <div className="dash-notice">
        <div className="dash-notice__text">
          <svg
            className="dash-notice__icon"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4" />
            <path d="M12 8h.01" />
          </svg>
          <span>
            <strong>Simulated Distribution Tracking (Prototype):</strong> All confirmed
            allocations and status updates are stored locally via{' '}
            <code>localStorage</code> and update dashboard statistics immediately.
          </span>
        </div>
        <span className="demo-badge">DEMO TRACKING</span>
      </div>

      {/* Allocation Statistics Strip */}
      <div className="dash-kpi-grid tracking-stats">
        {stats.map((stat) => (
          <article key={stat.id} className="kpi-card tracking-kpi">
            <div className="kpi-card__top">
              <span className={`tracking-dot tracking-dot--${stat.tone}`} aria-hidden="true" />
              <span className="demo-badge">LIVE</span>
            </div>
            <p className="kpi-card__value">{stat.value}</p>
            <h2 className="kpi-card__label">{stat.label}</h2>
            <p className="kpi-card__sub">{stat.sub}</p>
          </article>
        ))}
      </div>

      {/* Inline Feedback Toast */}
      {feedback && (
        <div className="match-feedback match-feedback--success" role="status">
          <span>{feedback}</span>
          <button
            type="button"
            className="match-feedback__close"
            onClick={() => setFeedback(null)}
            aria-label="Dismiss notification"
          >
            &times;
          </button>
        </div>
      )}

      {/* Filter & Search Toolbar */}
      <div className="dash-toolbar">
        <div
          className="dash-toolbar__filters"
          role="group"
          aria-label="Filter allocations by distribution status"
        >
          {['All', ...ALLOCATION_STATUSES].map((status) => (
            <button
              key={status}
              type="button"
              className={`filter-chip ${statusFilter === status ? 'filter-chip--active' : ''}`}
              onClick={() => setStatusFilter(status)}
            >
              {status === 'All' ? 'All Statuses' : status}
            </button>
          ))}
        </div>

        <div className="tracking-toolbar-right">
          <input
            type="search"
            className="dash-search"
            placeholder="Search community, item, or location..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            aria-label="Search allocations"
          />

          <button
            type="button"
            className="btn btn--secondary btn--compact"
            onClick={() => onNavigate('matching')}
          >
            + Match More
          </button>
        </div>
      </div>

      {/* Confirmed Allocations Panel (Desktop Table + Mobile Cards) */}
      <section className="dash-panel">
        <div className="dash-panel__header">
          <div>
            <h2 className="dash-panel__title">Allocation &amp; Distribution Tracking</h2>
            <p className="dash-panel__subtitle">
              Showing {filteredAllocations.length} of {normalizedAllocations.length}{' '}
              confirmed allocation{normalizedAllocations.length === 1 ? '' : 's'}
            </p>
          </div>
          <span className="demo-badge">SAMPLE DATA</span>
        </div>

        {filteredAllocations.length === 0 ? (
          <div className="empty-state">
            <strong>No matching allocations found</strong>
            {normalizedAllocations.length === 0
              ? 'Run Donation Matching to confirm your first allocation.'
              : 'Try clearing your status filter or search query.'}
          </div>
        ) : (
          <>
            {/* Desktop table view */}
            <div className="table-wrap tracking-desktop-table">
              <table className="dash-table">
                <thead>
                  <tr>
                    <th>Community Name</th>
                    <th>Donation Item</th>
                    <th>Allocated Qty</th>
                    <th>Location</th>
                    <th>Allocation Date</th>
                    <th>Distribution Status</th>
                    <th>Update Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAllocations.map((alloc) => {
                    const step = getStatusStep(alloc.status)
                    return (
                      <tr key={alloc.id}>
                        <td className="table-primary">{alloc.communityName}</td>
                        <td>{alloc.donationItem}</td>
                        <td className="table-num">{alloc.quantityAllocated}</td>
                        <td>{alloc.location}</td>
                        <td>{alloc.date}</td>
                        <td>
                          <div className="status-indicator">
                            <span className={`badge ${getAllocationBadgeClass(alloc.status)}`}>
                              <span
                                className={`status-indicator__dot status-indicator__dot--${step}`}
                                aria-hidden="true"
                              />
                              {alloc.status}
                            </span>
                            <div
                              className="status-steps"
                              aria-label={`Progress step ${step} of 3`}
                            >
                              <span className={`status-steps__seg ${step >= 1 ? 'status-steps__seg--active' : ''}`} />
                              <span className={`status-steps__seg ${step >= 2 ? 'status-steps__seg--active' : ''}`} />
                              <span className={`status-steps__seg ${step >= 3 ? 'status-steps__seg--done' : ''}`} />
                            </div>
                          </div>
                        </td>
                        <td>
                          <select
                            className="form-select status-select"
                            aria-label={`Update distribution status for ${alloc.communityName}`}
                            value={alloc.status}
                            onChange={(event) =>
                              handleStatusChange(alloc, event.target.value)
                            }
                          >
                            {ALLOCATION_STATUSES.map((statusOption) => (
                              <option key={statusOption} value={statusOption}>
                                {statusOption}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile card view */}
            <div className="tracking-mobile-cards">
              {filteredAllocations.map((alloc) => {
                const step = getStatusStep(alloc.status)
                return (
                  <article key={alloc.id} className="tracking-card">
                    <div className="tracking-card__top">
                      <div>
                        <h3 className="tracking-card__title">{alloc.communityName}</h3>
                        <p className="tracking-card__sub">{alloc.donationItem}</p>
                      </div>
                      <span className={`badge ${getAllocationBadgeClass(alloc.status)}`}>
                        <span
                          className={`status-indicator__dot status-indicator__dot--${step}`}
                          aria-hidden="true"
                        />
                        {alloc.status}
                      </span>
                    </div>

                    <div className="tracking-card__grid">
                      <div>
                        <span className="tracking-card__label">Allocated Qty</span>
                        <span className="tracking-card__value">{alloc.quantityAllocated}</span>
                      </div>
                      <div>
                        <span className="tracking-card__label">Date</span>
                        <span className="tracking-card__value">{alloc.date}</span>
                      </div>
                      <div className="tracking-card__wide">
                        <span className="tracking-card__label">Location</span>
                        <span className="tracking-card__value">{alloc.location}</span>
                      </div>
                    </div>

                    <div className="status-steps" aria-label={`Progress step ${step} of 3`}>
                      <span className={`status-steps__seg ${step >= 1 ? 'status-steps__seg--active' : ''}`} />
                      <span className={`status-steps__seg ${step >= 2 ? 'status-steps__seg--active' : ''}`} />
                      <span className={`status-steps__seg ${step >= 3 ? 'status-steps__seg--done' : ''}`} />
                    </div>

                    <div className="tracking-card__footer">
                      <label htmlFor={`mobile-status-${alloc.id}`} className="form-label">
                        Distribution Status
                      </label>
                      <select
                        id={`mobile-status-${alloc.id}`}
                        className="form-select status-select"
                        value={alloc.status}
                        onChange={(event) => handleStatusChange(alloc, event.target.value)}
                      >
                        {ALLOCATION_STATUSES.map((statusOption) => (
                          <option key={statusOption} value={statusOption}>
                            {statusOption}
                          </option>
                        ))}
                      </select>
                    </div>
                  </article>
                )
              })}
            </div>
          </>
        )}
      </section>
    </div>
  )
}

export default AllocationsPanel
