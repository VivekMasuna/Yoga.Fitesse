import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  Heart,
  Award,
  Users,
  Clock,
  Star,
  ArrowRight,
  Play,
  Leaf,
  Sparkles,
  Shield,
  Zap,
  Target,
  Brain,
  Sun,
  Moon
} from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay, FreeMode } from 'swiper/modules'
import CountUp from 'react-countup'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import './Home.css'
import { Link, useNavigate } from 'react-router-dom'

export default function Home() {
  const [ref, inView] = useInView({ threshold: 0.1 })
  const navigate = useNavigate();

  const goToAbout = () => {
    navigate("/about");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const stats = [
    { icon: Heart, count: 2485, label: "Happy Clients", color: "var(--accent)" },
    { icon: Award, count: 15, label: "Years of Experience", color: "var(--primary)" },
    { icon: Star, count: 100, label: "Success Rate %", color: "var(--nature)" }
  ]

  const classes = [
    {
      id: 1,
      title: "Beginner Yoga Class",
      image: "/assets/classes/1.jpg",
      time: "Every Weekend",
      schedule: "Start From 8:00 AM",
      instructor: "Monika Panwar"
    },
    {
      id: 2,
      title: "Standing Yoga",
      image: "/assets/classes/2.jpg",
      time: "May 3, 2024",
      schedule: "9:30 AM - 10:30 AM",
      instructor: "Monika Panwar"
    },
    {
      id: 3,
      title: "Meditation",
      image: "/assets/classes/3.jpg",
      time: "May 4, 2024",
      schedule: "10:00 AM - 11:00 AM",
      instructor: "Monika Panwar"
    },
    {
      id: 4,
      title: "Marichyasana",
      image: "/assets/classes/4.jpg",
      time: "May 5, 2024",
      schedule: "9:00 AM - 10:00 AM",
      instructor: "Monika Panwar"
    },
    {
      id: 5,
      title: "Prenatal Yoga",
      image: "/assets/classes/5.jpg",
      time: "May 6, 2024",
      schedule: "9:00 AM - 10:00 AM",
      instructor: "Monika Panwar"
    },
    {
      id: 6,
      title: "Advanced Yoga Studio",
      image: "/assets/classes/6.jpg",
      time: "Daily Classes",
      schedule: "Instructor Monika Panwar",
      instructor: "Monika Panwar"
    }
  ]

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Yoga Practitioner",
      image: "/assets/gallery_index/1.jpg",
      text: "Yoga.Fitnesse has transformed my life. The classes are amazing and Monika is an incredible instructor. I feel more balanced and peaceful than ever before."
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Business Professional",
      image: "/assets/gallery_index/2.jpg",
      text: "The meditation classes have helped me manage stress at work. The studio has a wonderful atmosphere and the community is very supportive."
    },
    {
      id: 3,
      name: "Priya Sharma",
      role: "Student",
      image: "/assets/gallery_index/3.jpg",
      text: "As a beginner, I was nervous about starting yoga, but Monika made me feel so comfortable. The classes are perfect for all levels."
    }
  ]

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="yoga-pattern" />
        <div className="container">
          <div className="hero-content">
            <motion.div
              className="hero-text"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.h1
                className="hero-title"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Mind Relax
                <br />
                <span className="highlight">Revitalize</span>
                <br />
                Self Care
              </motion.h1>

              <motion.p
                className="hero-subtitle"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Discover the transformative power of yoga and meditation. Join our community
                and embark on a journey of self-discovery, wellness, and inner peace.
              </motion.p>

              <motion.div
                className="hero-buttons"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <motion.button
                  className="btn btn-accent"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Book Class
                  <ArrowRight size={20} />
                </motion.button>
                <motion.button
                  className="btn btn-secondary"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={goToAbout}
                >
                  Learn More
                </motion.button>
              </motion.div>
            </motion.div>

            <motion.div
              className="hero-image"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <img src="/assets/main_1.PNG" alt="Yoga Studio" />

              {/* Floating Elements - Only 1-2 small circles */}
              <motion.div
                className="floating-circle"
                animate={{
                  y: [0, -8, 0],
                  rotate: [0, 180, 360]
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <span className="chakra-symbol">☸</span>
              </motion.div>

              <motion.div
                className="floating-lotus"
                animate={{
                  y: [0, -6, 0],
                  rotate: [0, -180, -360]
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2
                }}
              >
                <span className="lotus-symbol">🌸</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision Mission Section */}
      <section className="vision-mission-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2>Our Vision & Mission</h2>
            <p>Guiding principles that shape our yoga community and practice</p>
          </motion.div>

          <div className="vision-mission-grid">
            <motion.div
              className="vision-card card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="vision-icon">
                <span className="lotus-symbol">🌸</span>
              </div>
              <h3>Our Vision</h3>
              <p>
                To create a sanctuary where individuals can discover their inner peace,
                build strength, and cultivate mindfulness through the ancient practice of yoga.
              </p>
              <div className="health-aspects">
                <span className="aspect-tag">Physical Health</span>
                <span className="aspect-tag">Mental Wellness</span>
                <span className="aspect-tag">Spiritual Growth</span>
                <span className="aspect-tag">Emotional Balance</span>
                <span className="aspect-tag">Social Harmony</span>
              </div>
            </motion.div>

            <motion.div
              className="mission-card card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="mission-icon">
                <span className="om-symbol">ॐ</span>
              </div>
              <h3>Our Mission</h3>
              <p>
                We are committed to making yoga accessible to everyone, fostering a community
                of wellness and spiritual growth through authentic teachings and compassionate guidance.
              </p>
              <div className="health-aspects">
                <span className="aspect-tag">Authentic Practice</span>
                <span className="aspect-tag">Community Support</span>
                <span className="aspect-tag">Personal Growth</span>
                <span className="aspect-tag">Holistic Approach</span>
                <span className="aspect-tag">Mindful Living</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="yoga-pattern" />
        <div className="container">
          <motion.div
            className="stats-grid"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={stat.label}
                  className="stat-card card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <div className="stat-icon">
                    <Icon size={40} />
                  </div>
                  <div className="stat-number">
                    <CountUp
                      end={stat.count}
                      duration={2.5}
                      delay={0.5}
                    />
                    {stat.label.includes('%') && '%'}
                  </div>
                  <div className="stat-label">{stat.label}</div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Classes Section */}
      <section className="classes-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2>Yoga Classes</h2>
            <p>Join our diverse range of yoga classes designed for all levels and needs</p>
          </motion.div>

          <motion.div
            className="classes-slider"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={30}
              slidesPerView={1}
              navigation
              pagination={{ clickable: true }}
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              breakpoints={{
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 3 }
              }}
              className="classes-swiper"
            >
              {classes.map((classItem) => (
                <SwiperSlide key={classItem.id} className="class-slide">
                  <motion.div
                    className="class-card card"
                    whileHover={{ y: -10, scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="class-image">
                      <img src={classItem.image} alt={classItem.title} />
                      <div className="class-overlay">
                        <button className="play-button">
                          <Play size={24} />
                        </button>
                      </div>
                    </div>
                    <div className="class-content">
                      <h3>{classItem.title}</h3>
                      <p className="class-time">{classItem.time}</p>
                      <p className="class-schedule">{classItem.schedule}</p>
                      <p className="class-instructor">Instructor: {classItem.instructor}</p>
                    </div>
                  </motion.div>
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <motion.div
        className="gallery-section"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2>Our Gallery</h2>
            <p>Capturing moments of peace, strength, and transformation</p>
          </motion.div>

          <motion.div
            className="gallery-showcase"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Swiper
              modules={[Navigation, Pagination, Autoplay, FreeMode]}
              className="home-gallery-swiper"
              loop={true}
              speed={3000}
              autoplay={{ delay: 0, disableOnInteraction: false, pauseOnMouseEnter: true }}
              freeMode={true}
              freeModeMomentum={false}
              slidesPerView={1}
              spaceBetween={20}
              navigation
              pagination={{ clickable: true }}
              breakpoints={{
                640: { slidesPerView: 2, spaceBetween: 20 },
                1024: { slidesPerView: 3, spaceBetween: 24 }
              }}
            >
              {[1, 2, 3, 4, 5].map((num) => (
                <SwiperSlide key={num} className="gallery-slide">
                  <div className="gallery-frame">
                    <img src={`/assets/gallery_index/${num}.jpg`} alt={`Gallery ${num}`} />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            <div className="gallery-button-container">
              <button onClick={() => {
                navigate("/gallery");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }} className="view-gallery-btn">
                View Full Gallery
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="yoga-pattern" />
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2>What Our Clients Say</h2>
            <p>Hear from our community about their transformative yoga journey</p>
          </motion.div>

          <motion.div
            className="testimonials-grid"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                className="testimonial-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                <div className="testimonial-header">
                  <div className="quote-icon">"</div>
                  <div className="testimonial-rating">
                    <span className="star">⭐</span>
                    <span className="star">⭐</span>
                    <span className="star">⭐</span>
                    <span className="star">⭐</span>
                    <span className="star">⭐</span>
                  </div>
                </div>

                <p className="testimonial-text">{testimonial.text}</p>

                <div className="testimonial-author">
                  <div className="author-image">
                    <img src={testimonial.image} alt={testimonial.name} />
                  </div>
                  <div className="author-info">
                    <h4>{testimonial.name}</h4>
                    <p>{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  )
}
