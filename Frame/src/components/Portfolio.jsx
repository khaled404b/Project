import React, { useState } from 'react'
import { motion } from 'framer-motion'
import './Portfolio.css'

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('all')

  const portfolioItems = [
    {
      id: 1,
      category: 'exterior',
      title: 'Modern Office Building',
      description: 'Contemporary exterior design with sustainable features',
      icon: '🏢'
    },
    {
      id: 2,
      category: 'exterior',
      title: 'Residential Complex',
      description: 'Multi-unit residential building with modern architecture',
      icon: '🏗️'
    },
    {
      id: 3,
      category: 'exterior',
      title: 'Commercial Center',
      description: 'Large-scale commercial space with glass facade',
      icon: '🏛️'
    },
    {
      id: 4,
      category: 'interior',
      title: 'Luxury Office Interior',
      description: 'Premium office space with modern furniture and design',
      icon: '🪑'
    },
    {
      id: 5,
      category: 'interior',
      title: 'Modern Living Room',
      description: 'Contemporary living space with elegant finishes',
      icon: '🛋️'
    },
    {
      id: 6,
      category: 'interior',
      title: 'Restaurant Design',
      description: 'Fine dining restaurant with artistic interior',
      icon: '🍽️'
    },
    {
      id: 7,
      category: '2d',
      title: '2D Floor Plan - Office',
      description: 'Detailed 2D floor plan for commercial office',
      icon: '📐'
    },
    {
      id: 8,
      category: '2d',
      title: '2D Layout - Residential',
      description: 'Comprehensive 2D residential layout design',
      icon: '📏'
    },
    {
      id: 9,
      category: '2d',
      title: '2D Site Plan',
      description: 'Complete site plan with all specifications',
      icon: '📊'
    }
  ]

  const filteredItems = activeCategory === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  }

  const categories = [
    { value: 'all', label: 'All Works' },
    { value: 'exterior', label: 'Exterior' },
    { value: 'interior', label: 'Interior' },
    { value: '2d', label: '2D Plans' }
  ]

  return (
    <motion.section 
      id="portfolio"
      className="portfolio section"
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
          Our <span>Portfolio</span>
        </motion.h2>

        <motion.div 
          className="portfolio-filters"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {categories.map(cat => (
            <motion.button
              key={cat.value}
              className={`filter-btn ${activeCategory === cat.value ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.value)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {cat.label}
            </motion.button>
          ))}
        </motion.div>

        <motion.div 
          className="portfolio-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {filteredItems.map(item => (
            <motion.div
              key={item.id}
              className="portfolio-card"
              variants={itemVariants}
              whileHover={{ 
                y: -10,
                boxShadow: "0 20px 40px rgba(0, 168, 232, 0.3)"
              }}
            >
              <div className="portfolio-card-image">
                <span className="portfolio-icon">{item.icon}</span>
              </div>
              <div className="portfolio-card-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <motion.button 
                  className="view-btn"
                  whileHover={{ x: 5 }}
                >
                  View Details <i className="fas fa-arrow-right"></i>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  )
}
