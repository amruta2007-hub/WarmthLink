import {
  DONATION_CATEGORIES,
  REQUEST_PRIORITIES,
  normalizeAllocationStatus,
} from '../../data/sampleData'

function ReportsPanel({ donations, requests, allocations }) {
  const totalUnits = donations.reduce((sum, item) => sum + item.quantity, 0)
  const availableUnits = donations.reduce((sum, item) => sum + item.availableQuantity, 0)
  const allocatedUnits = allocations
    .filter((item) => normalizeAllocationStatus(item.status) !== 'Distributed')
    .reduce((sum, item) => sum + (Number(item.quantityAllocated) || 0), 0)
  const completedUnits = allocations
    .filter((item) => normalizeAllocationStatus(item.status) === 'Distributed')
    .reduce((sum, item) => sum + item.quantityAllocated, 0)

  const categoryTotals = DONATION_CATEGORIES.map((category) => {
    const units = donations
      .filter((item) => item.category === category)
      .reduce((sum, item) => sum + item.quantity, 0)

    return { label: category, units }
  })

  const maxCategoryUnits = Math.max(...categoryTotals.map((c) => c.units), 1)

  const priorityTotals = REQUEST_PRIORITIES.map((priority) => ({
    label: `${priority} Priority`,
    count: requests.filter((req) => req.priority === priority).length,
  }))

  const maxPriorityCount = Math.max(...priorityTotals.map((p) => p.count), 1)

  return (
    <div>
      <div className="dash-notice">
        <div className="dash-notice__text">
          <svg className="dash-notice__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 3v18h18" />
            <path d="M7 16v-5" />
            <path d="M12 16V8" />
            <path d="M17 16v-3" />
          </svg>
          <span>
            <strong>Live Sample Summary:</strong> All charts update immediately as you
            add or delete donations, requests, and allocations.
          </span>
        </div>
        <span className="demo-badge">DEMO REPORT</span>
      </div>

      <div className="dash-split">
        {/* Donations by Category */}
        <section className="dash-panel">
          <div className="dash-panel__header">
            <div>
              <h2 className="dash-panel__title">Donations by Category</h2>
              <p className="dash-panel__subtitle">Total donated units per essential type</p>
            </div>
          </div>
          <div className="dash-panel__body">
            <div className="report-bars">
              {categoryTotals.map((entry) => {
                const widthPct = Math.round((entry.units / maxCategoryUnits) * 100)
                return (
                  <div key={entry.label}>
                    <div className="report-bar__head">
                      <span className="report-bar__label">{entry.label}</span>
                      <span className="report-bar__val">{entry.units} units</span>
                    </div>
                    <div className="report-bar__track">
                      <div className="report-bar__fill" style={{ width: `${widthPct}%` }} />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Community Requests by Priority */}
        <section className="dash-panel">
          <div className="dash-panel__header">
            <div>
              <h2 className="dash-panel__title">Requests by Priority</h2>
              <p className="dash-panel__subtitle">Distribution of urgency across neighborhoods</p>
            </div>
          </div>
          <div className="dash-panel__body">
            <div className="report-bars">
              {priorityTotals.map((entry) => {
                const widthPct = Math.round((entry.count / maxPriorityCount) * 100)
                return (
                  <div key={entry.label}>
                    <div className="report-bar__head">
                      <span className="report-bar__label">{entry.label}</span>
                      <span className="report-bar__val">
                        {entry.count} request{entry.count === 1 ? '' : 's'}
                      </span>
                    </div>
                    <div className="report-bar__track">
                      <div
                        className="report-bar__fill report-bar__fill--soft"
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      </div>

      {/* Inventory Utilization Summary */}
      <section className="dash-panel" style={{ marginTop: '22px' }}>
        <div className="dash-panel__header">
          <div>
            <h2 className="dash-panel__title">Inventory Flow Snapshot</h2>
            <p className="dash-panel__subtitle">
              Overview of stock available, allocated, and delivered (sample figures)
            </p>
          </div>
        </div>
        <div className="dash-panel__body">
          <div className="report-bars">
            <div>
              <div className="report-bar__head">
                <span className="report-bar__label">Available in Storage</span>
                <span className="report-bar__val">
                  {availableUnits} / {totalUnits} units
                </span>
              </div>
              <div className="report-bar__track">
                <div
                  className="report-bar__fill"
                  style={{
                    width: `${totalUnits > 0 ? Math.round((availableUnits / totalUnits) * 100) : 0}%`,
                  }}
                />
              </div>
            </div>

            <div>
              <div className="report-bar__head">
                <span className="report-bar__label">Allocated / Reserved</span>
                <span className="report-bar__val">
                  {allocatedUnits} / {totalUnits} units
                </span>
              </div>
              <div className="report-bar__track">
                <div
                  className="report-bar__fill report-bar__fill--soft"
                  style={{
                    width: `${totalUnits > 0 ? Math.round((allocatedUnits / totalUnits) * 100) : 0}%`,
                  }}
                />
              </div>
            </div>

            <div>
              <div className="report-bar__head">
                <span className="report-bar__label">Completed Deliveries</span>
                <span className="report-bar__val">{completedUnits} units</span>
              </div>
              <div className="report-bar__track">
                <div
                  className="report-bar__fill"
                  style={{
                    width: `${totalUnits > 0 ? Math.min(Math.round((completedUnits / totalUnits) * 100), 100) : 0}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ReportsPanel
