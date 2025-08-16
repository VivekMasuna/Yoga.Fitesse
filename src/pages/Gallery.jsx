import { useEffect, useState } from 'react'
import { apiGet, apiPost } from '../api'
import './Gallery.css'
import { motion } from 'framer-motion'
import { Image, Heart, Upload, Eye, Sparkles, Leaf, Sun, Moon, Star, X } from 'lucide-react'

export default function GalleryPage() {
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(null)
  
  useEffect(() => {
    apiGet('/api/gallery')
      .then(setImages)
      .catch(() => setImages([]))
      .finally(() => setLoading(false))
  }, [])

  const openImageModal = (image) => {
    setSelectedImage(image)
  }

  const closeImageModal = () => {
    setSelectedImage(null)
  }

  return (
    <div className="gallery">
      {/* Hero Section */}
      <section className="gallery-hero">
        <div className="yoga-pattern"></div>
        <div className="floating-elements">
          <div className="floating-element floating-leaf">🍃</div>
          <div className="floating-element floating-sun">☀️</div>
          <div className="floating-element floating-moon">🌙</div>
        </div>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-content"
          >
            <div className="hero-welcome-image">
              <img 
                src="/assets/gallery_index/7.jpg"
                alt="Welcome to Our Yoga Gallery" 
                className="welcome-image"
              />
            </div>
            <h1 className="gallery-title">
              <span className="title-line">Our Sacred</span>
              <span className="title-line highlight">Gallery</span>
            </h1>
            <p className="gallery-subtitle">
              Explore moments of peace, strength, and transformation captured in our yoga sanctuary
            </p>
            <div className="hero-stats">
              <div className="stat-item">
                <Heart className="stat-icon" />
                <span className="stat-number">{images.length}</span>
                <span className="stat-label">Sacred Moments</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="gallery-content">
        <div className="container">
          {loading ? (
            <div className="loading-container">
              <div className="yoga-loader">
                <div className="loader-circle loader-outer"></div>
                <div className="loader-circle loader-middle"></div>
                <div className="loader-circle loader-inner"></div>
                <div className="loader-om">ॐ</div>
              </div>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="loading-text"
              >
                Loading beautiful moments...
              </motion.p>
            </div>
          ) : images.length === 0 ? (
            <motion.div 
              className="empty-gallery"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <div className="empty-icon">🖼️</div>
              <h3>Gallery Awaits</h3>
              <p>Our sacred space is ready to capture your beautiful yoga journey</p>
              <div className="empty-cta">
                <button className="btn btn-primary">
                  <Upload className="btn-icon" />
                  Share Your First Moment
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="gallery-grid">
              {images.map((img, index) => (
                <motion.div 
                  key={img._id} 
                  className="gallery-item"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02, zIndex: 10 }}
                >
                  <div className="image-container">
                    <img 
                      src={img.image?.url} 
                      alt={img.description} 
                      className="gallery-image"
                      loading="lazy"
                    />
                    <div className="image-overlay">
                      <div className="overlay-content">
                        <div className="overlay-header">
                          <h3>{img.description}</h3>
                          <div className="overlay-meta">
                            <span className="meta-item">
                              <Heart className="meta-icon" />
                              <span>Sacred</span>
                            </span>
                          </div>
                        </div>
                        <div className="overlay-actions">
                          <button 
                            className="btn-view"
                            onClick={() => openImageModal(img)}
                          >
                            <Eye className="btn-icon" />
                            View
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="gallery-cta">
        <div className="yoga-pattern"></div>
        <div className="container">
          <motion.div 
            className="cta-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="cta-icon">
              <Sparkles className="icon-sparkles" />
            </div>
            <h2>Begin Your Transformation</h2>
            <p>Join our community and create your own sacred moments of peace and strength</p>
            <button className="btn btn-primary btn-large">
              <Leaf className="btn-icon" />
              Start Your Journey
            </button>
          </motion.div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <motion.div 
          className="image-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeImageModal}
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeImageModal}>
              <X className="close-icon" />
            </button>
            <img 
              src={selectedImage.image?.url} 
              alt={selectedImage.description} 
              className="modal-image"
            />
            <div className="modal-info">
              <h3>{selectedImage.description}</h3>
              <div className="modal-meta">
                <span className="meta-item">
                  <Star className="meta-icon" />
                  <span>Sacred Moment</span>
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}

export function GalleryNew() {
  const [file, setFile] = useState(null)
  const [description, setDescription] = useState('')
  const [uploading, setUploading] = useState(false)
  const [server, setServer] = useState('')

  const upload = async (e) => {
    e.preventDefault()
    if (!file || !description.trim()) {
      setServer('Please select an image and add a description')
      return
    }

    setUploading(true)
    setServer('')

    const form = new FormData()
    form.append('image', file)
    form.append('description', description)

    try {
      const res = await fetch('/api/gallery', { 
        method: 'POST', 
        credentials: 'include', 
        body: form 
      })
      
      if (!res.ok) {
        throw new Error('Upload failed')
      }
      
      setServer('Image uploaded successfully! 🎉')
      setFile(null)
      setDescription('')
      
      // Reset file input
      const fileInput = document.getElementById('image-input')
      if (fileInput) fileInput.value = ''
      
    } catch (error) {
      setServer('Upload failed. Please try again.')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="gallery-upload">
      <div className="yoga-pattern"></div>
      <div className="container">
        <motion.div 
          className="upload-card"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="upload-header">
            <div className="upload-icon-wrapper">
              <Upload className="upload-icon" />
            </div>
            <h2 className="upload-title">
              <span className="title-line">Share</span>
              <span className="title-line highlight">Your Sacred Moment</span>
            </h2>
            <p className="upload-subtitle">
              Upload a beautiful image from your yoga practice to inspire our community
            </p>
          </div>
          
          <form onSubmit={upload} className="upload-form">
            <div className="form-group">
              <label htmlFor="description" className="form-label">
                <span className="label-icon">📝</span>
                Description
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your sacred yoga moment..."
                className="form-textarea"
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="image-input" className="form-label">
                <span className="label-icon">🖼️</span>
                Choose Image
              </label>
              <div className="file-upload">
                <input
                  id="image-input"
                  type="file"
                  accept="image/*"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                  className="file-input"
                  required
                />
                <div className="file-preview">
                  {file ? (
                    <div className="preview-content">
                      <img 
                        src={URL.createObjectURL(file)} 
                        alt="Preview" 
                        className="preview-image"
                      />
                      <span className="file-name">{file.name}</span>
                    </div>
                  ) : (
                    <div className="upload-placeholder">
                      <div className="upload-placeholder-icon">📁</div>
                      <p>Click to select an image</p>
                      <span className="upload-hint">Share your yoga journey</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            <button 
              type="submit" 
              className="btn btn-primary btn-upload"
              disabled={uploading}
            >
              {uploading ? (
                <>
                  <div className="upload-spinner"></div>
                  Uploading...
                </>
              ) : (
                <>
                  <Upload className="btn-icon" />
                  Share Moment
                </>
              )}
            </button>
          </form>
          
          {server && (
            <motion.div 
              className={`upload-message ${server.includes('successfully') ? 'success' : 'error'}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {server}
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  )
}


