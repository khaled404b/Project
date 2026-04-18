# Development Guide for Frame Engineering Website

## Project Structure Overview

```
Frame/
├── src/                    # Source code
│   ├── components/        # React components
│   │   ├── Header.jsx     # Navigation header
│   │   ├── Header.css
│   │   ├── Hero.jsx       # Landing section
│   │   ├── Hero.css
│   │   ├── Portfolio.jsx  # Project showcase
│   │   ├── Portfolio.css
│   │   ├── Services.jsx   # Services section
│   │   ├── Services.css
│   │   ├── About.jsx      # About company
│   │   ├── About.css
│   │   ├── Contact.jsx    # Contact form
│   │   ├── Contact.css
│   │   ├── Footer.jsx     # Footer
│   │   └── Footer.css
│   ├── App.jsx           # Main app component
│   ├── main.jsx          # React DOM render
│   └── index.css         # Global styles
├── index.html            # HTML entry point
├── vite.config.js        # Vite configuration
├── package.json          # Dependencies
├── README.md             # Project documentation
├── SETUP.md             # Setup instructions
├── DEVELOPMENT.md       # This file
└── .gitignore           # Git ignore rules
```

## Development Workflow

### 1. Start the Dev Server
```bash
npm run dev
```

This starts Vite on `http://localhost:3000` with hot module replacement (HMR).
Any changes to your code will automatically refresh the browser.

### 2. Component Development

Each component follows this structure:
- Component function in `ComponentName.jsx`
- Styles in `ComponentName.css`
- Animations using Framer Motion

Example component structure:
```jsx
import React from 'react'
import { motion } from 'framer-motion'
import './ComponentName.css'

export default function ComponentName() {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  }

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      variants={itemVariants}
      viewport={{ once: true }}
    >
      {/* Component content */}
    </motion.section>
  )
}
```

### 3. Adding Animations

We use **Framer Motion** for all animations. Common patterns:

#### Scroll Reveal
```jsx
<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  viewport={{ once: true, margin: "-50px" }}
/>
```

#### Hover Effects
```jsx
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
/>
```

#### Stagger Animation
```jsx
<motion.div
  variants={{ /* container variants */ }}
  initial="hidden"
  animate="visible"
>
  {items.map(item => (
    <motion.div variants={{ /* item variants */ }}>
      {/* Item content */}
    </motion.div>
  ))}
</motion.div>
```

### 4. Styling Guidelines

- Use **CSS modules** approach (separate CSS files per component)
- Use CSS Grid and Flexbox for layouts
- Follow mobile-first responsive design
- Color scheme:
  - Primary: `#00a8e8` (Cyan)
  - Dark: `#1a252f` (Navy)
  - Accent: `#ffd700` (Gold)
  - Gradients: `#667eea` to `#764ba2` (Purple)

### 5. Adding New Sections

To add a new section:

1. Create component file: `src/components/SectionName.jsx`
2. Create styles file: `src/components/SectionName.css`
3. Import in `App.jsx` and add to render
4. Add navigation link in `Header.jsx` if needed

Example:
```jsx
// App.jsx
import NewSection from './components/NewSection'

function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <NewSection />  {/* Add here */}
      {/* ... */}
    </div>
  )
}
```

### 6. Adding Portfolio Items

Edit `src/components/Portfolio.jsx`:
```javascript
const portfolioItems = [
  {
    id: 10,
    category: 'exterior', // or 'interior' or '2d'
    title: 'Project Title',
    description: 'Project description',
    icon: '🏢' // Use emoji or change to img
  },
  // Add more items...
]
```

### 7. Customizing Content

Key files to edit for customization:

| File | What to Change |
|------|----------------|
| `Header.jsx` | Navigation links |
| `Hero.jsx` | Headline, CTA buttons |
| `Portfolio.jsx` | Projects, categories |
| `Services.jsx` | Service offerings |
| `About.jsx` | Company info, statistics |
| `Contact.jsx` | Contact information, email |
| `Footer.jsx` | Links, social media |

### 8. Form Handling

The contact form in `Contact.jsx` currently:
- Validates input
- Shows success message
- Logs form data to console

To integrate with backend:
```jsx
const handleSubmit = async (e) => {
  e.preventDefault()
  
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })
    
    if (response.ok) {
      setSubmitted(true)
    }
  } catch (error) {
    console.error('Error:', error)
  }
}
```

## Building for Production

```bash
npm run build
```

This creates an optimized `dist` folder for deployment.

To preview production build:
```bash
npm run preview
```

## Deployment

The built files in `dist/` can be deployed to:
- **Vercel**: https://vercel.com (recommended)
- **Netlify**: https://netlify.com
- **GitHub Pages**: https://pages.github.com
- **Any static hosting**: AWS S3, Azure Static Web Apps, etc.

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
1. Connect GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`

## Code Quality

### Linting
```bash
npm run lint
```

### Best Practices
- Keep components small and focused
- Use functional components with hooks
- Optimize animations for performance
- Test responsive design across devices
- Check accessibility (keyboard navigation, screen readers)

## Common Tasks

### Change Website Colors
Edit color values in component CSS files:
```css
/* Primary color */
color: #00a8e8;

/* Or use in gradient */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Add a New Font
In `index.html`, add font link:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont&display=swap" rel="stylesheet">
```

Then use in CSS:
```css
font-family: 'YourFont', sans-serif;
```

### Disable Animations
Comment out Framer Motion in `App.jsx` or individual components, or set `transition={{ duration: 0 }}` for no animation.

### Mobile Menu Styling
Edit in `Header.css` - media query at `@media (max-width: 768px)`

## Useful Resources

- [React Documentation](https://react.dev)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Vite Documentation](https://vitejs.dev)
- [CSS Tricks](https://css-tricks.com)
- [Web Accessibility](https://www.w3.org/WAI)

## Troubleshooting

### Hot reload not working?
- Check that `npm run dev` is running
- Try hard refresh (Ctrl+Shift+R)
- Check browser console for errors

### Styling not applying?
- Make sure CSS file is imported correctly
- Clear browser cache
- Check selector specificity
- Use `!important` as last resort only

### Animation not smooth?
- Reduce number of animations on page
- Use `will-change` CSS property for elements
- Check browser performance in DevTools

## Version Control

Committed files:
- All source code
- Configuration files
- Documentation

Ignored (in .gitignore):
- `node_modules/`
- `dist/`
- `.env` files
- `.vscode/`
- System files

---

Happy coding! 🚀
