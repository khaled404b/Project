import React, { useState } from 'react'
import { motion } from 'framer-motion'
import './Header.css'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const menuVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 }
  }

  const linkVariants = {
    hover: { color: '#00a8e8', x: 5 }
  }

  return (
    <motion.header 
      className="header"
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container header-container">
        <motion.div 
          className="logo"
          whileHover={{ scale: 1.05 }}
        >
          <i className="fas fa-drafting-compass"></i>
          <span>Frame</span>
        </motion.div>

        <button 
          className="menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <i className={`fas fa-${isMenuOpen ? 'times' : 'bars'}`}></i>
        </button>

        <motion.nav 
          className={`nav ${isMenuOpen ? 'active' : ''}`}
          variants={menuVariants}
          initial="hidden"
          animate={isMenuOpen ? "visible" : "hidden"}
        >
          <motion.a href="#home" variants={linkVariants} whileHover="hover">Home</motion.a>
          <motion.a href="#portfolio" variants={linkVariants} whileHover="hover">Portfolio</motion.a>
          <motion.a href="#services" variants={linkVariants} whileHover="hover">Services</motion.a>
          <motion.a href="#about" variants={linkVariants} whileHover="hover">About</motion.a>
          <motion.a href="#contact" variants={linkVariants} whileHover="hover">Contact</motion.a>
        </motion.nav>
      </div>
    </motion.header>
  )
}
