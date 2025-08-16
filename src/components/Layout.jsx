import { useState, useEffect } from 'react'
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Menu, X, Home, Image, User, Phone, LogIn, ArrowRight, Facebook, Instagram, Twitter, Youtube, Mail, MapPin, Linkedin, MessageCircle } from 'lucide-react'
import { Disclosure, Transition } from '@headlessui/react'
import clsx from 'clsx'
import './layout.css'
import React from 'react'

export function Flash() {
  const [msg, setMsg] = useState('')
  const [type, setType] = useState('')
  const location = useLocation()

  useEffect(() => {
    const s = sessionStorage.getItem('flash')
    if (s) {
      try {
        const { message, level } = JSON.parse(s)
        setMsg(message)
        setType(level)
        sessionStorage.removeItem('flash')
      } catch { }
    }
  }, [location.key])

  if (!msg) return null

  return (
    <motion.div
      className={clsx('flash', type)}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
    >
      {msg}
    </motion.div>
  )
}

export default function Layout() {
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()
  const [ref, inView] = useInView({ threshold: 0.1 })
  const navigate = useNavigate()

  // Custom navigation handler that scrolls to top
  const handleNavigation = (href) => {
    // Navigate to the new route
    navigate(href)
    // Scroll to top after navigation
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Scroll to top when location changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Contact', href: '/contact' },
  ]

  const socialLinks = [
    {
      href: 'https://www.facebook.com/monika.panwar.129?mibextid=ZbWKwL',
      icon: 'facebook',
      label: 'Facebook'
    },
    {
      href: 'https://www.instagram.com/yoga.fitnesse?igsh=M2g0aGx3ZnQwZnI1',
      icon: 'instagram',
      label: 'Instagram'
    },
    {
      href: 'https://chat.whatsapp.com/IK8fwVBUlWL0wxAMwP2BZi',
      icon: 'whatsapp',
      label: 'WhatsApp'
    },
    // { 
    //   href: 'https://www.linkedin.com/in/monica-panwar-944255258?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', 
    //   icon: 'linkedin', 
    //   label: 'LinkedIn' 
    // },
    {
      href: 'https://youtube.com/@yoga.fitnesse?si=FbSWQdbmitL2VoVh',
      icon: 'youtube',
      label: 'YouTube'
    },
  ]

  const quickLinks = [
    { name: 'Yoga Classes', href: '/classes', icon: '🧘‍♀️' },
    { name: 'Meditation', href: '/meditation', icon: '🧘' },
    // { name: 'Wellness Tips', href: '/wellness', icon: '🌸' },
    // { name: 'Instructor Profile', href: '/instructor', icon: '👩‍🏫' },
    { name: 'Studio Location', href: '/location', icon: '📍' },
    { name: 'Book Session', href: '/booking', icon: '📅' },
  ]

  const contactInfo = [
    { icon: Phone, text: '+91 98765 43210', href: 'tel:+919876543210', label: 'Call us' },
    { icon: Mail, text: 'info@yogafitnesse.com', href: 'mailto:info@yogafitnesse.com', label: 'Email us' },
    { icon: MapPin, text: 'Delhi, India', href: '#', label: 'Visit us' },
    { icon: MessageCircle, text: 'WhatsApp Chat', href: 'https://chat.whatsapp.com/IK8fwVBUlWL0wxAMwP2BZi', label: 'Chat with us' },
  ]

  const getSocialIcon = (iconName) => {
    switch (iconName) {
      case 'facebook':
        return <Facebook size={20} />
      case 'instagram':
        return <Instagram size={20} />
      case 'whatsapp':
        return <MessageCircle size={20} />
      case 'linkedin':
        return <Linkedin size={20} />
      case 'youtube':
        return <Youtube size={20} />
      case 'mail':
        return <Mail size={20} />
      default:
        return <Facebook size={20} />
    }
  }

  return (
    <div className="site">
      {/* Yoga Background Pattern */}
      <div className="yoga-pattern" />

      {/* Floating Yoga Elements */}
      <motion.div
        className="floating-element"
        style={{ top: '10%', left: '5%' }}
        animate={{
          y: [0, -10, 0],
          rotate: [0, 180, 360]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <span className="om-symbol">ॐ</span>
      </motion.div>

      <motion.div
        className="floating-element"
        style={{ top: '60%', right: '10%' }}
        animate={{
          y: [0, -8, 0],
          rotate: [0, -180, -360]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      >
        <span className="yoga-symbol">🧘‍♀️</span>
      </motion.div>

      {/* Navbar */}
      <Disclosure as="nav" className={clsx('navbar', isScrolled && 'scrolled')}>
        {({ open }) => (
          <>
            <motion.div
              className="navbar-container"
              initial={{ y: -100 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              {/* Logo */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <button onClick={() => handleNavigation('/')} className="brand">
                  <img src="/assets/about/Yoga.FitNesse_Logo.png" alt="Yoga.Fitnesse" className="brand-logo" />
                  <span className="brand-text">Yoga.Fitnesse</span>
                </button>
              </motion.div>

              {/* Desktop Navigation */}
              <div className="navbar-desktop">
                <div className="nav-links">
                  {navigation.map((item) => {
                    const isActive = location.pathname === item.href
                    return (
                      <motion.div
                        key={item.name}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <button
                          onClick={() => handleNavigation(item.href)}
                          className={clsx('nav-link', isActive && 'active')}
                        >
                          {item.name}
                        </button>
                      </motion.div>
                    )
                  })}
                </div>
              </div>

              {/* Login Button */}
              <motion.div
                className="navbar-cta"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <button onClick={() => handleNavigation('/login')} className="btn btn-accent book-now-btn">
                  Login
                  <ArrowRight size={16} />
                </button>
              </motion.div>

              {/* Mobile menu button */}
              <div className="navbar-mobile">
                <Disclosure.Button className="menu-button">
                  <span className="sr-only">Open main menu</span>
                  <AnimatePresence mode="wait">
                    {open ? (
                      <motion.div
                        key="close"
                        initial={{ rotate: -90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: 90, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <X size={24} />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="menu"
                        initial={{ rotate: 90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: -90, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Menu size={24} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Disclosure.Button>
              </div>
            </motion.div>

            {/* Mobile Navigation */}
            <Transition
              enter="transition duration-200 ease-out"
              enterFrom="transform scale-95 opacity-0"
              enterTo="transform scale-100 opacity-100"
              leave="transition duration-100 ease-in"
              leaveFrom="transform scale-100 opacity-100"
              leaveTo="transform scale-95 opacity-0"
            >
              <Disclosure.Panel className="mobile-menu">
                <div className="mobile-nav-links">
                  {navigation.map((item, index) => {
                    const isActive = location.pathname === item.href
                    return (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Disclosure.Button
                          as="button"
                          onClick={() => handleNavigation(item.href)}
                          className={clsx('mobile-nav-link', isActive && 'active')}
                        >
                          {item.name}
                        </Disclosure.Button>
                      </motion.div>
                    )
                  })}
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <Disclosure.Button
                      as={Link}
                      to="/login"
                      className="mobile-nav-link mobile-cta"
                    >
                      Login
                      <ArrowRight size={16} />
                    </Disclosure.Button>
                  </motion.div>
                </div>
              </Disclosure.Panel>
            </Transition>
          </>
        )}
      </Disclosure>

      {/* Flash Messages */}
      <AnimatePresence>
        <Flash />
      </AnimatePresence>

      {/* Main Content */}
      <main className="main-content" ref={ref}>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          {/* Social Links */}
          <div className="footer-section first-footer-section">
            <img
              src="/assets/yoga_fitnesse_logo.png"
              alt="Yoga Fitnesse Logo"
              className="footer-logo"
            />
            <div>
              <h4 className="namaste">Namaste 🙏</h4>
              <ul className="social-links">
                {socialLinks.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="social-link"
                    >
                      {getSocialIcon(social.icon)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-nav">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button onClick={() => handleNavigation(link.href)} className="footer-link">
                    <span className="footer-link-icon">{link.icon}</span> {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h4>Contact Us</h4>
            <div className="contact-grid">
              {contactInfo.map((info) => (
                <div key={info.text} className="contact-item">
                  <div className="contact-icon-wrapper">
                    {React.createElement(info.icon, { size: 18 })}
                  </div>
                  <div className="contact-details">
                    <span className="contact-label">{info.label}</span>
                    <a href={info.href} target="_blank" rel="noopener noreferrer" className="contact-link">
                      {info.text}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Copyright */}
          <div className="footer-section">
            <div className="copyright">
              <span className="om-symbol">ॐ</span>
              <h6>Copyright &copy; 2024 Yoga.Fitnesse</h6>
              <p className="footer-quote">"Yoga is the journey of the self, through the self, to the self"</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
