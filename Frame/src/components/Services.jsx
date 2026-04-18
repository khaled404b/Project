import React from 'react'
import { motion } from 'framer-motion'
import './Services.css'

export default function Services() {
  const services = [
    {
      id: 1,
      icon: '🏗️',
      title: 'Exterior Design',
      description: 'Modern and sustainable exterior designs for residential and commercial buildings'
    },
    {
      id: 2,
      icon: '🎨',
      title: 'Interior Design',
      description: 'Creative and functional interior spaces that reflect your style and needs'
    },
    {
      id: 3,
      icon: '📐',
      title: '2D Planning',
      description: 'Detailed 2D floor plans and technical drawings for your projects'
    },
    {
      id: 4,
      icon: '🔧',
      title: 'Consultation',
      description: 'Expert advice and guidance for all your architectural and design needs'
    },
    {
      id: 5,
      icon: '💡',
      title: 'Concept Development',
      description: 'From initial concept to final design, we guide you through every step'
    },
    {
      id: 6,
      icon: '📊',
      title: '3D Visualizations',
      description: 'Realistic 3D visualizations to help you see your vision come to life'
    }
  ]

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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  const iconVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: { duration: 0.6, type: "spring" },
    },
    hover: {
      scale: 1.1,
      rotate: 10,
      transition: { duration: 0.3 },
    },
  }

  return (
    <motion.section 
      id="services"
      className="services section"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Our <span>Services</span>
        </motion.h2>

        <motion.div 
          className="services-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {services.map(service => (
            <motion.div
              key={service.id}
              className="service-card"
              variants={itemVariants}
              whileHover={{
                y: -10,
                boxShadow: "0 20px 40px rgba(102, 126, 234, 0.3)"
              }}
            >
              <motion.div 
                className="service-icon"
                variants={iconVariants}
                initial="hidden"
                whileInView="visible"
                whileHover="hover"
                viewport={{ once: true }}
              >
                {service.icon}
              </motion.div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <motion.div 
                className="service-bottom"
                whileHover={{ x: 5 }}
              >
                <a href="#contact">Learn More <i className="fas fa-arrow-right"></i></a>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  )
}
