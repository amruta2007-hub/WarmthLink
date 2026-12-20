import { useState } from 'react'
import { DONATION_CATEGORIES, REQUEST_PRIORITIES } from '../../data/sampleData'
import { getRemainingRequestQty, resolveRequestCategory } from '../../utils/matchingEngine'

const EMPTY_FORM = {
  communityName: '',
  requiredItem: '',
  category: 'Blankets',
  quantityNeeded: '',
  location: '',
  priority: 'Medium',
}

function getPriorityClass(priority) {
  if (priority === 'High') return 'badge--high'
  if (priority === 'Medium') return 'badge--medium'
  return 'badge--low'
}

function getRequestStatusClass(status) {
  if (status === 'Matched' || status === 'Fulfilled') return 'badge--fulfilled'
  if (status === 'Partially Matched') return 'badge--partial'
  return 'badge--pending'
}

function RequestsPanel({ requests, onAddRequest }) {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [priorityFilter, setPriorityFilter] = useState('All')

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const nextErrors = {}
    const qty = Number(formData.quantityNeeded)

    if (!formData.communityName.trim()) {
      nextErrors.communityName = 'Please enter a community name.'
    }

    if (!formData.requiredItem.trim()) {
      nextErrors.requiredItem = 'Please enter the required item.'
    }

    if (!formData.category) {
      nextErrors.category = 'Please choose an item category.'
    }

    if (!formData.quantityNeeded || !Number.isInteger(qty) || qty <= 0) {
      nextErrors.quantityNeeded = 'Enter a whole number greater than 0.'
    }

    if (!formData.location.trim()) {
      nextErrors.location = 'Please enter a location.'
    }

    return nextErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validationErrors = validateForm()

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    onAddRequest({
      id: `req-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      communityName: formData.communityName.trim(),
      requiredItem: formData.requiredItem.trim(),
      category: formData.category,
      quantityNeeded: Number(formData.quantityNeeded),
      allocatedQuantity: 0,
      location: formData.location.trim(),
      priority: formData.priority,
      status: 'Pending',
    })

    setFormData(EMPTY_FORM)
    setErrors({})
    setShowForm(false)
  }

  const handleCancelForm = () => {
    setFormData(EMPTY_FORM)
    setErrors({})
    setShowForm(false)
  }

  const filteredRequests = requests.filter(
    (req) => priorityFilter === 'All' || req.priority === priorityFilter
  )

  return (
    <div>
      {/* Toolbar */}
      <div className="dash-toolbar">
        <div className="dash-toolbar__filters" role="group" aria-label="Filter requests by priority">
          {['All', ...REQUEST_PRIORITIES].map((priority) => (
            <button
              key={priority}
              type="button"
              className={`filter-chip ${priorityFilter === priority ? 'filter-chip--active' : ''}`}
              onClick={() => setPriorityFilter(priority)}
            >
              {priority === 'All' ? 'All Priorities' : `${priority} Priority`}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="btn btn--primary btn--compact"
          onClick={() => setShowForm((prev) => !prev)}
        >
          {showForm ? 'Close Form' : '+ Add Request'}
        </button>
      </div>

      {/* Add Request Form */}
      {showForm && (
        <section className="dash-form-card" aria-labelledby="add-request-heading">
          <div className="dash-form-card__header">
            <h2 id="add-request-heading" className="dash-form-card__title">
              Log Community Request
            </h2>
            <span className="demo-badge">SAVED LOCALLY</span>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="dash-form-grid">
              <div className="form-field form-field--wide">
                <label htmlFor="req-communityName" className="form-label">
                  Community Name
                </label>
                <input
                  id="req-communityName"
                  name="communityName"
                  type="text"
                  className={`form-input ${errors.communityName ? 'form-input--error' : ''}`}
                  placeholder="e.g., Riverside Evening Shelter"
                  value={formData.communityName}
                  onChange={handleChange}
                />
                {errors.communityName && (
                  <span className="form-error">{errors.communityName}</span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="req-priority" className="form-label">
                  Priority
                </label>
                <select
                  id="req-priority"
                  name="priority"
                  className="form-select"
                  value={formData.priority}
                  onChange={handleChange}
                >
                  {REQUEST_PRIORITIES.map((priority) => (
                    <option key={priority} value={priority}>
                      {priority}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="req-requiredItem" className="form-label">
                  Required Item
                </label>
                <input
                  id="req-requiredItem"
                  name="requiredItem"
                  type="text"
                  className={`form-input ${errors.requiredItem ? 'form-input--error' : ''}`}
                  placeholder="e.g., Heavy Wool Blankets"
                  value={formData.requiredItem}
                  onChange={handleChange}
                />
                {errors.requiredItem && (
                  <span className="form-error">{errors.requiredItem}</span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="req-category" className="form-label">
                  Category
                </label>
                <select
                  id="req-category"
                  name="category"
                  className={`form-select ${errors.category ? 'form-select--error' : ''}`}
                  value={formData.category}
                  onChange={handleChange}
                >
                  {DONATION_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
                {errors.category && <span className="form-error">{errors.category}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="req-quantityNeeded" className="form-label">
                  Quantity Needed
                </label>
                <input
                  id="req-quantityNeeded"
                  name="quantityNeeded"
                  type="number"
                  min="1"
                  step="1"
                  className={`form-input ${errors.quantityNeeded ? 'form-input--error' : ''}`}
                  placeholder="e.g., 25"
                  value={formData.quantityNeeded}
                  onChange={handleChange}
                />
                {errors.quantityNeeded && (
                  <span className="form-error">{errors.quantityNeeded}</span>
                )}
              </div>

              <div className="form-field form-field--wide">
                <label htmlFor="req-location" className="form-label">
                  Location
                </label>
                <input
                  id="req-location"
                  name="location"
                  type="text"
                  className={`form-input ${errors.location ? 'form-input--error' : ''}`}
                  placeholder="e.g., West District"
                  value={formData.location}
                  onChange={handleChange}
                />
                {errors.location && <span className="form-error">{errors.location}</span>}
              </div>
            </div>

            <div className="dash-form-actions">
              <button
                type="button"
                className="btn btn--secondary btn--compact"
                onClick={handleCancelForm}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn--primary btn--compact">
                Save Request
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Community Requests Table */}
      <section className="dash-panel">
        <div className="dash-panel__header">
          <div>
            <h2 className="dash-panel__title">Community Requests</h2>
            <p className="dash-panel__subtitle">
              Showing {filteredRequests.length} of {requests.length} sample requests
            </p>
          </div>
          <span className="demo-badge">DEMO DATA</span>
        </div>

        {filteredRequests.length === 0 ? (
          <div className="empty-state">
            <strong>No requests match this priority</strong>
            Select another filter or add a new community request above.
          </div>
        ) : (
          <div className="table-wrap">
            <table className="dash-table">
              <thead>
                <tr>
                  <th>Community Name</th>
                  <th>Required Item</th>
                  <th>Category</th>
                  <th>Needed</th>
                  <th>Remaining</th>
                  <th>Location</th>
                  <th>Priority</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredRequests.map((req) => {
                  const category = resolveRequestCategory(req)
                  const remaining = getRemainingRequestQty(req)

                  return (
                    <tr key={req.id}>
                      <td className="table-primary">{req.communityName}</td>
                      <td>{req.requiredItem}</td>
                      <td>
                        <span className="badge badge--category">{category}</span>
                      </td>
                      <td className="table-num">{req.quantityNeeded}</td>
                      <td className="table-num">{remaining}</td>
                      <td>{req.location}</td>
                      <td>
                        <span className={`badge ${getPriorityClass(req.priority)}`}>
                          {req.priority}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${getRequestStatusClass(req.status)}`}>
                          {req.status}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}

export default RequestsPanel
