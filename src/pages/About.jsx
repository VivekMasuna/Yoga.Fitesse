import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect, useRef, useState } from 'react';
import { 
  Heart, 
  Award, 
  Users, 
  Clock,
  Star,
  Leaf,
  Sun,
  Moon,
  Flower2,
  Sparkles,
  Lightbulb,
  Target,
  Shield,
  Brain,
  Infinity,
  MessageCircle,
  Zap,
  Sparkles as SparklesIcon,
  Crown
} from 'lucide-react';
import './About.css'

// Particle component for floating yoga elements
const FloatingParticle = ({ delay = 0, duration = 10, children }) => (
  <motion.div
    className="floating-particle"
    initial={{ opacity: 0, scale: 0 }}
    animate={{ 
      opacity: [0.3, 0.8, 0.3],
      scale: [0.8, 1.2, 0.8],
      y: [0, -20, 0],
      rotate: [0, 180, 360]
    }}
    transition={{
      duration,
      delay,
      repeat: Infinity,
      ease: "easeInOut"
    }}
  >
    {children}
  </motion.div>
)

// Animated background pattern
const AnimatedBackground = () => (
  <div className="animated-background">
    <div className="mandala-pattern" />
    <div className="energy-waves" />
    <div className="floating-symbols">
      <span>ॐ</span>
      <span>☸</span>
      <span>🌸</span>
      <span>🧘‍♀️</span>
      <span>🌿</span>
      <span>✨</span>
    </div>
  </div>
)

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.1 })
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, -50])
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0])

  const [currentImage, setCurrentImage] = useState(0)
  const images = [
    "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop",
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
    "https://plus.unsplash.com/premium_photo-1683133269843-09a177048cef?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [images.length])

  const features = [
    {
      icon: Award,
      title: "Expert Guidance",
      description: "Learn from certified instructors with traditional wisdom",
      color: "var(--primary)"
    },
    {
      icon: Heart,
      title: "Holistic Wellness",
      description: "Complete mind-body-spirit approach through ancient yoga practices",
      color: "var(--accent)"
    },
    {
      icon: Users,
      title: "Community Support",
      description: "Join a supportive community on the wellness journey",
      color: "var(--nature)"
    },
    {
      icon: Clock,
      title: "Flexible Schedule",
      description: "Classes available at various times to fit your lifestyle",
      color: "var(--primary)"
    },
    {
      icon: Shield,
      title: "Safe Practice",
      description: "Professional guidance ensuring injury-free practice",
      color: "var(--accent-light)"
    },
    {
      icon: Leaf,
      title: "Natural Healing",
      description: "Ancient techniques for modern wellness and natural recovery",
      color: "var(--nature)"
    },
    {
      icon: Brain,
      title: "Mental Clarity",
      description: "Sharpen focus and find inner peace through meditation",
      color: "var(--primary-light)"
    },
    {
      icon: Zap,
      title: "Energy Boost",
      description: "Revitalize your energy and enhance your daily vitality",
      color: "var(--accent)"
    },
    {
      icon: Sun,
      title: "Morning Vitality",
      description: "Start your day with renewed energy and positive mindset",
      color: "var(--nature)"
    },
    {
      icon: Target,
      title: "Focused Practice",
      description: "Targeted sessions for specific goals and improvements",
      color: "var(--primary)"
    },
    {
      icon: Moon,
      title: "Evening Relaxation",
      description: "Unwind and prepare for restful sleep and recovery",
      color: "var(--accent-light)"
    }
  ]

  const values = [
    {
      icon: Leaf,
      title: "Natural Living",
      description: "Embracing nature's wisdom for balanced harmony",
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    {
      icon: Sun,
      title: "Inner Light",
      description: "Awakening the divine light within through practice",
      gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
    },
    {
      icon: Moon,
      title: "Peace & Calm",
      description: "Finding tranquility in every moment of life",
      gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
    },
    {
      icon: Flower2,
      title: "Growth & Transformation",
      description: "Continuous evolution through dedicated practice",
      gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
    }
  ]

  const milestones = [
    { 
      year: "2018", 
      title: "Foundation", 
      description: "Yoga.Fitnesse was born",
      icon: "🌱",
      color: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    { 
      year: "2020", 
      title: "Growth", 
      description: "500+ students joined",
      icon: "📈",
      color: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
    },
    { 
      year: "2022", 
      title: "Expansion", 
      description: "New studio locations",
      icon: "🏢",
      color: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
    },
    { 
      year: "2024", 
      title: "Excellence", 
      description: "5000+ lives transformed",
      icon: "🏆",
      color: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
    }
  ]

  return (
    <div className="about" ref={containerRef}>
      <AnimatedBackground />
      
      {/* Hero Section with Parallax */}
      <section className="about-hero">
        <motion.div 
          className="hero-background"
          style={{ y, opacity }}
        >
          <div className="hero-particles">
            <FloatingParticle delay={0} duration={8}>🌸</FloatingParticle>
            <FloatingParticle delay={2} duration={10}>☸</FloatingParticle>
            <FloatingParticle delay={4} duration={12}>ॐ</FloatingParticle>
            <FloatingParticle delay={6} duration={9}>🧘‍♀️</FloatingParticle>
          </div>
        </motion.div>
        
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
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.div
                className="hero-badge"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.8, delay: 0.4, type: "spring" }}
              >
                <Brain size={24} />
                <span>Since 2018</span>
              </motion.div>
              
              <motion.h1 
                className="hero-title"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                Discover the <span className="highlight">Essence</span> of
                <br />Yoga.Fitnesse
              </motion.h1>
              
              <motion.p 
                className="hero-subtitle"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                Where ancient wisdom meets modern practice, creating a sanctuary for 
                transformation, peace, and holistic wellness.
              </motion.p>
              
              <motion.div 
                className="hero-stats"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
              >
                <div className="stat-item">
                  <span className="stat-number">6+</span>
                  <span className="stat-label">Years</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">5000+</span>
                  <span className="stat-label">Lives</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">100%</span>
                  <span className="stat-label">Dedication</span>
                </div>
              </motion.div>
            </motion.div>
            
            <motion.div 
              className="hero-visual"
              initial={{ opacity: 0, x: 50, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4, type: "spring" }}
            >
              <div className="image-carousel">
                {images.map((img, index) => (
                  <motion.img
                    key={index}
                    src={img}
                    alt={`Yoga Practice ${index + 1}`}
                    className={`carousel-image ${index === currentImage ? 'active' : ''}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ 
                      opacity: index === currentImage ? 1 : 0,
                      scale: index === currentImage ? 1 : 0.8
                    }}
                    transition={{ duration: 0.5 }}
                  />
                ))}
                <div className="carousel-indicators">
                  {images.map((_, index) => (
                    <button
                      key={index}
                      className={`indicator ${index === currentImage ? 'active' : ''}`}
                      onClick={() => setCurrentImage(index)}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Story Section with Timeline */}
      <section className="story-section">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2>Our Journey</h2>
            <p>From humble beginnings to transforming thousands of lives</p>
          </motion.div>
          
            <motion.div 
            className="timeline"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
            {milestones.map((milestone, index) => (
            <motion.div 
                key={milestone.year}
                className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
                <div className="timeline-content" style={{ background: milestone.color }}>
                  <div className="milestone-icon">{milestone.icon}</div>
                  <div className="timeline-year">{milestone.year}</div>
                  <h3>{milestone.title}</h3>
                  <p>{milestone.description}</p>
                  <div className="timeline-glow" />
                </div>
                <div className="timeline-marker" />
            </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section with Glassmorphism */}
      <section className="features-section">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2>Why Choose Yoga.Fitnesse</h2>
            <p>Experience the difference of authentic yoga practice</p>
          </motion.div>
          
          <motion.div 
            className="features-grid"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div 
                  key={feature.title}
                  className="feature-card"
                  initial={{ opacity: 0, y: 30, scale: 0.8 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10, scale: 1.02 }}
                >
                  <div className="feature-icon-wrapper" style={{ background: feature.color }}>
                    <Icon size={32} color="white" />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                  <div className="feature-glow" />
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Values Section with 3D Cards */}
      <section className="values-section">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2>Our Core Values</h2>
            <p>The principles that guide our practice and community</p>
          </motion.div>
          
          <motion.div 
            className="values-grid"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <motion.div 
                  key={value.title}
                  className="value-card"
                  style={{ background: value.gradient }}
                  initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
                  whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, rotateY: 5 }}
                >
                  <div className="value-icon">
                    <Icon size={48} color="white" />
                  </div>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                  <div className="value-overlay" />
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Instructor Section with Modern Design */}
      <section className="instructor-section">
        <div className="container">
          <motion.div 
            className="instructor-content"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div 
              className="instructor-visual"
              initial={{ opacity: 0, x: -50, scale: 0.8 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="instructor-image-container">
                <img 
                  src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=600&fit=crop" 
                  alt="Monika Panwar" 
                />
                <div className="image-overlay">
                  <div className="overlay-content">
                    <Brain size={48} />
                    <span>Lead Instructor</span>
                  </div>
                </div>
                <div className="instructor-glow" />
              </div>
              <div className="floating-qualifications">
                <motion.div 
                  className="qualification-badge"
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  <Award size={20} />
                  <span>15+ Years</span>
                </motion.div>
                <motion.div 
                  className="qualification-badge"
                  initial={{ scale: 0, rotate: 180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  viewport={{ once: true }}
                >
                  <Star size={20} />
                  <span>Certified</span>
            </motion.div>
                <motion.div 
                  className="qualification-badge"
                  initial={{ scale: 0, rotate: -90 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  viewport={{ once: true }}
                >
                  <SparklesIcon size={20} />
                  <span>Expert</span>
                </motion.div>
              </div>
            </motion.div>
            
            <motion.div 
              className="instructor-text"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="instructor-header">
                <motion.div
                  className="instructor-badge"
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.5, delay: 0.6, type: "spring" }}
                  viewport={{ once: true }}
                >
                  <div className="founder-icon">
                    <Crown size={20} />
                </div>
                  <span className="founder-text">Founder</span>
                  <div className="badge-sparkle">✨</div>
                </motion.div>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  viewport={{ once: true }}
                >
                  Monika Panwar
                </motion.h2>
                <motion.p 
                  className="instructor-title"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1 }}
                  viewport={{ once: true }}
                >
                  Lead Yoga Instructor & Wellness Guide
                </motion.p>
                </div>
              
              <motion.p 
                className="instructor-description"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                viewport={{ once: true }}
              >
                With over 15 years of dedicated practice and teaching, Monika has transformed 
                thousands of lives through her unique blend of traditional wisdom and modern 
                understanding. Her approach goes beyond physical postures, creating a holistic 
                journey of self-discovery and inner peace.
              </motion.p>
              
              <motion.div 
                className="instructor-highlights"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.4 }}
                viewport={{ once: true }}
              >
                <motion.div 
                  className="highlight-item"
                  whileHover={{ x: 10, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <Target size={20} />
                  <span>Specialized in Therapeutic Yoga</span>
                </motion.div>
                <motion.div 
                  className="highlight-item"
                  whileHover={{ x: 10, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <Brain size={24} />
                  <span>Mindfulness & Meditation Expert</span>
                </motion.div>
                <motion.div 
                  className="highlight-item"
                  whileHover={{ x: 10, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <Lightbulb size={20} />
                  <span>Holistic Wellness Approach</span>
                </motion.div>
              </motion.div>
              
              <motion.button
                className="connect-btn whatsapp-theme"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.6 }}
                viewport={{ once: true }}
              >
                <div className="whatsapp-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                  </svg>
                </div>
                <span>Connect on WhatsApp</span>
                <div className="button-glow" />
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Mission Statement with Floating Elements */}
      <section className="mission-statement">
        <div className="container">
          <motion.div 
            className="mission-content"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div 
              className="mission-icon"
              animate={{ 
                rotate: [0, 5, -5, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Infinity size={80} />
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Our Mission
            </motion.h2>
            
            <motion.p 
              className="mission-text"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              "To create a sanctuary where individuals can discover their inner peace, 
              build strength, and cultivate mindfulness through the ancient practice of yoga. 
              We are committed to making yoga accessible to everyone, fostering a community 
              of wellness and spiritual growth."
            </motion.p>
            
            <motion.div 
              className="mission-signature"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <span className="namaste">Namaste 🙏</span>
              <span className="signature">- Monika Panwar</span>
            </motion.div>
          </motion.div>
        </div>
        
        <div className="mission-particles">
          <FloatingParticle delay={0} duration={8}>✨</FloatingParticle>
          <FloatingParticle delay={2} duration={10}>🌸</FloatingParticle>
          <FloatingParticle delay={4} duration={12}>☸</FloatingParticle>
          <FloatingParticle delay={6} duration={9}>🧘‍♀️</FloatingParticle>
        </div>
      </section>
    </div>
  )
}


