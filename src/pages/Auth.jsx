import { useState } from 'react'
import { apiPost } from '../api'
import './Auth.css'

export function Signup() {
  const [form, setForm] = useState({ 
    username: '', 
    email: '', 
    password: '', 
    first_name: '', 
    middle_name: '', 
    last_name: '', 
    dob: '', 
    mobile: '' 
  })
  const [server, setServer] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await apiPost('/api/auth/signup', form)
      setServer(res.message)
    } catch (e2) {
      setServer('Failed: ' + e2.message)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-icon">🧘‍♀️</div>
            <h2>Begin Your Journey</h2>
            <p>Join our yoga community and start your wellness transformation</p>
          </div>
          
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="username">Username</label>
                <input
                  id="username"
                  type="text"
                  value={form.username}
                  onChange={(e) => setForm((f) => ({ ...f, username: e.target.value }))}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={form.password}
                onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="first_name">First Name</label>
                <input
                  id="first_name"
                  type="text"
                  value={form.first_name}
                  onChange={(e) => setForm((f) => ({ ...f, first_name: e.target.value }))}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="middle_name">Middle Name</label>
                <input
                  id="middle_name"
                  type="text"
                  value={form.middle_name}
                  onChange={(e) => setForm((f) => ({ ...f, middle_name: e.target.value }))}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="last_name">Last Name</label>
                <input
                  id="last_name"
                  type="text"
                  value={form.last_name}
                  onChange={(e) => setForm((f) => ({ ...f, last_name: e.target.value }))}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="mobile">Mobile</label>
                <input
                  id="mobile"
                  type="tel"
                  value={form.mobile}
                  onChange={(e) => setForm((f) => ({ ...f, mobile: e.target.value }))}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="dob">Date of Birth</label>
              <input
                id="dob"
                type="date"
                value={form.dob}
                onChange={(e) => setForm((f) => ({ ...f, dob: e.target.value }))}
                required
              />
            </div>

            <button type="submit" className="btn-auth">
              Send Verification
            </button>
          </form>

          {server && (
            <div className="auth-message">
              {server}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export function Verify() {
  const [form, setForm] = useState({ email: '', emailCode: '', mobile: '' })
  const [server, setServer] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await apiPost('/api/auth/verify', form)
      setServer(res.message)
    } catch (e2) {
      setServer('Failed: ' + e2.message)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-icon">✅</div>
            <h2>Verify Your Account</h2>
            <p>Enter the verification code sent to your email to complete registration</p>
          </div>
          
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="verify-email">Email</label>
              <input
                id="verify-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="emailCode">Verification Code</label>
              <input
                id="emailCode"
                type="text"
                value={form.emailCode}
                onChange={(e) => setForm((f) => ({ ...f, emailCode: e.target.value }))}
                placeholder="Enter 6-digit code"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="verify-mobile">Mobile</label>
              <input
                id="verify-mobile"
                type="tel"
                value={form.mobile}
                onChange={(e) => setForm((f) => ({ ...f, mobile: e.target.value }))}
                required
              />
            </div>

            <button type="submit" className="btn-auth">
              Verify Account
            </button>
          </form>

          {server && (
            <div className="auth-message">
              {server}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export function Login() {
  const [form, setForm] = useState({ username: '', password: '' })
  const [server, setServer] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await apiPost('/api/auth/login', form)
      setServer(`Welcome ${res.user?.firstName || res.user?.email}`)
    } catch (e2) {
      setServer('Failed: ' + e2.message)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-icon">🧘‍♂️</div>
            <h2>Welcome Back</h2>
            <p>Sign in to continue your yoga journey</p>
          </div>
          
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="login-username">Username or Email</label>
              <input
                id="login-username"
                type="text"
                value={form.username}
                onChange={(e) => setForm((f) => ({ ...f, username: e.target.value }))}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="login-password">Password</label>
              <input
                id="login-password"
                type="password"
                value={form.password}
                onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                required
              />
            </div>

            <button type="submit" className="btn-auth">
              Sign In
            </button>
          </form>

          {server && (
            <div className="auth-message">
              {server}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export function Forgot() {
  const [email, setEmail] = useState('')
  const [server, setServer] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await apiPost('/api/forgot', { email })
      setServer(res.message)
    } catch (e2) {
      setServer('Failed: ' + e2.message)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-icon">🔐</div>
            <h2>Reset Password</h2>
            <p>Enter your email to receive password reset instructions</p>
          </div>
          
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="forgot-email">Email Address</label>
              <input
                id="forgot-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn-auth">
              Send Reset Link
            </button>
          </form>

          {server && (
            <div className="auth-message">
              {server}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export function Reset() {
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [server, setServer] = useState('')
  const token = window.location.pathname.split('/').pop()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await apiPost(`/api/forgot/reset/${token}`, { password, confirm })
      setServer(res.message)
    } catch (e2) {
      setServer('Failed: ' + e2.message)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-icon">🔄</div>
            <h2>Set New Password</h2>
            <p>Create a new secure password for your account</p>
          </div>
          
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="new-password">New Password</label>
              <input
                id="new-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="confirm-password">Confirm Password</label>
              <input
                id="confirm-password"
                type="password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn-auth">
              Change Password
            </button>
          </form>

          {server && (
            <div className="auth-message">
              {server}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}


