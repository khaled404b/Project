import React from 'react'
import { motion } from 'framer-motion'
import './About.css'

export default function About() {
  const stats = [
    { number: '150+', label: 'Projects Completed' },
    { number: '50+', label: 'Happy Clients' },
    { number: '15', label: 'Years Experience' },
    { number: '100%', label: 'Satisfaction Rate' }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  }

  const statVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <motion.section 
      id="about"
      className="about section"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="container">
        <div className="about-grid">
          <motion.div 
            className="about-content"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            <motion.h2 variants={itemVariants} className="section-title">
              About <span>Frame</span>
            </motion.h2>
            <motion.p variants={itemVariants} className="about-text">
              Frame Engineering Consultant is a leading firm specializing in architectural design and engineering solutions. 
              With over 15 years of experience, we've helped countless clients bring their visions to life.
            </motion.p>
            <motion.p variants={itemVariants} className="about-text">
              Our team of expert architects and engineers are dedicated to delivering exceptional results in exterior design, 
              interior spaces, and detailed 2D planning. We combine creativity with technical expertise to create stunning 
              and functional spaces.
            </motion.p>
            <motion.div 
              className="about-features"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div variants={itemVariants} className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Professional Team</span>
              </motion.div>
              <motion.div variants={itemVariants} className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Quality Assurance</span>
              </motion.div>
              <motion.div variants={itemVariants} className="feature">
                <i className="fas fa-check-circle"></i>
                <span>On-time Delivery</span>
              </motion.div>
              <motion.div variants={itemVariants} className="feature">
                <i className="fas fa-check-circle"></i>
                <span>24/7 Support</span>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div 
            className="about-stats"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="stat-card"
                variants={statVariants}
                whileHover={{ scale: 1.05 }}
              >
                <h3>{stat.number}</h3>
                <p>{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
