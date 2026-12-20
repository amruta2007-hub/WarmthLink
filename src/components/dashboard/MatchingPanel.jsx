import { useEffect, useMemo, useRef, useState } from 'react'
import {
  getRemainingRequestQty,
  resolveRequestCategory,
  runDonationMatching,
} from '../../utils/matchingEngine'

function getMatchStatusBadge(status) {
  if (status === 'Fully Matched') return 'badge--completed'
  if (status === 'Partially Matched') return 'badge--partial'
  return 'badge--high'
}

function getPriorityClass(priority) {
  if (priority === 'High') return 'badge--high'
  if (priority === 'Medium') return 'badge--medium'
  return 'badge--low'
}

function MatchingPanel({ donations, requests, onAllocateSuggestion, onAllocateAll }) {
  // Stores the latest matching run result (null before the user clicks Run Matching)
  const [matchingResult, setMatchingResult] = useState(null)
  const [allocatedKeys, setAllocatedKeys] = useState([])
  const [feedback, setFeedback] = useState(null)
  const [lastRunAt, setLastRunAt] = useState(null)
  const hasRunMatching = useRef(false)

  useEffect(() => {
    if (!hasRunMatching.current) return
    setMatchingResult(runDonationMatching(donations, requests))
  }, [donations, requests])

  const availableDonations = useMemo(
    () => donations.filter((don) => Number(don.availableQuantity) > 0),
    [donations]
  )

  const openRequirements = useMemo(
    () =>
      requests
        .map((req) => ({
          ...req,
          resolvedCategory: resolveRequestCategory(req),
          remainingNeed: getRemainingRequestQty(req),
        }))
        .filter((req) => req.remainingNeed > 0 || req.status === 'Pending' || req.status === 'Partially Matched'),
    [requests]
  )

  const handleRunMatching = () => {
    hasRunMatching.current = true
    const result = runDonationMatching(donations, requests)
    setMatchingResult(result)
    setAllocatedKeys([])
    setLastRunAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }))

    if (result.summary.requestsChecked === 0) {
      setFeedback({
        type: 'info',
        message: 'No pending community requirements need matching right now.',
      })
    } else {
      setFeedback({
        type: 'success',
        message: `Matching complete: ${result.summary.totalMatched} units suggested across ${result.summary.requestsChecked} requirement(s), with ${result.summary.totalUnfulfilled} unit(s) remaining unfulfilled.`,
      })
    }
  }

  const handleAllocateOne = (suggestion) => {
    if (allocatedKeys.includes(suggestion.matchKey)) {
      setFeedback({
        type: 'warning',
        message: 'This suggested match has already been allocated.',
      })
      return
    }

    const outcome = onAllocateSuggestion(suggestion)
    if (!outcome.ok) {
      setFeedback({ type: 'error', message: outcome.message })
      return
    }

    setAllocatedKeys((prev) => [...prev, suggestion.matchKey])
    setFeedback({ type: 'success', message: outcome.message })

    // Re-run matching against live state? Keep current card visible marked Allocated
    // so the user immediately sees the status flip without losing context.
  }

  const handleAllocateAllSuggestions = () => {
    if (!matchingResult) return

    const pendingSuggestions = matchingResult.matches.filter(
      (match) => match.matchedQuantity > 0 && !allocatedKeys.includes(match.matchKey)
    )

    if (pendingSuggestions.length === 0) {
      setFeedback({
        type: 'info',
        message: 'No unallocated suggestions are available. Click Run Matching to recalculate.',
      })
      return
    }

    const outcome = onAllocateAll(pendingSuggestions)
    if (!outcome.ok) {
      setFeedback({ type: 'error', message: outcome.message })
      return
    }

    setAllocatedKeys((prev) => [
      ...prev,
      ...pendingSuggestions.map((item) => item.matchKey),
    ])
    setFeedback({ type: 'success', message: outcome.message })
  }

  const hasAllocatableMatches =
    matchingResult &&
    matchingResult.matches.some(
      (match) => match.matchedQuantity > 0 && !allocatedKeys.includes(match.matchKey)
    )

  return (
    <div className="matching-page">
      {/* Header Control Bar with Run Matching button */}
      <div className="matching-hero">
        <div className="matching-hero__text">
          <div className="matching-hero__eyebrow">
            <span className="demo-badge">RULE-BASED ENGINE</span>
            {lastRunAt && (
              <span className="matching-timestamp">Last run at {lastRunAt}</span>
            )}
          </div>
          <h2 className="matching-hero__title">Smart Donation Matching</h2>
          <p className="matching-hero__desc">
            Pairs available winter donations with open community requirements strictly
            within the same item category. Prioritizes High &rarr; Medium &rarr; Low
            urgency and prevents allocating beyond available stock.
          </p>
        </div>

        <div className="matching-hero__actions">
          <button
            type="button"
            className="btn btn--primary"
            onClick={handleRunMatching}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            <span>Run Matching</span>
          </button>

          {hasAllocatableMatches && (
            <button
              type="button"
              className="btn btn--secondary btn--compact"
              onClick={handleAllocateAllSuggestions}
            >
              Allocate All Suggested
            </button>
          )}
        </div>
      </div>

      {/* Action / Validation Feedback Banner */}
      {feedback && (
        <div
          className={`match-feedback match-feedback--${feedback.type}`}
          role="status"
        >
          <span>{feedback.message}</span>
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

      {/* Top Two Sections: Available Donations & Community Requirements */}
      <div className="dash-split matching-inputs">
        {/* Available Donations Section */}
        <section className="dash-panel">
          <div className="dash-panel__header">
            <div>
              <h2 className="dash-panel__title">Available Donations</h2>
              <p className="dash-panel__subtitle">
                {availableDonations.length} active batch
                {availableDonations.length === 1 ? '' : 'es'} with stock &gt; 0
              </p>
            </div>
            <span className="demo-badge">LIVE STOCK</span>
          </div>

          {availableDonations.length === 0 ? (
            <div className="empty-state">
              <strong>No available donations</strong>
              Add winter essentials in the Donations tab before running matching.
            </div>
          ) : (
            <div className="table-wrap">
              <table className="dash-table dash-table--compact">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Category</th>
                    <th>Available</th>
                    <th>Location</th>
                  </tr>
                </thead>
                <tbody>
                  {availableDonations.map((don) => (
                    <tr key={don.id}>
                      <td className="table-primary">{don.itemName}</td>
                      <td>
                        <span className="badge badge--category">{don.category}</span>
                      </td>
                      <td className="table-num">{don.availableQuantity}</td>
                      <td>{don.location}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Community Requirements Section */}
        <section className="dash-panel">
          <div className="dash-panel__header">
            <div>
              <h2 className="dash-panel__title">Community Requirements</h2>
              <p className="dash-panel__subtitle">
                {openRequirements.length} open requirement
                {openRequirements.length === 1 ? '' : 's'} awaiting stock
              </p>
            </div>
            <span className="demo-badge">SAME CATEGORY</span>
          </div>

          {openRequirements.length === 0 ? (
            <div className="empty-state">
              <strong>All requirements fulfilled</strong>
              Add a new request in Community Requests to test matching again.
            </div>
          ) : (
            <div className="table-wrap">
              <table className="dash-table dash-table--compact">
                <thead>
                  <tr>
                    <th>Community</th>
                    <th>Category</th>
                    <th>Remaining</th>
                    <th>Priority</th>
                  </tr>
                </thead>
                <tbody>
                  {openRequirements.map((req) => (
                    <tr key={req.id}>
                      <td>
                        <div className="table-primary">{req.communityName}</div>
                        <div className="table-sub">{req.requiredItem}</div>
                      </td>
                      <td>
                        <span className="badge badge--category">
                          {req.resolvedCategory}
                        </span>
                      </td>
                      <td className="table-num">
                        {req.remainingNeed}
                        {req.allocatedQuantity > 0 && (
                          <span className="table-sub"> / {req.quantityNeeded}</span>
                        )}
                      </td>
                      <td>
                        <span className={`badge ${getPriorityClass(req.priority)}`}>
                          {req.priority}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      {/* Suggested Matches Section */}
      <section className="dash-panel matching-results">
        <div className="dash-panel__header">
          <div>
            <h2 className="dash-panel__title">Suggested Matches</h2>
            <p className="dash-panel__subtitle">
              {matchingResult
                ? `Evaluated ${matchingResult.summary.requestsChecked} requirement(s) strictly by matching category`
                : 'Click "Run Matching" above to generate category-verified allocation suggestions'}
            </p>
          </div>
          <span className="demo-badge">SAMPLE LOGIC</span>
        </div>

        <div className="dash-panel__body">
          {!matchingResult ? (
            <div className="empty-state matching-empty">
              <strong>Ready to calculate matches</strong>
              Click <em>Run Matching</em> to compare available donations against open
              community requirements using the same-category rule engine.
            </div>
          ) : matchingResult.matches.length === 0 ? (
            <div className="empty-state">
              <strong>No pending requests to match</strong>
              All current community requirements have already been allocated.
            </div>
          ) : (
            <>
              {/* Matching Summary Strip */}
              <div className="match-summary-strip">
                <div className="match-summary-item">
                  <span className="match-summary-item__label">Requests Evaluated</span>
                  <span className="match-summary-item__value">
                    {matchingResult.summary.requestsChecked}
                  </span>
                </div>
                <div className="match-summary-item">
                  <span className="match-summary-item__label">Total Matched Qty</span>
                  <span className="match-summary-item__value match-summary-item__value--amber">
                    {matchingResult.summary.totalMatched}
                  </span>
                </div>
                <div className="match-summary-item">
                  <span className="match-summary-item__label">Remaining Unfulfilled</span>
                  <span className="match-summary-item__value match-summary-item__value--ember">
                    {matchingResult.summary.totalUnfulfilled}
                  </span>
                </div>
                <div className="match-summary-item">
                  <span className="match-summary-item__label">Full / Partial Matches</span>
                  <span className="match-summary-item__value">
                    {matchingResult.summary.fullyMatchedCount} /{' '}
                    {matchingResult.summary.partiallyMatchedCount}
                  </span>
                </div>
              </div>

              {/* Suggested Match Cards */}
              <div className="match-grid">
                {matchingResult.matches.map((match) => {
                  const isAllocated = allocatedKeys.includes(match.matchKey)
                  const progressPct =
                    match.requestedRemaining > 0
                      ? Math.min(
                          Math.round(
                            (match.matchedQuantity / match.requestedRemaining) * 100
                          ),
                          100
                        )
                      : 0

                  return (
                    <article
                      key={match.matchKey}
                      className={`match-card ${isAllocated ? 'match-card--allocated' : ''}`}
                    >
                      <div className="match-card__top">
                        <div>
                          <h3 className="match-card__title">{match.communityName}</h3>
                          <p className="match-card__meta">
                            {match.requiredItem} · {match.location}
                          </p>
                        </div>

                        <div className="match-card__badges">
                          <span className="badge badge--category">{match.category}</span>
                          <span className={`badge ${getPriorityClass(match.priority)}`}>
                            {match.priority}
                          </span>
                        </div>
                      </div>

                      {/* Matched / Remaining Quantities */}
                      <div className="match-stats">
                        <div className="match-stat">
                          <span className="match-stat__label">Requested</span>
                          <span className="match-stat__value">
                            {match.requestedRemaining}
                          </span>
                        </div>
                        <div className="match-stat">
                          <span className="match-stat__label">Matched Qty</span>
                          <span className="match-stat__value match-stat__value--amber">
                            {match.matchedQuantity}
                          </span>
                        </div>
                        <div className="match-stat">
                          <span className="match-stat__label">Remaining Qty</span>
                          <span
                            className={`match-stat__value ${
                              match.remainingQuantity > 0 ? 'match-stat__value--ember' : ''
                            }`}
                          >
                            {match.remainingQuantity}
                          </span>
                        </div>
                      </div>

                      <div className="qty-bar" aria-hidden="true">
                        <div
                          className="qty-bar__fill"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>

                      {/* Source Donations Breakdown */}
                      {match.sourceDonations.length > 0 ? (
                        <div className="match-card__supply">
                          <span className="match-card__supply-title">
                            Same-category stock source:
                          </span>
                          <ul className="match-source-list">
                            {match.sourceDonations.map((src) => (
                              <li key={src.donationId}>
                                <strong>{src.quantity}</strong> from {src.itemName} (
                                {src.location})
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : (
                        <div className="match-card__supply match-card__supply--empty">
                          No available stock left in the <strong>{match.category}</strong>{' '}
                          category. Remaining unfulfilled: {match.remainingQuantity} units.
                        </div>
                      )}

                      {/* Status & Action Footer */}
                      <div className="match-card__footer">
                        <span
                          className={`badge ${
                            isAllocated
                              ? 'badge--completed'
                              : getMatchStatusBadge(match.matchStatus)
                          }`}
                        >
                          {isAllocated ? 'Allocated' : match.matchStatus}
                        </span>

                        {match.matchedQuantity > 0 && !isAllocated && (
                          <button
                            type="button"
                            className="btn btn--primary btn--compact"
                            onClick={() => handleAllocateOne(match)}
                          >
                            Allocate {match.matchedQuantity}
                          </button>
                        )}

                        {isAllocated && (
                          <span className="matching-timestamp">
                            Saved &amp; stock updated
                          </span>
                        )}
                      </div>
                    </article>
                  )
                })}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  )
}

export default MatchingPanel
