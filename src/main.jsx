import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Header from './Header.jsx'
import Hero from './Hero.jsx'
import Service from './Services.jsx'
import Gallery from './Gallery.jsx'
import Blog from './Blog.jsx'
// import AdminPanel from './AdminPanel.jsx'

// import Footer from './Footer.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header />
    <Hero />
    <Service />
    <Gallery />
    <Blog />
    {/* <AdminPanel /> */}
   
  </StrictMode>,
)
