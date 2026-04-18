# Frame Engineering Website - Setup Instructions

## Local Setup (Run these commands on your computer)

### Step 1: Navigate to the Project
```bash
cd c:/Users/hp/Documents/Project/Frame
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start Development Server
```bash
npm run dev
```

The website will open at `http://localhost:3000` in your browser.

---

## Push to GitHub

### Step 1: Initialize Git (if not already done)
```bash
git init
git config user.name "Your Name"
git config user.email "your@email.com"
```

### Step 2: Add All Files
```bash
git add .
```

### Step 3: Create Initial Commit
```bash
git commit -m "Initial commit: Frame Engineering website"
```

### Step 4: Add Remote Repository
```bash
git remote add origin https://github.com/khaled404b/Frame.git
```

### Step 5: Push to GitHub
```bash
git branch -M main
git push -u origin main
```

---

## What's Been Created

✅ **Full React Application** with:
- Header with navigation
- Hero section with animations
- Portfolio section (Exterior, Interior, 2D Plans)
- Services showcase
- About section with stats
- Contact form
- Footer with social links

✅ **Animations** using Framer Motion:
- Scroll reveal animations
- Hover effects
- Floating elements
- Stagger animations
- Smooth transitions

✅ **Responsive Design** that works on:
- Desktop
- Tablet
- Mobile

✅ **Files Ready to Deploy**:
- All React components created
- Styling completed
- Configuration ready
- .gitignore file included

---

## Project Features

### Components Included:
1. **Header** - Sticky navigation with mobile menu
2. **Hero** - Landing section with call-to-action
3. **Portfolio** - Categorized project showcase with filtering
4. **Services** - 6 service offerings with descriptions
5. **About** - Company story and statistics
6. **Contact** - Contact form and information
7. **Footer** - Links, social media, copyright

### Animations:
- Start animations on scroll
- Button hover effects
- Card animations on selection
- Floating shapes in hero
- Icon animations
- Form validation feedback

### Responsive:
- Mobile-first design
- Navigation menu adapts to screen size
- Grid layouts responsive
- Touch-friendly buttons

---

## Building for Production

```bash
npm run build
```

This creates an optimized `dist` folder ready for deployment.

---

## Troubleshooting

### npm install not working?
- Clear npm cache: `npm cache clean --force`
- Delete node_modules: `rmdir node_modules /s /q` (Windows)
- Try again: `npm install`

### Port 3000 already in use?
Edit `vite.config.js` and change the port:
```javascript
server: {
  port: 3001, // Change to different port
}
```

### Git not recognized?
Make sure Git is installed from: https://git-scm.com/download/win

---

## Support

For questions about Frame Engineering or this website, contact:
- Email: info@frameengineering.com
- GitHub: https://github.com/khaled404b/Frame

---

**Happy coding! 🚀**
