import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiPost } from '../api'
import './Auth.css'
import './Login.css'

export function Signup() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    fullName: '',
    dob: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [server, setServer] = useState('')
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState({})
  const [touched, setTouched] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [passwordStrength, setPasswordStrength] = useState(0)
  const [emailVerified, setEmailVerified] = useState(false)
  const [verificationCode, setVerificationCode] = useState('')
  const [showOtpField, setShowOtpField] = useState(false)
  const [otpSent, setOtpSent] = useState(false)
  const [verifyingOtp, setVerifyingOtp] = useState(false)
  const [sendingOtp, setSendingOtp] = useState(false)

  // Enhanced validation rules for signup
  const validationRules = {
    fullName: {
      required: true,
      minLength: 2,
      maxLength: 100,
      pattern: /^[a-zA-Z\s'-]+$/,
      messages: {
        required: 'Full name is required',
        minLength: 'Full name must be at least 2 characters',
        maxLength: 'Full name must be less than 100 characters',
        pattern: 'Full name can only contain letters, spaces, hyphens, and apostrophes'
      }
    },
    dob: {
      required: true,
      messages: {
        required: 'Date of birth is required',
        invalid: 'Please enter a valid date of birth',
        underage: 'You must be at least 13 years old to register'
      }
    },
    email: {
      required: true,
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      messages: {
        required: 'Email is required',
        pattern: 'Please enter a valid email address',
        taken: 'Email is already registered',
        notVerified: 'Please verify your email first'
      }
    },
    password: {
      required: true,
      minLength: 8,
      maxLength: 128,
      patterns: {
        uppercase: /[A-Z]/,
        lowercase: /[a-z]/,
        numbers: /\d/,
        special: /[!@#$%^&*(),.?":{}|<>_\-+=~`[\]\\/;'%]/
      },
      messages: {
        required: 'Password is required',
        minLength: 'Password must be at least 8 characters',
        maxLength: 'Password must be less than 128 characters',
        weak: 'Password is too weak. Include uppercase, lowercase, numbers, and special characters',
        medium: 'Password strength is medium. Consider adding more complexity',
        strong: 'Good password strength!',
        veryStrong: 'Excellent password strength!'
      }
    },
    confirmPassword: {
      required: true,
      messages: {
        required: 'Please confirm your password',
        mismatch: 'Passwords do not match'
      }
    }
  }

  // Enhanced field validation
  const validateField = (name, value) => {
    const rules = validationRules[name]
    if (!rules) return ''

    // Required validation
    if (rules.required && !value.trim()) {
      return rules.messages.required
    }

    // Length validations
    if (rules.minLength && value.length < rules.minLength) {
      return rules.messages.minLength
    }
    if (rules.maxLength && value.length > rules.maxLength) {
      return rules.messages.maxLength
    }

    // Pattern validations
    if (rules.pattern && !rules.pattern.test(value.trim())) {
      return rules.messages.pattern
    }

    // Special validations
    if (name === 'password') {
      const hasUpperCase = rules.patterns.uppercase.test(value)
      const hasLowerCase = rules.patterns.lowercase.test(value)
      const hasNumbers = rules.patterns.numbers.test(value)
      const hasSpecial = rules.patterns.special.test(value)

      let strength = 0
      if (hasUpperCase) strength++
      if (hasLowerCase) strength++
      if (hasNumbers) strength++
      if (hasSpecial) strength++

      if (strength < 2) {
        return rules.messages.weak
      }
    }

    if (name === 'dob') {
      const today = new Date()
      const birthDate = new Date(value)
      const age = today.getFullYear() - birthDate.getFullYear()
      const monthDiff = today.getMonth() - birthDate.getMonth()
      
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--
      }
      
      if (age < 13) {
        return rules.messages.underage
      }
    }

    if (name === 'confirmPassword') {
      if (value !== form.password) {
        return rules.messages.mismatch
      }
    }

    return ''
  }

  // Enhanced form validation
  const validateForm = () => {
    const newErrors = {}
    let isValid = true

    // Only validate fields that should be active
    const fieldsToValidate = emailVerified ? 
      ['fullName', 'dob', 'email', 'password', 'confirmPassword'] : 
      ['fullName', 'dob', 'email']

    fieldsToValidate.forEach(field => {
      const error = validateField(field, form[field])
      if (error) {
        newErrors[field] = error
        isValid = false
      }
    })

    setErrors(newErrors)
    return isValid
  }

  // Enhanced input change handler
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    const fieldValue = type === 'checkbox' ? checked : value

    setForm(prev => ({ ...prev, [name]: fieldValue }))

    // Mark field as touched
    setTouched(prev => ({ ...prev, [name]: true }))

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }

    // Clear success state when user starts typing
    if (success[name]) {
      setSuccess(prev => ({ ...prev, [name]: false }))
    }

    // Real-time validation for password
    if (name === 'password') {
      const rules = validationRules.password
      const hasUpperCase = rules.patterns.uppercase.test(value)
      const hasLowerCase = rules.patterns.lowercase.test(value)
      const hasNumbers = rules.patterns.numbers.test(value)
      const hasSpecial = rules.patterns.special.test(value)

      let strength = 0
      if (hasUpperCase) strength++
      if (hasLowerCase) strength++
      if (hasNumbers) strength++
      if (hasSpecial) strength++

      setPasswordStrength(strength)
    }

    // Real-time validation and success state
    if (value.trim()) {
      const fieldError = validateField(name, value)
      if (!fieldError && value.trim().length >= 3) {
        setSuccess(prev => ({ ...prev, [name]: true }))
      }
    }
  }

  // Enhanced blur handler
  const handleBlur = (e) => {
    const { name, value } = e.target
    setTouched(prev => ({ ...prev, [name]: true }))
    
    const error = validateField(name, value)
    if (error) {
      setErrors(prev => ({ ...prev, [name]: error }))
    } else if (value.trim()) {
      setSuccess(prev => ({ ...prev, [name]: true }))
    }
  }

  // Send verification code
  const handleSendVerification = async () => {
    if (!form.email.trim()) {
      setErrors(prev => ({ ...prev, email: 'Please enter an email first' }))
      return
    }

    const emailError = validateField('email', form.email)
    if (emailError) {
      setErrors(prev => ({ ...prev, email: emailError }))
      return
    }

    setSendingOtp(true)
    setServer('')

    try {
      const res = await apiPost('/api/auth/send-verification', { email: form.email })
      setServer('Verification code sent to your email!')
      setShowOtpField(true)
      setOtpSent(true)
      setSuccess(prev => ({ ...prev, email: true }))
    } catch (e2) {
      setServer('Failed to send verification code: ' + e2.message)
    } finally {
      setSendingOtp(false)
    }
  }

  // Verify OTP
  const handleVerifyOtp = async () => {
    if (!verificationCode.trim()) {
      setServer('Please enter the verification code')
      return
    }

    setVerifyingOtp(true)
    setServer('')

    try {
      const res = await apiPost('/api/auth/verify-email', { 
        email: form.email, 
        code: verificationCode 
      })
      setServer('Email verified successfully! You can now complete your registration.')
      setEmailVerified(true)
      setShowOtpField(false)
      setSuccess(prev => ({ ...prev, email: true }))
    } catch (e2) {
      setServer('Verification failed: ' + e2.message)
    } finally {
      setVerifyingOtp(false)
    }
  }

  // Enhanced submit handler
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!emailVerified) {
      setServer('Please verify your email first')
      return
    }

    if (!validateForm()) return

    setIsLoading(true)
    setServer('')

    try {
      const res = await apiPost('/api/auth/signup', form)
      setServer(res.message)
      // Clear form on success
      if (res.success) {
        setForm({
          fullName: '',
          dob: '',
          email: '',
          password: '',
          confirmPassword: ''
        })
        setTouched({})
        setSuccess({})
        setErrors({})
        setPasswordStrength(0)
        setEmailVerified(false)
        setVerificationCode('')
        setShowOtpField(false)
        setOtpSent(false)
      }
    } catch (e2) {
      setServer('Failed: ' + e2.message)
    } finally {
      setIsLoading(false)
    }
  }

  // Get field status for styling
  const getFieldStatus = (name) => {
    if (errors[name] && touched[name]) return 'error'
    if (success[name] && touched[name]) return 'success'
    if (touched[name]) return 'touched'
    return ''
  }

  // Get password strength message
  const getPasswordStrengthMessage = () => {
    const messages = validationRules.password.messages
    switch (passwordStrength) {
      case 0: return 'Enter password'
      case 1: return messages.weak
      case 2: return messages.medium
      case 3: return messages.strong
      case 4: return messages.veryStrong
      default: return ''
    }
  }

  // Handle Google signup
  const handleGoogleSignup = () => {
    // Implement Google OAuth signup
    console.log('Google signup clicked')
  }

  // Handle login redirect
  const handleLoginRedirect = () => {
    navigate('/login')
  }

  return (
    <div className="signup-page">
      {/* Animated Background */}
      <div className="animated-background">
        <div className="energy-waves"></div>
        <div className="background-particles"></div>
        <div className="gradient-overlay"></div>
        <div className="floating-symbols">
          <span>🧘‍♀️</span>
          <span>🧘‍♂️</span>
          <span>🕉️</span>
          <span>🌸</span>
          <span>🌿</span>
          <span>✨</span>
          <span>🧘</span>
          <span>🌺</span>
          <span>🍃</span>
          <span>💎</span>
          <span>🌙</span>
          <span>☀️</span>
        </div>
        <div className="yoga-elements">
          <span className="yoga-element">🕯️</span>
          <span className="yoga-element">🧿</span>
          <span className="yoga-element">🔮</span>
          <span className="yoga-element">💫</span>
          <span className="yoga-element">🌟</span>
          <span className="yoga-element">🌊</span>
          <span className="yoga-element">🌅</span>
          <span className="yoga-element">🌄</span>
          <span className="yoga-element">🏔️</span>
          <span className="yoga-element">🌲</span>
          <span className="yoga-element">🌳</span>
          <span className="yoga-element">🌴</span>
        </div>
      </div>

      <div className="signup-container">
        <div className="signup-card">
          <div className="signup-header">
            <div className="signup-icon">
              <img
                src="/assets/yoga_fitnesse_logo.png"
                alt="Yoga.FitNesse Logo"
                className="logo-image"
              />
            </div>
            <h2>Begin Your Journey</h2>
            <p>Join our yoga community and start your wellness transformation</p>
          </div>

          <form onSubmit={handleSubmit} className="signup-form">
            <div className="form-group">
              <label htmlFor="fullName">Full Name</label>
              <div className="input-wrapper">
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={form.fullName}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={`${getFieldStatus('fullName')}`}
                  placeholder="Enter your full name"
                  required
                />
                {success.fullName && touched.fullName && (
                  <span className="success-checkmark">✅</span>
                )}
                {errors.fullName && touched.fullName && (
                  <span className="error-icon">❌</span>
                )}
              </div>
              {errors.fullName && touched.fullName && (
                <span className="error-message">{errors.fullName}</span>
              )}
              {success.fullName && touched.fullName && (
                <span className="success-message">✓ Valid full name</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="dob">Date of Birth</label>
              <div className="input-wrapper">
                <input
                  id="dob"
                  name="dob"
                  type="date"
                  value={form.dob}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={`${getFieldStatus('dob')}`}
                  required
                />
                {success.dob && touched.dob && (
                  <span className="success-checkmark">✅</span>
                )}
                {errors.dob && touched.dob && (
                  <span className="error-icon">❌</span>
                )}
              </div>
              {errors.dob && touched.dob && (
                <span className="error-message">{errors.dob}</span>
              )}
              {success.dob && touched.dob && (
                <span className="success-message">✓ Valid date of birth</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <div className="input-wrapper">
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={`${getFieldStatus('email')}`}
                  placeholder="Enter your email address"
                  disabled={emailVerified}
                  required
                />
                {!emailVerified && (
                  <button
                    type="button"
                    className="verify-button"
                    onClick={handleSendVerification}
                    disabled={sendingOtp || !form.email.trim()}
                  >
                    {sendingOtp ? 'Sending...' : 'Verify'}
                  </button>
                )}
                {success.email && touched.email && (
                  <span className="success-checkmark">✅</span>
                )}
                {errors.email && touched.email && (
                  <span className="error-icon">❌</span>
                )}
              </div>
              {errors.email && touched.email && (
                <span className="error-message">{errors.email}</span>
              )}
              {success.email && touched.email && (
                <span className="success-message">✓ Valid email</span>
              )}
            </div>

            {/* OTP Verification Field */}
            {showOtpField && (
              <div className="form-group">
                <label htmlFor="verificationCode">Verification Code</label>
                <div className="input-wrapper">
                  <input
                    id="verificationCode"
                    name="verificationCode"
                    type="text"
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value)}
                    placeholder="Enter 6-digit code"
                    maxLength="6"
                    required
                  />
                  <button
                    type="button"
                    className="verify-otp-button"
                    onClick={handleVerifyOtp}
                    disabled={verifyingOtp || !verificationCode.trim()}
                  >
                    {verifyingOtp ? 'Verifying...' : 'Verify Code'}
                  </button>
                </div>
                <p className="otp-help-text">
                  Enter the 6-digit verification code sent to your email
                </p>
              </div>
            )}

            {/* Password fields - only visible after email verification */}
            {emailVerified && (
              <>
                <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <div className="input-wrapper">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      value={form.password}
                      onChange={handleInputChange}
                      onBlur={handleBlur}
                      className={`${getFieldStatus('password')}`}
                      placeholder="Create a strong password"
                      required
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? "👁️" : "👁️‍🗨️"}
                    </button>
                    {success.password && touched.password && (
                      <span className="success-checkmark">✅</span>
                    )}
                    {errors.password && touched.password && (
                      <span className="error-icon">❌</span>
                    )}
                  </div>
                  
                  {/* Enhanced Password Strength Indicator */}
                  {form.password && (
                    <div className="password-strength">
                      <div className="strength-bars">
                        <div className={`strength-bar ${passwordStrength >= 1 ? 'weak' : ''}`}></div>
                        <div className={`strength-bar ${passwordStrength >= 2 ? 'medium' : ''}`}></div>
                        <div className={`strength-bar ${passwordStrength >= 3 ? 'strong' : ''}`}></div>
                        <div className={`strength-bar ${passwordStrength >= 4 ? 'very-strong' : ''}`}></div>
                      </div>
                      <span className={`strength-text strength-${passwordStrength}`}>
                        {getPasswordStrengthMessage()}
                      </span>
                    </div>
                  )}
                  
                  {errors.password && touched.password && (
                    <span className="error-message">{errors.password}</span>
                  )}
                  {success.password && touched.password && (
                    <span className="success-message">✓ Strong password</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="confirmPassword">Confirm Password</label>
                  <div className="input-wrapper">
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      value={form.confirmPassword}
                      onChange={handleInputChange}
                      onBlur={handleBlur}
                      className={`${getFieldStatus('confirmPassword')}`}
                      placeholder="Confirm your password"
                      required
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                    >
                      {showConfirmPassword ? "👁️" : "👁️‍🗨️"}
                    </button>
                    {success.confirmPassword && touched.confirmPassword && (
                      <span className="success-checkmark">✅</span>
                    )}
                    {errors.confirmPassword && touched.confirmPassword && (
                      <span className="error-icon">❌</span>
                    )}
                  </div>
                  {errors.confirmPassword && touched.confirmPassword && (
                    <span className="error-message">{errors.confirmPassword}</span>
                  )}
                  {success.confirmPassword && touched.confirmPassword && (
                    <span className="success-message">✓ Passwords match</span>
                  )}
                </div>
              </>
            )}

            <button 
              type="submit" 
              className="btn-signup"
              disabled={isLoading || !emailVerified}
            >
              {isLoading ? (
                <>
                  <span className="loading-spinner"></span>
                  Creating Account...
                </>
              ) : !emailVerified ? (
                'Verify Email First'
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          <div className="divider">
            <span>or</span>
          </div>

          <button
            className="btn-google"
            onClick={handleGoogleSignup}
            type="button"
          >
            <svg className="google-icon" viewBox="0 0 24 24" width="24" height="24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Continue with Google
          </button>

          <div className="login-redirect">
            <p>Already have an account?
              <button
                type="button"
                className="login-link"
                onClick={handleLoginRedirect}
              >
                Sign in here
              </button>
            </p>
          </div>

          {server && (
            <div className={`signup-message ${server.includes('Failed') ? 'error' : 'success'}`}>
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
  const navigate = useNavigate()
  const [form, setForm] = useState({
    username: '',
    password: '',
    rememberMe: false
  })
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState({})
  const [server, setServer] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [passwordStrength, setPasswordStrength] = useState(0)
  const [touched, setTouched] = useState({})
  const [attempts, setAttempts] = useState(0)
  const [isLocked, setIsLocked] = useState(false)
  const [lockoutTime, setLockoutTime] = useState(null)

  // Enhanced validation rules
  const validationRules = {
    username: {
      required: true,
      minLength: 3,
      maxLength: 50,
      pattern: /^[a-zA-Z0-9._-]+$/,
      emailPattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      messages: {
        required: 'Username or email is required',
        minLength: 'Username must be at least 3 characters',
        maxLength: 'Username must be less than 50 characters',
        pattern: 'Username can only contain letters, numbers, dots, hyphens, and underscores',
        emailInvalid: 'Please enter a valid email address'
      }
    },
    password: {
      required: true,
      minLength: 8,
      maxLength: 128,
      patterns: {
        uppercase: /[A-Z]/,
        lowercase: /[a-z]/,
        numbers: /\d/,
        special: /[!@#$%^&*(),.?":{}|<>_\-+=~`[\]\\/;'%]/
      },
      messages: {
        required: 'Password is required',
        minLength: 'Password must be at least 8 characters',
        maxLength: 'Password must be less than 128 characters',
        weak: 'Password is too weak. Include uppercase, lowercase, numbers, and special characters',
        medium: 'Password strength is medium. Consider adding more complexity',
        strong: 'Good password strength!',
        veryStrong: 'Excellent password strength!'
      }
    }
  }

  // Enhanced field validation
  const validateField = (name, value) => {
    const rules = validationRules[name]
    if (!rules) return ''

    // Required validation
    if (rules.required && !value.trim()) {
      return rules.messages.required
    }

    // Length validations
    if (value.length < rules.minLength) {
      return rules.messages.minLength
    }
    if (value.length > rules.maxLength) {
      return rules.messages.maxLength
    }

    // Pattern validations
    if (name === 'username') {
      // Check if it's an email
      if (rules.emailPattern.test(value.trim())) {
        if (!rules.emailPattern.test(value.trim())) {
          return rules.messages.emailInvalid
        }
      } else {
        // Username validation
        if (!rules.pattern.test(value.trim())) {
          return rules.messages.pattern
        }
      }
    }

    if (name === 'password') {
      const hasUpperCase = rules.patterns.uppercase.test(value)
      const hasLowerCase = rules.patterns.lowercase.test(value)
      const hasNumbers = rules.patterns.numbers.test(value)
      const hasSpecial = rules.patterns.special.test(value)

      let strength = 0
      if (hasUpperCase) strength++
      if (hasLowerCase) strength++
      if (hasNumbers) strength++
      if (hasSpecial) strength++

      if (strength < 2) {
        return rules.messages.weak
      }
    }

    return ''
  }

  // Enhanced form validation
  const validateForm = () => {
    const newErrors = {}
    let isValid = true

    Object.keys(form).forEach(field => {
      if (field !== 'rememberMe') {
        const error = validateField(field, form[field])
        if (error) {
          newErrors[field] = error
          isValid = false
        }
      }
    })

    setErrors(newErrors)
    return isValid
  }

  // Enhanced input change handler
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    const fieldValue = type === 'checkbox' ? checked : value

    setForm(prev => ({ ...prev, [name]: fieldValue }))

    // Mark field as touched
    setTouched(prev => ({ ...prev, [name]: true }))

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }

    // Clear success state when user starts typing
    if (success[name]) {
      setSuccess(prev => ({ ...prev, [name]: false }))
    }

    // Real-time validation for password
    if (name === 'password') {
      const rules = validationRules.password
      const hasUpperCase = rules.patterns.uppercase.test(value)
      const hasLowerCase = rules.patterns.lowercase.test(value)
      const hasNumbers = rules.patterns.numbers.test(value)
      const hasSpecial = rules.patterns.special.test(value)

      let strength = 0
      if (hasUpperCase) strength++
      if (hasLowerCase) strength++
      if (hasNumbers) strength++
      if (hasSpecial) strength++

      setPasswordStrength(strength)
    }

    // Real-time validation and success state
    if (value.trim()) {
      const fieldError = validateField(name, value)
      if (!fieldError && value.trim().length >= 3) {
        setSuccess(prev => ({ ...prev, [name]: true }))
      }
    }
  }

  // Enhanced blur handler for better UX
  const handleBlur = (e) => {
    const { name, value } = e.target
    setTouched(prev => ({ ...prev, [name]: true }))
    
    const error = validateField(name, value)
    if (error) {
      setErrors(prev => ({ ...prev, [name]: error }))
    } else if (value.trim()) {
      setSuccess(prev => ({ ...prev, [name]: true }))
    }
  }

  // Enhanced submit handler with security features
  const handleSubmit = async (e) => {
    e.preventDefault()

    // Check if account is locked
    if (isLocked) {
      const remainingTime = Math.ceil((lockoutTime - Date.now()) / 1000 / 60)
      setServer(`Account temporarily locked. Try again in ${remainingTime} minutes.`)
      return
    }

    if (!validateForm()) return

    setIsLoading(true)
    setServer('')

    try {
      const res = await apiPost('/api/auth/login', form)
      setServer(`Welcome ${res.user?.firstName || res.user?.email}`)
      setAttempts(0) // Reset attempts on successful login
      
      // Here you would typically redirect to dashboard or set auth state
      // navigate('/dashboard')
    } catch (e2) {
      setAttempts(prev => prev + 1)
      
      if (attempts >= 4) { // Lock after 5 failed attempts
        setIsLocked(true)
        const lockoutDuration = 15 * 60 * 1000 // 15 minutes
        setLockoutTime(Date.now() + lockoutDuration)
        setServer('Too many failed attempts. Account locked for 15 minutes.')
        
        // Auto-unlock after lockout period
        setTimeout(() => {
          setIsLocked(false)
          setAttempts(0)
          setLockoutTime(null)
        }, lockoutDuration)
      } else {
        setServer(`Login failed: ${e2.message}. ${5 - attempts} attempts remaining.`)
      }
    } finally {
      setIsLoading(false)
    }
  }

  // Enhanced Google login
  const handleGoogleLogin = () => {
    if (isLocked) {
      setServer('Account is temporarily locked. Please wait before trying again.')
      return
    }
    // Implement Google OAuth login
    console.log('Google login clicked')
  }

  // Enhanced forgot password handler
  const handleForgotPassword = () => {
    if (isLocked) {
      setServer('Account is temporarily locked. Please wait before trying again.')
      return
    }
    navigate('/forgot')
  }

  // Enhanced signup redirect
  const handleSignupRedirect = () => {
    navigate('/signup')
  }

  // Enhanced password visibility toggle
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }

  // Get field status for styling
  const getFieldStatus = (name) => {
    if (errors[name] && touched[name]) return 'error'
    if (success[name] && touched[name]) return 'success'
    if (touched[name]) return 'touched'
    return ''
  }

  // Get password strength message
  const getPasswordStrengthMessage = () => {
    const messages = validationRules.password.messages
    switch (passwordStrength) {
      case 0: return 'Enter password'
      case 1: return messages.weak
      case 2: return messages.medium
      case 3: return messages.strong
      case 4: return messages.veryStrong
      default: return ''
    }
  }

  return (
    <div className="login-page">
      {/* Animated Background */}
      <div className="animated-background">
        <div className="energy-waves"></div>
        <div className="background-particles"></div>
        <div className="gradient-overlay"></div>
        <div className="floating-symbols">
          <span>🧘‍♀️</span>
          <span>🧘‍♂️</span>
          <span>🕉️</span>
          <span>🌸</span>
          <span>🌿</span>
          <span>✨</span>
          <span>🧘</span>
          <span>🌺</span>
          <span>🍃</span>
          <span>💎</span>
          <span>🌙</span>
          <span>☀️</span>
        </div>
        <div className="yoga-elements">
          <span className="yoga-element">🕯️</span>
          <span className="yoga-element">🧿</span>
          <span className="yoga-element">🔮</span>
          <span className="yoga-element">💫</span>
          <span className="yoga-element">🌟</span>
          <span className="yoga-element">🌊</span>
          <span className="yoga-element">🌅</span>
          <span className="yoga-element">🌄</span>
          <span className="yoga-element">🏔️</span>
          <span className="yoga-element">🌲</span>
          <span className="yoga-element">🌳</span>
          <span className="yoga-element">🌴</span>
        </div>
      </div>

      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <div className="login-icon">
              <img
                src="/assets/yoga_fitnesse_logo.png"
                alt="Yoga.FitNesse Logo"
                className="logo-image"
              />
            </div>
            <h2>Welcome Back</h2>
            <p>Sign in to continue your yoga journey</p>
          </div>

          {/* Security Warning */}
          {isLocked && (
            <div className="security-warning">
              <span className="warning-icon">🔒</span>
              <p>Account temporarily locked due to multiple failed attempts</p>
              {lockoutTime && (
                <p className="lockout-timer">
                  Unlocks in {Math.ceil((lockoutTime - Date.now()) / 1000 / 60)} minutes
                </p>
              )}
            </div>
          )}

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="login-username">Username or Email</label>
              <div className="input-wrapper">
                <input
                  id="login-username"
                  name="username"
                  type="text"
                  value={form.username}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={`${getFieldStatus('username')}`}
                  placeholder="Enter your username or email"
                  disabled={isLocked}
                  required
                />
                {success.username && touched.username && (
                  <span className="success-checkmark">✅</span>
                )}
                {errors.username && touched.username && (
                  <span className="error-icon">❌</span>
                )}
              </div>
              {errors.username && touched.username && (
                <span className="error-message">{errors.username}</span>
              )}
              {success.username && touched.username && (
                <span className="success-message">✓ Valid input</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="login-password">Password</label>
              <div className="input-wrapper">
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={`${getFieldStatus('password')}`}
                  placeholder="Enter your password"
                  disabled={isLocked}
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={togglePasswordVisibility}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  disabled={isLocked}
                >
                  {showPassword ? "👁️" : "👁️‍🗨️"}
                </button>
                {success.password && touched.password && (
                  <span className="success-checkmark">✅</span>
                )}
                {errors.password && touched.password && (
                  <span className="error-icon">❌</span>
                )}
              </div>
              
              {/* Enhanced Password Strength Indicator */}
              {form.password && (
                <div className="password-strength">
                  <div className="strength-bars">
                    <div className={`strength-bar ${passwordStrength >= 1 ? 'weak' : ''}`}></div>
                    <div className={`strength-bar ${passwordStrength >= 2 ? 'medium' : ''}`}></div>
                    <div className={`strength-bar ${passwordStrength >= 3 ? 'strong' : ''}`}></div>
                    <div className={`strength-bar ${passwordStrength >= 4 ? 'very-strong' : ''}`}></div>
                  </div>
                  <span className={`strength-text strength-${passwordStrength}`}>
                    {getPasswordStrengthMessage()}
                  </span>
                </div>
              )}
              
              {errors.password && touched.password && (
                <span className="error-message">{errors.password}</span>
              )}
              {success.password && touched.password && (
                <span className="success-message">✓ Strong password</span>
              )}
            </div>

            <div className="form-options">
              <label className="checkbox-wrapper">
                <input
                  name="rememberMe"
                  type="checkbox"
                  checked={form.rememberMe}
                  onChange={handleInputChange}
                  disabled={isLocked}
                />
                <span className="checkmark"></span>
                Remember me
              </label>

              <button
                type="button"
                className="forgot-link"
                onClick={handleForgotPassword}
                disabled={isLocked}
              >
                Forgot Password?
              </button>
            </div>

            {/* Attempts Counter */}
            {attempts > 0 && !isLocked && (
              <div className="attempts-counter">
                <span className="attempts-icon">⚠️</span>
                Failed attempts: {attempts}/5
              </div>
            )}

            <button
              type="submit"
              className="btn-login"
              disabled={isLoading || isLocked}
            >
              {isLoading ? (
                <>
                  <span className="loading-spinner"></span>
                  Signing In...
                </>
              ) : isLocked ? (
                'Account Locked'
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <div className="divider">
            <span>or</span>
          </div>

          <button
            className="btn-google"
            onClick={handleGoogleLogin}
            type="button"
            disabled={isLocked}
          >
            <svg className="google-icon" viewBox="0 0 24 24" width="24" height="24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Continue with Google
          </button>

          <div className="signup-redirect">
            <p>Don't have an account?
              <button
                type="button"
                className="signup-link"
                onClick={handleSignupRedirect}
              >
                Sign up here
              </button>
            </p>
          </div>

          {server && (
            <div className={`login-message ${server.includes('Failed') || server.includes('locked') ? 'error' : 'success'}`}>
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


