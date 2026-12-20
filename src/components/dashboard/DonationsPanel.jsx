import { useState } from 'react'
import { DONATION_CATEGORIES, DONATION_STATUSES } from '../../data/sampleData'

const EMPTY_FORM = {
  itemName: '',
  category: 'Blankets',
  quantity: '',
  availableQuantity: '',
  location: '',
  status: 'Available',
}

function getStatusBadgeClass(status) {
  if (status === 'Available') return 'badge--available'
  if (status === 'Partially Allocated') return 'badge--partial'
  if (status === 'Reserved') return 'badge--reserved'
  return 'badge--distributed'
}

function DonationsPanel({ donations, onAddDonation, onDeleteDonation }) {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [confirmDeleteId, setConfirmDeleteId] = useState(null)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    // Clear the field's error as soon as the user edits it
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const nextErrors = {}
    const trimmedName = formData.itemName.trim()
    const trimmedLocation = formData.location.trim()
    const totalQty = Number(formData.quantity)
    const availQty = Number(formData.availableQuantity)

    if (!trimmedName) {
      nextErrors.itemName = 'Please enter an item name.'
    }

    if (!formData.quantity || !Number.isInteger(totalQty) || totalQty <= 0) {
      nextErrors.quantity = 'Enter a whole number greater than 0.'
    }

    if (formData.availableQuantity === '' || !Number.isInteger(availQty) || availQty < 0) {
      nextErrors.availableQuantity = 'Enter a whole number of 0 or greater.'
    } else if (Number.isInteger(totalQty) && totalQty > 0 && availQty > totalQty) {
      nextErrors.availableQuantity = 'Available quantity cannot exceed total quantity.'
    }

    if (!trimmedLocation) {
      nextErrors.location = 'Please enter a storage location.'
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

    onAddDonation({
      id: `don-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      itemName: formData.itemName.trim(),
      category: formData.category,
      quantity: Number(formData.quantity),
      availableQuantity: Number(formData.availableQuantity),
      location: formData.location.trim(),
      status: Number(formData.availableQuantity) === 0 ? 'Distributed' : formData.status,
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

  const filteredDonations = donations.filter((item) => {
    const matchesCategory = categoryFilter === 'All' || item.category === categoryFilter
    const query = searchTerm.trim().toLowerCase()
    const matchesSearch =
      !query ||
      item.itemName.toLowerCase().includes(query) ||
      item.location.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query)

    return matchesCategory && matchesSearch
  })

  return (
    <div>
      {/* Toolbar: Category filters, search, and Add Donation button */}
      <div className="dash-toolbar">
        <div className="dash-toolbar__filters" role="group" aria-label="Filter donations by category">
          {['All', ...DONATION_CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-chip ${categoryFilter === cat ? 'filter-chip--active' : ''}`}
              onClick={() => setCategoryFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
          <input
            type="search"
            className="dash-search"
            placeholder="Search item or location..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            aria-label="Search donations"
          />

          <button
            type="button"
            className="btn btn--primary btn--compact"
            onClick={() => setShowForm((prev) => !prev)}
          >
            {showForm ? 'Close Form' : '+ Add Donation'}
          </button>
        </div>
      </div>

      {/* Add Donation Form */}
      {showForm && (
        <section className="dash-form-card" aria-labelledby="add-donation-heading">
          <div className="dash-form-card__header">
            <h2 id="add-donation-heading" className="dash-form-card__title">
              Add Winter Donation
            </h2>
            <span className="demo-badge">SAVED LOCALLY</span>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="dash-form-grid">
              <div className="form-field form-field--wide">
                <label htmlFor="don-itemName" className="form-label">
                  Item Name
                </label>
                <input
                  id="don-itemName"
                  name="itemName"
                  type="text"
                  className={`form-input ${errors.itemName ? 'form-input--error' : ''}`}
                  placeholder="e.g., Merino Wool Blankets"
                  value={formData.itemName}
                  onChange={handleChange}
                />
                {errors.itemName && <span className="form-error">{errors.itemName}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="don-category" className="form-label">
                  Category
                </label>
                <select
                  id="don-category"
                  name="category"
                  className="form-select"
                  value={formData.category}
                  onChange={handleChange}
                >
                  {DONATION_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="don-quantity" className="form-label">
                  Quantity
                </label>
                <input
                  id="don-quantity"
                  name="quantity"
                  type="number"
                  min="1"
                  step="1"
                  className={`form-input ${errors.quantity ? 'form-input--error' : ''}`}
                  placeholder="e.g., 50"
                  value={formData.quantity}
                  onChange={handleChange}
                />
                {errors.quantity && <span className="form-error">{errors.quantity}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="don-availableQuantity" className="form-label">
                  Available Quantity
                </label>
                <input
                  id="don-availableQuantity"
                  name="availableQuantity"
                  type="number"
                  min="0"
                  step="1"
                  className={`form-input ${errors.availableQuantity ? 'form-input--error' : ''}`}
                  placeholder="e.g., 50"
                  value={formData.availableQuantity}
                  onChange={handleChange}
                />
                {errors.availableQuantity && (
                  <span className="form-error">{errors.availableQuantity}</span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="don-status" className="form-label">
                  Status
                </label>
                <select
                  id="don-status"
                  name="status"
                  className="form-select"
                  value={formData.status}
                  onChange={handleChange}
                >
                  {DONATION_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field form-field--wide">
                <label htmlFor="don-location" className="form-label">
                  Location
                </label>
                <input
                  id="don-location"
                  name="location"
                  type="text"
                  className={`form-input ${errors.location ? 'form-input--error' : ''}`}
                  placeholder="e.g., Northside Hub Warehouse"
                  value={formData.location}
                  onChange={handleChange}
                />
                {errors.location && <span className="form-error">{errors.location}</span>}
              </div>
            </div>

            <div className="dash-form-actions">
              <button type="button" className="btn btn--secondary btn--compact" onClick={handleCancelForm}>
                Cancel
              </button>
              <button type="submit" className="btn btn--primary btn--compact">
                Save Donation
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Donations Table */}
      <section className="dash-panel">
        <div className="dash-panel__header">
          <div>
            <h2 className="dash-panel__title">Winter Donations Inventory</h2>
            <p className="dash-panel__subtitle">
              Showing {filteredDonations.length} of {donations.length} sample entries
            </p>
          </div>
          <span className="demo-badge">DEMO DATA</span>
        </div>

        {filteredDonations.length === 0 ? (
          <div className="empty-state">
            <strong>No matching donations found</strong>
            Try clearing your filter or add a new donation above.
          </div>
        ) : (
          <div className="table-wrap">
            <table className="dash-table">
              <thead>
                <tr>
                  <th>Item Name</th>
                  <th>Category</th>
                  <th>Quantity</th>
                  <th>Available</th>
                  <th>Location</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredDonations.map((item) => {
                  const pct =
                    item.quantity > 0
                      ? Math.min(Math.round((item.availableQuantity / item.quantity) * 100), 100)
                      : 0

                  return (
                    <tr key={item.id}>
                      <td className="table-primary">{item.itemName}</td>
                      <td>
                        <span className="badge badge--category">{item.category}</span>
                      </td>
                      <td className="table-num">{item.quantity}</td>
                      <td>
                        <div className="qty-cell">
                          <span className="table-num">{item.availableQuantity}</span>
                          <div className="qty-bar" aria-hidden="true">
                            <div className="qty-bar__fill" style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      </td>
                      <td>{item.location}</td>
                      <td>
                        <span className={`badge ${getStatusBadgeClass(item.status)}`}>
                          {item.status}
                        </span>
                      </td>
                      <td>
                        {confirmDeleteId === item.id ? (
                          <div className="action-group">
                            <button
                              type="button"
                              className="btn-delete btn-delete--confirm"
                              onClick={() => {
                                onDeleteDonation(item.id)
                                setConfirmDeleteId(null)
                              }}
                            >
                              Confirm
                            </button>
                            <button
                              type="button"
                              className="btn-subtle"
                              onClick={() => setConfirmDeleteId(null)}
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            className="btn-delete"
                            onClick={() => setConfirmDeleteId(item.id)}
                          >
                            Delete
                          </button>
                        )}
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

export default DonationsPanel
