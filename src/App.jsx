import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Contact from './pages/Contact'
import About from './pages/About'
import Home from './pages/Home'
import GalleryPage, { GalleryNew } from './pages/Gallery'
import Dashboard from './pages/Dashboard'
import { Signup, Verify, Login, Forgot, Reset } from './pages/Auth'
import { AdminLogin, AdminRequest, AdminDashboard } from './pages/Admin'
import Layout from './components/Layout'
import './styles/theme.css'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<GalleryPage />} />
          {/* <Route path="/gallery/new" element={<GalleryNew />} /> */}
          <Route path="/contact" element={<Contact />} />
          {/* <Route path="/dashboard" element={<Dashboard />} /> */}
          {/* <Route path="/signup" element={<Signup />} /> */}
          {/* <Route path="/verify" element={<Verify />} /> */}
          <Route path="/login" element={<Login />} />
          {/* <Route path="/forgot" element={<Forgot />} /> */}
          {/* <Route path="/reset/:token" element={<Reset />} /> */}
          {/* <Route path="/admin/login" element={<AdminLogin />} /> */}
          {/* <Route path="/admin/request" element={<AdminRequest />} /> */}
          {/* <Route path="/admin/dashboard" element={<AdminDashboard />} /> */}
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
