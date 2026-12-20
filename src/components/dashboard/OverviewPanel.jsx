import { normalizeAllocationStatus } from '../../data/sampleData'

function getPriorityClass(priority) {
  if (priority === 'High') return 'badge--high'
  if (priority === 'Medium') return 'badge--medium'
  return 'badge--low'
}

function getStatusClass(status) {
  if (status === 'Available') return 'badge--available'
  if (status === 'Partially Allocated') return 'badge--partial'
  if (status === 'Reserved') return 'badge--reserved'
  return 'badge--distributed'
}

function OverviewPanel({ donations, requests, allocations, onNavigate, onResetDemoData }) {
  const totalDonationsUnits = donations.reduce((sum, item) => sum + item.quantity, 0)
  const availableEssentials = donations.reduce((sum, item) => sum + item.availableQuantity, 0)
  const pendingRequests = requests.filter(
    (req) => req.status === 'Pending' || req.status === 'Partially Matched'
  )
  const pendingUnitsNeeded = pendingRequests.reduce(
    (sum, req) => sum + Math.max(req.quantityNeeded - (req.allocatedQuantity || 0), 0),
    0
  )
  const completedAllocations = allocations.filter(
    (alloc) => normalizeAllocationStatus(alloc.status) === 'Distributed'
  )
  const completedUnits = completedAllocations.reduce((sum, alloc) => sum + alloc.quantityAllocated, 0)

  const kpis = [
    {
      id: 'total-donations',
      label: 'Total donations',
      value: totalDonationsUnits.toLocaleString(),
      sub: `${donations.length} donation batches logged`,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
          <path d="m3.3 7 8.7 5 8.7-5" />
          <path d="M12 22V12" />
        </svg>
      ),
    },
    {
      id: 'available-essentials',
      label: 'Available winter essentials',
      value: availableEssentials.toLocaleString(),
      sub: 'Units ready for allocation',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
    },
    {
      id: 'pending-requests',
      label: 'Pending community requests',
      value: pendingRequests.length.toLocaleString(),
      sub: `${pendingUnitsNeeded.toLocaleString()} total items needed`,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
    {
      id: 'completed-allocations',
      label: 'Completed allocations',
      value: completedAllocations.length.toLocaleString(),
      sub: `${completedUnits.toLocaleString()} items marked delivered`,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
          <path d="M15 18H9" />
          <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
          <circle cx="17" cy="18" r="2" />
          <circle cx="7" cy="18" r="2" />
        </svg>
      ),
    },
  ]

  return (
    <div>
      {/* Clear prototype & localStorage notice */}
      <div className="dash-notice">
        <div className="dash-notice__text">
          <svg className="dash-notice__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4" />
            <path d="M12 8h.01" />
          </svg>
          <span>
            <strong>Sample Demo Data:</strong> Changes you make are saved locally in your
            browser using <code>localStorage</code>. Simulated NGO access only — no live
            authentication.
          </span>
        </div>

        <button type="button" className="dash-reset-btn" onClick={onResetDemoData}>
          Reset Demo Data
        </button>
      </div>

      {/* 4 Required Overview KPI Cards */}
      <div className="dash-kpi-grid">
        {kpis.map((kpi) => (
          <article key={kpi.id} className="kpi-card">
            <div className="kpi-card__top">
              <span className="kpi-card__icon">{kpi.icon}</span>
              <span className="demo-badge">SAMPLE</span>
            </div>
            <p className="kpi-card__value">{kpi.value}</p>
            <h2 className="kpi-card__label">{kpi.label}</h2>
            <p className="kpi-card__sub">{kpi.sub}</p>
          </article>
        ))}
      </div>

      {/* Recent Donations + Priority Community Requests */}
      <div className="dash-split">
        <section className="dash-panel">
          <div className="dash-panel__header">
            <div>
              <h2 className="dash-panel__title">Recent Donations</h2>
              <p className="dash-panel__subtitle">Latest sample winter essentials in stock</p>
            </div>
            <button
              type="button"
              className="dash-text-link"
              onClick={() => onNavigate('donations')}
            >
              Manage all &rarr;
            </button>
          </div>
          <div className="dash-panel__body">
            {donations.length === 0 ? (
              <div className="empty-state">
                <strong>No donations yet</strong>
                Add your first winter essential in the Donations tab.
              </div>
            ) : (
              <div className="quick-list">
                {donations.slice(0, 4).map((item) => (
                  <div key={item.id} className="quick-row">
                    <div className="quick-row__main">
                      <p className="quick-row__title">{item.itemName}</p>
                      <p className="quick-row__meta">
                        {item.availableQuantity} / {item.quantity} available · {item.location}
                      </p>
                    </div>
                    <span className={`badge ${getStatusClass(item.status)}`}>
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="dash-panel">
          <div className="dash-panel__header">
            <div>
              <h2 className="dash-panel__title">Priority Community Requests</h2>
              <p className="dash-panel__subtitle">Sample neighborhood needs awaiting match</p>
            </div>
            <button
              type="button"
              className="dash-text-link"
              onClick={() => onNavigate('requests')}
            >
              View requests &rarr;
            </button>
          </div>
          <div className="dash-panel__body">
            {requests.length === 0 ? (
              <div className="empty-state">
                <strong>No community requests yet</strong>
                Log a community need in the Community Requests tab.
              </div>
            ) : (
              <div className="quick-list">
                {requests.slice(0, 4).map((req) => (
                  <div key={req.id} className="quick-row">
                    <div className="quick-row__main">
                      <p className="quick-row__title">{req.communityName}</p>
                      <p className="quick-row__meta">
                        Needs {req.quantityNeeded} × {req.requiredItem} · {req.location}
                      </p>
                    </div>
                    <span className={`badge ${getPriorityClass(req.priority)}`}>
                      {req.priority}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}

export default OverviewPanel
