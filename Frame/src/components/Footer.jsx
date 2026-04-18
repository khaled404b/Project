import React from 'react'
import { motion } from 'framer-motion'
import './Footer.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  const socialLinks = [
    { icon: 'fab fa-facebook', url: '#', label: 'Facebook' },
    { icon: 'fab fa-twitter', url: '#', label: 'Twitter' },
    { icon: 'fab fa-linkedin', url: '#', label: 'LinkedIn' },
    { icon: 'fab fa-instagram', url: '#', label: 'Instagram' }
  ]

  return (
    <motion.footer 
      className="footer"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
    >
      <div className="container">
        <div className="footer-grid">
          <motion.div variants={itemVariants} className="footer-section">
            <h3>Frame Engineering</h3>
            <p>Creating exceptional architectural designs and solutions for a better future.</p>
          </motion.div>

          <motion.div variants={itemVariants} className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#portfolio">Portfolio</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#about">About</a></li>
            </ul>
          </motion.div>

          <motion.div variants={itemVariants} className="footer-section">
            <h4>Services</h4>
            <ul>
              <li><a href="#portfolio">Exterior Design</a></li>
              <li><a href="#portfolio">Interior Design</a></li>
              <li><a href="#portfolio">2D Planning</a></li>
              <li><a href="#contact">Consultation</a></li>
            </ul>
          </motion.div>

          <motion.div variants={itemVariants} className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.url}
                  className="social-icon"
                  aria-label={link.label}
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <i className={link.icon}></i>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div 
          variants={itemVariants}
          className="footer-bottom"
        >
          <p>&copy; {currentYear} Frame Engineering Consultant. All rights reserved.</p>
          <p>Designed with <motion.span animate={{ color: ['#ff0000', '#ff6b6b', '#ff0000'] }} transition={{ duration: 2, repeat: Infinity }}>❤</motion.span> by Frame Team</p>
        </motion.div>
      </div>
    </motion.footer>
  )
}
