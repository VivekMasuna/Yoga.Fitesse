import { useEffect, useState } from 'react'
import { apiGet, apiPost } from '../api'
import './Admin.css'

export function AdminLogin() {
  const [form, setForm] = useState({ username: '', password: '' })
  const [server, setServer] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await apiPost('/api/admin/login', form)
      setServer('Logged in: ' + res.user?.username)
    } catch (e2) {
      setServer('Failed: ' + e2.message)
    }
  }

  return (
    <div className="admin-page">
      <div className="admin-container">
        <div className="admin-card">
          <div className="admin-header">
            <div className="admin-icon">👨‍💼</div>
            <h2>Admin Portal</h2>
            <p>Access the administrative dashboard to manage your yoga community</p>
          </div>
          
          <form onSubmit={handleSubmit} className="admin-form">
            <div className="form-group">
              <label htmlFor="admin-username">Username</label>
              <input
                id="admin-username"
                type="text"
                value={form.username}
                onChange={(e) => setForm((f) => ({ ...f, username: e.target.value }))}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="admin-password">Password</label>
              <input
                id="admin-password"
                type="password"
                value={form.password}
                onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                required
              />
            </div>

            <button type="submit" className="btn-admin">
              Sign In
            </button>
          </form>

          {server && (
            <div className="admin-message">
              {server}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export function AdminRequest() {
  const [form, setForm] = useState({ username: '', email: '', password: '' })
  const [server, setServer] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await apiPost('/api/admin/request', form)
      setServer(res.message)
    } catch (e2) {
      setServer('Failed: ' + e2.message)
    }
  }

  return (
    <div className="admin-page">
      <div className="admin-container">
        <div className="admin-card">
          <div className="admin-header">
            <div className="admin-icon">📝</div>
            <h2>Request Admin Access</h2>
            <p>Submit your request to become an administrator of the yoga community</p>
          </div>
          
          <form onSubmit={handleSubmit} className="admin-form">
            <div className="form-group">
              <label htmlFor="request-username">Username</label>
              <input
                id="request-username"
                type="text"
                value={form.username}
                onChange={(e) => setForm((f) => ({ ...f, username: e.target.value }))}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="request-email">Email</label>
              <input
                id="request-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="request-password">Password</label>
              <input
                id="request-password"
                type="password"
                value={form.password}
                onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                required
              />
            </div>

            <button type="submit" className="btn-admin">
              Submit Request
            </button>
          </form>

          {server && (
            <div className="admin-message">
              {server}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export function AdminDashboard() {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [notifications, setNotifications] = useState([])

  useEffect(() => {
    Promise.all([
      apiGet('/api/admin/requests').catch(() => []),
      apiGet('/api/admin/notifications').catch(() => [])
    ]).then(([reqs, notifs]) => {
      setRequests(reqs)
      setNotifications(notifs)
      setLoading(false)
    })
  }, [])

  const handleAction = async (id, action) => {
    try {
      await apiPost(`/api/admin/${action}/${id}`)
      setRequests((r) => r.filter((x) => x._id !== id))
    } catch (error) {
      console.error('Action failed:', error)
    }
  }

  const clearNotification = async (index) => {
    try {
      await apiPost(`/api/admin/notifications/${index}/clear`)
      setNotifications((n) => n.filter((_, i) => i !== index))
    } catch (error) {
      console.error('Clear notification failed:', error)
    }
  }

  return (
    <div className="admin-dashboard">
      <div className="container">
        <div className="dashboard-header">
          <h1>Admin Dashboard</h1>
          <p>Manage your yoga community and administrative tasks</p>
        </div>

        {loading ? (
          <div className="loading">
            <div className="loading-spinner"></div>
            <p>Loading dashboard...</p>
          </div>
        ) : (
          <div className="dashboard-content">
            {/* Notifications Section */}
            {notifications.length > 0 && (
              <section className="notifications-section">
                <h2>Notifications</h2>
                <div className="notifications-list">
                  {notifications.map((notification, index) => (
                    <div key={index} className="notification-item">
                      <div className="notification-content">
                        <span className="notification-icon">🔔</span>
                        <p>{notification}</p>
                      </div>
                      <button 
                        onClick={() => clearNotification(index)}
                        className="btn-clear"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Pending Requests Section */}
            <section className="requests-section">
              <h2>Pending Admin Requests</h2>
              {requests.length === 0 ? (
                <div className="empty-requests">
                  <div className="empty-icon">📋</div>
                  <h3>No Pending Requests</h3>
                  <p>All admin requests have been processed</p>
                </div>
              ) : (
                <div className="requests-list">
                  {requests.map((request) => (
                    <div key={request._id} className="request-item">
                      <div className="request-info">
                        <div className="request-header">
                          <h3>{request.username}</h3>
                          <span className="request-email">{request.email}</span>
                        </div>
                        <div className="request-date">
                          Requested: {new Date(request.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                      <div className="request-actions">
                        <button 
                          onClick={() => handleAction(request._id, 'approve')}
                          className="btn-approve"
                        >
                          Approve
                        </button>
                        <button 
                          onClick={() => handleAction(request._id, 'reject')}
                          className="btn-reject"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Quick Stats */}
            <section className="stats-section">
              <h2>Quick Stats</h2>
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon">👥</div>
                  <div className="stat-content">
                    <span className="stat-number">{requests.length}</span>
                    <span className="stat-label">Pending Requests</span>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">🔔</div>
                  <div className="stat-content">
                    <span className="stat-number">{notifications.length}</span>
                    <span className="stat-label">Notifications</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  )
}


