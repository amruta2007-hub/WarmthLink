import BrandLogo from '../BrandLogo'

const NAV_ITEMS = [
  {
    id: 'overview',
    label: 'Overview',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    id: 'donations',
    label: 'Donations',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <path d="m3.3 7 8.7 5 8.7-5" />
        <path d="M12 22V12" />
      </svg>
    ),
  },
  {
    id: 'requests',
    label: 'Community Requests',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    id: 'matching',
    label: 'Donation Matching',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    ),
  },
  {
    id: 'allocations',
    label: 'Allocations',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
        <path d="M15 18H9" />
        <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
        <circle cx="17" cy="18" r="2" />
        <circle cx="7" cy="18" r="2" />
      </svg>
    ),
  },
  {
    id: 'reports',
    label: 'Reports',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 3v18h18" />
        <path d="M7 16v-5" />
        <path d="M12 16V8" />
        <path d="M17 16v-3" />
      </svg>
    ),
  },
]

function DashboardSidebar({
  activeTab,
  onSelectTab,
  onBackHome,
  isOpen,
  onClose,
  counts,
}) {
  const handleSelect = (tabId) => {
    onSelectTab(tabId)
    onClose()
  }

  return (
    <>
      {isOpen && (
        <div
          className="dash-backdrop"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`dash-sidebar ${isOpen ? 'dash-sidebar--open' : ''}`}
        aria-label="NGO Dashboard navigation"
      >
        <div className="dash-sidebar__top">
          <button
            type="button"
            className="dash-sidebar__brand"
            onClick={onBackHome}
            aria-label="Back to WarmthLink Home"
          >
            <BrandLogo size={32} />
          </button>

          <button
            type="button"
            className="dash-sidebar__close"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <div className="dash-sidebar__workspace">
          <span className="dash-sidebar__workspace-label">Simulated NGO Access</span>
          <span className="dash-sidebar__workspace-name">WarmthLink Coordinator</span>
        </div>

        <nav className="dash-sidebar__nav">
          {NAV_ITEMS.map((item) => {
            const count = counts[item.id]
            return (
              <button
                key={item.id}
                type="button"
                className={`dash-nav-item ${activeTab === item.id ? 'dash-nav-item--active' : ''}`}
                aria-current={activeTab === item.id ? 'page' : undefined}
                onClick={() => handleSelect(item.id)}
              >
                <span className="dash-nav-item__icon">{item.icon}</span>
                <span>{item.label}</span>
                {typeof count === 'number' && (
                  <span className="dash-nav-item__count">{count}</span>
                )}
              </button>
            )
          })}
        </nav>

        <div className="dash-sidebar__footer">
          <button
            type="button"
            className="dash-nav-item"
            onClick={onBackHome}
          >
            <span className="dash-nav-item__icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m12 19-7-7 7-7" />
                <path d="M19 12H5" />
              </svg>
            </span>
            <span>Back to Home</span>
          </button>

          <button
            type="button"
            className="dash-nav-item dash-nav-item--logout"
            onClick={onBackHome}
          >
            <span className="dash-nav-item__icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" x2="9" y1="12" y2="12" />
              </svg>
            </span>
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  )
}

export default DashboardSidebar
