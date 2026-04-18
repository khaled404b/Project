# Frame Engineering Website - Complete Setup & Deployment Guide

## 📋 What's Been Created

Your complete **React-based animated website** for Frame Engineering Consultant is ready! Here's what you have:

### ✅ Core Components
- **Header** - Navigation bar with mobile menu (sticky)
- **Hero** - Landing section with animated shapes
- **Portfolio** - Filterable project showcase (Exterior, Interior, 2D Plans)
- **Services** - 6 service offerings with icons
- **About** - Company information with statistics
- **Contact** - Contact form with validation
- **Footer** - Links, social media, copyright

### ✅ Animations & Effects
- Framer Motion for smooth animations
- Scroll reveal effects
- Hover animations on buttons and cards
- Floating and rotating shapes
- Stagger animations for lists
- Form submission feedback
- Background waves

### ✅ Features
- Fully responsive (mobile, tablet, desktop)
- Modern gradient backgrounds
- Smooth scroll navigation
- Contact form (frontend-ready)
- Portfolio filtering by category
- Professional color scheme

## 🚀 Quick Start (3 Steps)

### Step 1: Install Dependencies
Open PowerShell or Command Prompt in the Frame directory:
```powershell
npm install
```

### Step 2: Run Development Server
```powershell
npm run dev
```
Your site will open at `http://localhost:3000`

### Step 3: Push to GitHub
```powershell
git init
git config user.name "Your Name"
git config user.email "your@email.com"
git add .
git commit -m "Initial commit: Frame Engineering website"
git remote add origin https://github.com/khaled404b/Frame.git
git branch -M main
git push -u origin main
```

## 📁 File Structure

```
Frame/
├── src/
│   ├── components/
│   │   ├── Header.jsx & Header.css           ✅
│   │   ├── Hero.jsx & Hero.css               ✅
│   │   ├── Portfolio.jsx & Portfolio.css     ✅
│   │   ├── Services.jsx & Services.css       ✅
│   │   ├── About.jsx & About.css             ✅
│   │   ├── Contact.jsx & Contact.css         ✅
│   │   └── Footer.jsx & Footer.css           ✅
│   ├── App.jsx                               ✅
│   ├── main.jsx                              ✅
│   └── index.css                             ✅
├── public/
├── index.html                                ✅
├── vite.config.js                            ✅
├── package.json                              ✅
├── .gitignore                                ✅
├── .env.example                              ✅
├── README.md                                 ✅
├── SETUP.md                                  ✅
├── DEVELOPMENT.md                            ✅
├── setup-git.bat                             ✅
└── setup-git.sh                              ✅
```

## 🎨 Customization Guide

### Change Company Name
1. Edit in `Footer.jsx`: Change "Frame Engineering" to your company name
2. Edit in `Header.jsx`: Update the logo
3. Edit in `Hero.jsx`: Update the headline

### Update Portfolio Projects
In `src/components/Portfolio.jsx`, edit the portfolioItems array:
```javascript
{
  id: 1,
  category: 'exterior',  // or 'interior' or '2d'
  title: 'Your Project Name',
  description: 'Project description',
  icon: '🏢'  // Any emoji icon
}
```

### Add/Edit Services
In `src/components/Services.jsx`, update the services array with your offerings.

### Update Contact Information
In `src/components/Contact.jsx`, edit the contactInfo array:
```javascript
{
  icon: '📍',
  title: 'Location',
  details: 'Your City, Country'
}
```

### Change Colors
Primary colors used throughout:
- **Cyan** (#00a8e8) - Primary accent
- **Navy** (#1a252f) - Dark text  
- **Gold** (#ffd700) - Secondary accent
- **Purple Gradient** (#667eea to #764ba2) - Backgrounds

Edit these in respective component CSS files.

## 📦 Dependencies

Core dependencies (already in package.json):
- `react` v18 - UI library
- `vite` v4 - Build tool
- `framer-motion` v10 - Animations
- `react-router-dom` v6 - Routing (optional, for future)
- `axios` v1 - HTTP client (optional, for future API)

All other common Node dependencies

## 🔧 npm Scripts

```bash
# Development
npm run dev          # Start dev server on localhost:3000

# Production
npm run build        # Build optimized production files
npm run preview      # Preview the production build

# Linting (optional)
npm run lint         # Check code quality
```

## 🌐 Deployment Options

### Option 1: Vercel (Recommended - Free)
1. Push code to GitHub
2. Go to https://vercel.com
3. Import your GitHub repository
4. Vercel auto-deploys on every push

### Option 2: Netlify (Free)
1. Push to GitHub
2. Connect GitHub to https://netlify.com
3. Set build command: `npm run build`
4. Set publish dir: `dist`

### Option 3: GitHub Pages (Free)
Update `vite.config.js`:
```javascript
export default defineConfig({
  base: '/Frame/',
  // ... rest of config
})
```

Then add to package.json:
```json
"scripts": {
  "deploy": "npm run build && git add dist && git commit -m 'Deploy' && git subtree push --prefix dist origin gh-pages"
}
```

### Option 4: Traditional Hosting
Build the project:
```bash
npm run build
```
Upload the `dist/` folder to your web hosting.

## 📱 Responsive Design

The website is fully responsive:
- **Desktop** (1200px+): Full layout
- **Tablet** (768px - 1199px): Adjusted layout
- **Mobile** (<768px): Stack layout, mobile menu

Test with DevTools (F12 → Toggle Device Toolbar)

## 🔐 Security

- `.gitignore` file protects sensitive files
- No hardcoded API keys or secrets
- `.env.example` provided for environment variables
- Form data logged but not sent (for demo)

## 🚨 Troubleshooting

### npm Install Issues
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules
rmdir node_modules /s /q

# Install fresh
npm install
```

### Port 3000 Already In Use
Edit `vite.config.js` and change port to 3001, 3002, etc.

### Git Issues
- Make sure Git is installed: https://git-scm.com/download/win
- Run `git --version` to verify
- Use `setup-git.bat` provided in the project folder

### Build Errors
1. Delete `node_modules`: `rmdir node_modules /s /q`
2. Delete `dist` folder
3. Run `npm install` again
4. Run `npm run build`

## 📚 Resources

- React Docs: https://react.dev
- Framer Motion: https://www.framer.com/motion/
- Vite Docs: https://vitejs.dev
- CSS Tricks: https://css-tricks.com

## ☑️ Pre-Deployment Checklist

Before deploying to production:

- [ ] Change company name everywhere
- [ ] Update portfolio with real projects
- [ ] Update contact information
- [ ] Add real images/icons (currently using emojis)
- [ ] Test on mobile devices
- [ ] Test form submission flow
- [ ] Update social media links
- [ ] Setup custom domain
- [ ] Add analytics (Google Analytics)
- [ ] Test page load speed
- [ ] Optimize images
- [ ] Update SEO metadata in index.html

## 📞 Next Steps

1. **Install Dependencies**: Run `npm install`
2. **Test Locally**: Run `npm run dev`
3. **Customize**: Edit components with your content
4. **Build**: Run `npm run build`
5. **Deploy**: Choose hosting option above
6. **Push to GitHub**: Link your repo to https://github.com/khaled404b/Frame

## 📝 Additional Notes

- All animations are Framer Motion-based (smooth & performant)
- No backend required - this is frontend-only
- Contact form is frontend-ready (integrate your backend as needed)
- Mobile menu automatically appears on screens < 768px
- All images can be replaced with real ones
- Color scheme can be fully customized

## 🎉 You're All Set!

Your Frame Engineering Consultant website is ready to go. The design is modern, animations are smooth, and the content is fully customizable.

**Questions?** Check SETUP.md or DEVELOPMENT.md for more details!

---

**Built with React + Vite + Framer Motion ✨**

Made for Frame Engineering Consultant  
Version 1.0.0  
2026
