import { useState } from 'react'
import './App.css'

function App() {
  const [email, setEmail] = useState('')
  const [response, setResponse] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const BASE_URL = 'https://spam-mail-detector-theta.vercel.app'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResponse(null)

    try {
      const res = await fetch(`${BASE_URL}/api/verify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      })

      if (!res.ok) {
        throw new Error('Failed to verify email')
      }

      const data = await res.json()
      setResponse(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-container">
      <div className="verification-container">
        <h1>Email Verification</h1>
        <p className="subtitle">Verify email addresses for validity and security</p>

        <form onSubmit={handleSubmit} className="verification-form">
          <div className="input-group">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email address"
              required
              disabled={loading}
              className="email-input"
            />
            <button type="submit" disabled={loading} className="submit-button">
              {loading ? 'Verifying...' : 'Verify Email'}
            </button>
          </div>
        </form>

        {error && (
          <div className="error-message">
            <strong>Error:</strong> {error}
          </div>
        )}

        {response && (
          <div className="response-container">
            <div className="response-header">
              <h2>Verification Results</h2>
              <div className={`status-badge ${response.valid ? 'valid' : 'invalid'}`}>
                {response.valid ? '✓ Valid' : '✗ Invalid'}
              </div>
            </div>

            <div className="response-grid">
              <div className="response-card">
                <div className="card-label">Email</div>
                <div className="card-value">{response.email}</div>
              </div>

              <div className="response-card">
                <div className="card-label">Classification</div>
                <div className="card-value">{response.classification}</div>
              </div>

              <div className="response-card">
                <div className="card-label">Risk Score</div>
                <div className="card-value risk-score">{response.riskScore}</div>
              </div>

              <div className="response-card">
                <div className="card-label">Timestamp</div>
                <div className="card-value timestamp">
                  {new Date(response.timestamp).toLocaleString()}
                </div>
              </div>
            </div>

            <div className="details-section">
              <h3>Details</h3>
              <div className="details-grid">
                <div className="detail-item">
                  <span className="detail-label">Syntax:</span>
                  <span className={`detail-value ${response.details.syntax.valid ? 'success' : 'error'}`}>
                    {response.details.syntax.valid ? 'Valid' : 'Invalid'}
                  </span>
                </div>

                <div className="detail-item">
                  <span className="detail-label">DNS:</span>
                  <span className={`detail-value ${response.details.dns.valid ? 'success' : 'error'}`}>
                    {response.details.dns.valid ? 'Valid' : 'Invalid'}
                  </span>
                  {response.details.dns.error && (
                    <div className="detail-error">{response.details.dns.error}</div>
                  )}
                </div>

                <div className="detail-item">
                  <span className="detail-label">SMTP:</span>
                  <span className={`detail-value ${response.details.smtp.valid ? 'success' : 'error'}`}>
                    {response.details.smtp.valid ? 'Valid' : 'Invalid'}
                  </span>
                  {response.details.smtp.error && (
                    <div className="detail-error">{response.details.smtp.error}</div>
                  )}
                </div>

                <div className="detail-item">
                  <span className="detail-label">Disposable:</span>
                  <span className={`detail-value ${response.details.disposable.isDisposable ? 'warning' : 'success'}`}>
                    {response.details.disposable.isDisposable ? 'Yes' : 'No'}
                  </span>
                  {response.details.disposable.domain && (
                    <div className="detail-info">Domain: {response.details.disposable.domain}</div>
                  )}
                </div>

                <div className="detail-item">
                  <span className="detail-label">Catch-All:</span>
                  <span className={`detail-value ${response.details.catchAll.isCatchAll ? 'warning' : 'success'}`}>
                    {response.details.catchAll.isCatchAll ? 'Yes' : 'No'}
                  </span>
                </div>

                <div className="detail-item">
                  <span className="detail-label">Role-Based:</span>
                  <span className={`detail-value ${response.details.roleBased.isRoleBased ? 'warning' : 'success'}`}>
                    {response.details.roleBased.isRoleBased ? 'Yes' : 'No'}
                  </span>
                </div>

                <div className="detail-item">
                  <span className="detail-label">Typo:</span>
                  <span className={`detail-value ${response.details.typo.hasTypo ? 'warning' : 'success'}`}>
                    {response.details.typo.hasTypo ? 'Yes' : 'No'}
                  </span>
                  {response.details.typo.suggestions && response.details.typo.suggestions.length > 0 && (
                    <div className="detail-info">
                      Suggestions: {response.details.typo.suggestions.join(', ')}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
