import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  Heart,
  Leaf
} from 'lucide-react'
import './Contact.css'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)
  const [ref, inView] = useInView({ threshold: 0.1 })

  // Validation functions
  const validateField = (name, value) => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Name is required'
        if (value.trim().length < 2) return 'Name must be at least 2 characters'
        if (value.trim().length > 50) return 'Name must be less than 50 characters'
        if (!/^[a-zA-Z\s]+$/.test(value.trim())) return 'Name can only contain letters and spaces'
        return ''
      
      case 'email':
        if (!value.trim()) return 'Email is required'
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address'
        return ''
      
      case 'subject':
        if (!value.trim()) return 'Subject is required'
        if (value.trim().length < 5) return 'Subject must be at least 5 characters'
        if (value.trim().length > 100) return 'Subject must be less than 100 characters'
        return ''
      
      case 'message':
        if (!value.trim()) return 'Message is required'
        if (value.trim().length < 10) return 'Message must be at least 10 characters'
        if (value.trim().length > 1000) return 'Message must be less than 1000 characters'
        return ''
      
      default:
        return ''
    }
  }

  const validateForm = () => {
    const newErrors = {}
    Object.keys(formData).forEach(field => {
      const error = validateField(field, formData[field])
      if (error) newErrors[field] = error
    })
    return newErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleBlur = (e) => {
    const { name, value } = e.target
    setTouched(prev => ({
      ...prev,
      [name]: true
    }))
    
    const error = validateField(name, value)
    setErrors(prev => ({
      ...prev,
      [name]: error
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Validate all fields
    const newErrors = validateForm()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      setTouched(Object.keys(formData).reduce((acc, key) => ({ ...acc, [key]: true }), {}))
      return
    }
    
    setIsSubmitting(true)
    setSubmitStatus('submitting')
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Success
      setSubmitStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
      setTouched({})
      setErrors({})
      
      // Reset status after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000)
      
    } catch (error) {
      setSubmitStatus('error')
      setTimeout(() => setSubmitStatus(null), 5000)
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      details: "yoga.fitnesse@gmail.com",
      description: "Send us an email anytime"
    },
    {
      icon: Phone,
      title: "Call Us",
      details: "+91 98201 12345",
      description: "Mon-Sat 6:00 AM - 8:00 PM"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: "Palava City, Dombivli",
      description: "Maharashtra, India"
    },
    {
      icon: Clock,
      title: "Class Timings",
      details: "6:00 AM - 8:00 PM",
      description: "Monday to Saturday"
    }
  ]

  const socialLinks = [
    {
      name: "Facebook",
      url: "https://www.facebook.com/monika.panwar.129?mibextid=ZbWKwL",
      icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Facebook_Logo_%282019%29.png/1200px-Facebook_Logo_%282019%29.png"
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/yoga.fitnesse?igsh=M2g0aGx3ZnQwZnI1",
      icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Instagram_logo_2016.svg/2048px-Instagram_logo_2016.svg.png"
    },
    {
      name: "WhatsApp",
      url: "https://chat.whatsapp.com/IK8fwVBUlWL0wxAMwP2BZi",
      icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/WhatsApp.svg/479px-WhatsApp.svg.png"
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/monica-panwar-944255258?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/LinkedIn_logo_initials.png/800px-LinkedIn_logo_initials.png"
    },
    {
      name: "YouTube",
      url: "https://youtube.com/@yoga.fitnesse?si=FbSWQdbmitL2VoVh",
      icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/YouTube_full-color_icon_%282017%29.svg/2560px-YouTube_full-color_icon_%282017%29.svg.png"
    }
  ]

  return (
    <div className="contact">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="yoga-pattern" />
        <div className="floating-elements">
          <div className="floating-element floating-leaf">🍃</div>
          <div className="floating-element floating-sun">☀️</div>
          <div className="floating-element floating-moon">🌙</div>
          <div className="floating-element floating-star">⭐</div>
        </div>
        <div className="container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="hero-text"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
                             <motion.h1
                 className="hero-title"
                 initial={{ opacity: 0, y: 30 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ duration: 0.8, delay: 0.7 }}
               >
                 <span className="title-line">Get in <span className="highlight">Touch</span></span>
                 <span className="om-symbol">ॐ</span>
               </motion.h1>
              <motion.p
                className="hero-subtitle"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.9 }}
              >
                Connect with us and begin your transformative yoga journey today.
                We're here to guide you every step of the way.
              </motion.p>

              <motion.div
                className="hero-stats"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.1 }}
              >
                <div className="stat-item">
                  <div className="stat-icon">
                    <MessageCircle size={24} />
                  </div>
                  <div className="stat-number">24/7</div>
                  <div className="stat-label">Support</div>
                </div>
                <div className="stat-item">
                  <div className="stat-icon">
                    <Heart size={24} />
                  </div>
                  <div className="stat-number">500+</div>
                  <div className="stat-label">Students</div>
                </div>
                <div className="stat-item">
                  <div className="stat-icon">
                    <Leaf size={24} />
                  </div>
                  <div className="stat-number">5+</div>
                  <div className="stat-label">Years</div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="contact-info-section">
        <div className="yoga-pattern" />
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="header-icon"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <MessageCircle size={50} />
            </motion.div>
            <h2>How to Reach Us</h2>
            <p>We're here to help you on your wellness journey</p>
          </motion.div>

          <motion.div
            className="contact-info-grid"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {contactInfo.map((info, index) => {
              const Icon = info.icon
              return (
                <motion.div
                  key={info.title}
                  className="contact-info-card card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10, scale: 1.02 }}
                >
                  <div className="info-icon-wrapper">
                    <div className="info-icon">
                      <Icon size={32} />
                    </div>
                  </div>
                  <h3>{info.title}</h3>
                  <p className="info-details">{info.details}</p>
                  <p className="info-description">{info.description}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-form-section">
        <div className="yoga-pattern" />
        <div className="container">
          <motion.div
            className="form-content"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="form-text"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="form-header-icon"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <Send size={50} />
              </motion.div>
              <h2>Send us a Message</h2>
              <p>
                Have questions about our classes or want to start your yoga journey?
                We'd love to hear from you. Send us a message and we'll respond as soon as possible.
              </p>
              <div className="form-features">
                <motion.div
                  className="feature"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  <span className="feature-icon">🌸</span>
                  <span>Quick Response</span>
                </motion.div>
                <motion.div
                  className="feature"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  viewport={{ once: true }}
                >
                  <span className="feature-icon">🌿</span>
                  <span>Personalized Guidance</span>
                </motion.div>
                <motion.div
                  className="feature"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  viewport={{ once: true }}
                >
                  <span className="feature-icon">🧘‍♀️</span>
                  <span>Expert Advice</span>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              className="contact-form"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
                             <form onSubmit={handleSubmit} className="form card">
                 <div className={`form-group ${errors.name && touched.name ? 'has-error' : ''}`}>
                   <label htmlFor="name">
                     Full Name <span className="required">*</span>
                   </label>
                   <input
                     type="text"
                     id="name"
                     name="name"
                     value={formData.name}
                     onChange={handleChange}
                     onBlur={handleBlur}
                     placeholder="Enter your full name"
                     className={errors.name && touched.name ? 'error' : ''}
                   />
                   {errors.name && touched.name && (
                     <motion.div
                       className="error-message"
                       initial={{ opacity: 0, y: -10 }}
                       animate={{ opacity: 1, y: 0 }}
                       exit={{ opacity: 0, y: -10 }}
                     >
                       <span className="error-icon">⚠️</span>
                       {errors.name}
                     </motion.div>
                   )}
                 </div>

                 <div className={`form-group ${errors.email && touched.email ? 'has-error' : ''}`}>
                   <label htmlFor="email">
                     Email Address <span className="required">*</span>
                   </label>
                   <input
                     type="email"
                     id="email"
                     name="email"
                     value={formData.email}
                     onChange={handleChange}
                     onBlur={handleBlur}
                     placeholder="Enter your email address"
                     className={errors.email && touched.email ? 'error' : ''}
                   />
                   {errors.email && touched.email && (
                     <motion.div
                       className="error-message"
                       initial={{ opacity: 0, y: -10 }}
                       animate={{ opacity: 1, y: 0 }}
                       exit={{ opacity: 0, y: -10 }}
                     >
                       <span className="error-icon">⚠️</span>
                       {errors.email}
                     </motion.div>
                   )}
                 </div>

                 <div className={`form-group ${errors.subject && touched.subject ? 'has-error' : ''}`}>
                   <label htmlFor="subject">
                     Subject <span className="required">*</span>
                   </label>
                   <input
                     type="text"
                     id="subject"
                     name="subject"
                     value={formData.subject}
                     onChange={handleChange}
                     onBlur={handleBlur}
                     placeholder="What is this about?"
                     className={errors.subject && touched.subject ? 'error' : ''}
                   />
                   {errors.subject && touched.subject && (
                     <motion.div
                       className="error-message"
                       initial={{ opacity: 0, y: -10 }}
                       animate={{ opacity: 1, y: 0 }}
                       exit={{ opacity: 0, y: -10 }}
                     >
                       <span className="error-icon">⚠️</span>
                       {errors.subject}
                     </motion.div>
                   )}
                 </div>

                 <div className={`form-group ${errors.message && touched.message ? 'has-error' : ''}`}>
                   <label htmlFor="message">
                     Message <span className="required">*</span>
                   </label>
                   <textarea
                     id="message"
                     name="message"
                     value={formData.message}
                     onChange={handleChange}
                     onBlur={handleBlur}
                     rows="5"
                     placeholder="Tell us more about your inquiry..."
                     className={errors.message && touched.message ? 'error' : ''}
                   ></textarea>
                   <div className="char-counter">
                     {formData.message.length}/1000
                   </div>
                   {errors.message && touched.message && (
                     <motion.div
                       className="error-message"
                       initial={{ opacity: 0, y: -10 }}
                       animate={{ opacity: 1, y: 0 }}
                       exit={{ opacity: 0, y: -10 }}
                     >
                       <span className="error-icon">⚠️</span>
                       {errors.message}
                     </motion.div>
                   )}
                 </div>

                 {/* Status Messages */}
                 {submitStatus && (
                   <motion.div
                     className={`submit-status ${submitStatus}`}
                     initial={{ opacity: 0, scale: 0.8 }}
                     animate={{ opacity: 1, scale: 1 }}
                     exit={{ opacity: 0, scale: 0.8 }}
                   >
                     {submitStatus === 'submitting' && (
                       <>
                         <div className="loading-spinner"></div>
                         <span>Sending your message...</span>
                       </>
                     )}
                     {submitStatus === 'success' && (
                       <>
                         <span className="success-icon">✅</span>
                         <span>Message sent successfully! We'll get back to you soon.</span>
                       </>
                     )}
                     {submitStatus === 'error' && (
                       <>
                         <span className="error-icon">❌</span>
                         <span>Something went wrong. Please try again.</span>
                       </>
                     )}
                   </motion.div>
                 )}

                 <motion.button
                   type="submit"
                   className="btn btn-primary submit-btn"
                   disabled={isSubmitting}
                   whileHover={!isSubmitting ? { scale: 1.05 } : {}}
                   whileTap={!isSubmitting ? { scale: 0.95 } : {}}
                 >
                   {isSubmitting ? (
                     <>
                       <div className="button-spinner"></div>
                       Sending...
                     </>
                   ) : (
                     <>
                       <Send size={20} />
                       Send Message
                     </>
                   )}
                 </motion.button>
               </form>
            </motion.div>
          </motion.div>
        </div>
      </section >

      {/* Social Media Section */}
      < section className="social-section" >
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="header-icon"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Heart size={50} />
            </motion.div>
            <h2>Connect With Us</h2>
            <p>Follow our journey and stay updated with yoga wisdom</p>
          </motion.div>

          <motion.div
            className="social-grid"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {socialLinks.map((social, index) => (
                             <motion.a
                 key={social.name}
                 href={social.url}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="social-card card"
                 initial={{ opacity: 0, scale: 0.8 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 transition={{ duration: 0.6, delay: index * 0.1 }}
                 viewport={{ once: true }}
                 whileHover={{ scale: 1.05 }}
               >
                 <div className="social-icon">
                   <img src={social.icon} alt={`${social.name} logo`} />
                 </div>
                 <h3>{social.name}</h3>
                 <p>Follow us on {social.name}</p>
               </motion.a>
            ))}
          </motion.div>
        </div>
      </section >

      {/* Location Section */}
      <section className="location-section" >
        <div className="yoga-pattern" />
        <div className="container">
          <motion.div
            className="location-content"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="location-text"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="location-header-icon"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <MapPin size={50} />
              </motion.div>
              <h2>Visit Our Studio</h2>
              <p>
                Experience the peaceful atmosphere of our yoga studio in the heart of Palava City.
                Our space is designed to provide a serene environment for your practice.
              </p>
              <div className="location-details">
                <motion.div
                  className="detail-item"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  <MapPin size={20} />
                  <span>Palava City, Dombivli, Maharashtra, India</span>
                </motion.div>
                <motion.div
                  className="detail-item"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  viewport={{ once: true }}
                >
                  <Clock size={20} />
                  <span>Monday - Saturday: 6:00 AM - 8:00 PM</span>
                </motion.div>
                <motion.div
                  className="detail-item"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  viewport={{ once: true }}
                >
                  <Phone size={20} />
                  <span>+91 98201 12345</span>
                </motion.div>
              </div>
            </motion.div>

                         <motion.div
               className="location-map"
               initial={{ opacity: 0, x: 50 }}
               whileInView={{ opacity: 1, x: 0 }}
               transition={{ duration: 0.8, delay: 0.4 }}
               viewport={{ once: true }}
             >
               <div className="map-container card">
                 <iframe
                   src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.5!2d72.8!3d19.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDEyJzAwLjAiTiA3MsKwNDgnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                   width="100%"
                   height="400"
                   style={{ border: 0 }}
                   allowFullScreen=""
                   loading="lazy"
                   referrerPolicy="no-referrer-when-downgrade"
                   title="Yoga.Fitnesse Studio Location"
                 ></iframe>
                 <div className="map-overlay">
                   <h3>Palava City, Dombivli</h3>
                   <p>Maharashtra, India</p>
                   <motion.a
                     href="https://maps.google.com/?q=Palava+City+Dombivli+Maharashtra+India"
                     target="_blank"
                     rel="noopener noreferrer"
                     className="btn btn-secondary"
                     whileHover={{ scale: 1.05 }}
                     whileTap={{ scale: 0.95 }}
                   >
                     Get Directions
                   </motion.a>
                 </div>
               </div>
             </motion.div>
          </motion.div>
        </div >
      </section >
    </div >
  )
}
