import React from 'react'
import { motion } from 'framer-motion'
import './Hero.css'

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  }

  const floatingVariants = {
    animate: {
      y: [0, -20, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  }

  return (
    <motion.section 
      id="home"
      className="hero"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="container">
        <div className="hero-content">
          <motion.h1 variants={itemVariants} className="hero-title">
            Frame Engineering <span>Consultant</span>
          </motion.h1>
          <motion.p variants={itemVariants} className="hero-subtitle">
            Excellence in Exterior, Interior & 2D Design Planning
          </motion.p>
          <motion.div variants={itemVariants} className="hero-buttons">
            <motion.button 
              className="btn btn-primary"
              whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(0, 168, 232, 0.3)" }}
              whileTap={{ scale: 0.95 }}
            >
              View Our Work
            </motion.button>
            <motion.button 
              className="btn btn-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get In Touch
            </motion.button>
          </motion.div>
        </div>
        
        <motion.div className="hero-image" variants={itemVariants}>
          <motion.div 
            className="floating-shape shape-1"
            variants={floatingVariants}
            animate="animate"
          />
          <motion.div 
            className="floating-shape shape-2"
            variants={floatingVariants}
            animate="animate"
            transition={{ delay: 0.5, duration: 4 }}
          />
          <motion.div 
            className="floating-shape shape-3"
            variants={floatingVariants}
            animate="animate"
            transition={{ delay: 1, duration: 4 }}
          />
          <i className="fas fa-building hero-icon"></i>
        </motion.div>
      </div>
    </motion.section>
  )
}
