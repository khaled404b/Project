# Frame Engineering Consultant

A modern, animated React-based website for Frame Engineering Consultant showcasing exterior design, interior design, and 2D planning services.

## Features

- 🎨 **Animated Components** - Smooth animations using Framer Motion
- 📱 **Responsive Design** - Works perfectly on all devices
- 🏗️ **Portfolio Showcase** - Display work in categories (Exterior, Interior, 2D Plans)
- 💼 **Professional Services Section** - Highlight key services
- 📧 **Contact Form** - Get in touch with clients
- ⚡ **Fast Performance** - Built with Vite for lightning-fast development
- 🎯 **Modern Stack** - React 18, Vite, Framer Motion

## Project Structure

```
Frame/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Portfolio.jsx
│   │   ├── Services.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── *.css (Component styles)
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── package.json
└── .gitignore
```

## Installation

1. **Clone the Repository**
```bash
git clone https://github.com/khaled404b/Frame.git
cd Frame
```

2. **Install Dependencies**
```bash
npm install
```

3. **Start Development Server**
```bash
npm run dev
```

The site will open at `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Dependencies

- **React 18** - UI Library
- **Vite** - Build tool and dev server
- **Framer Motion** - Animation library
- **React Router DOM** - Routing (optional, for future features)
- **Axios** - HTTP client (optional, for API calls)

## Website Sections

### 1. **Header/Navigation**
- Sticky navigation bar
- Responsive mobile menu
- Animated logo
- Smooth scroll links

### 2. **Hero Section**
- Eye-catching headline
- Animated floating shapes
- Call-to-action buttons
- Modern gradient background

### 3. **Portfolio**
- Filter by category (All, Exterior, Interior, 2D Plans)
- Animated grid layout
- 9 sample projects showcasing work
- Hover animations on cards

### 4. **Services**
- 6 service cards with icons
- Detailed descriptions
- Service-specific benefits
- Glass-morphism design

### 5. **About**
- Company story
- Key features checklist
- Statistics showcase
- Professional credibility

### 6. **Contact**
- Contact information cards
- Working contact form
- Form validation
- Success message feedback

### 7. **Footer**
- Quick links
- Social media integration
- Copyright information
- Animated version

## Animations Included

- ✨ Scroll reveal animations
- 🎯 Hover effects on buttons and cards
- 📍 Floating elements
- 🔄 Rotation and scale animations
- 💫 Stagger animations for elements
- 🌊 Wave animations in background
- ❤️ Pulsing heart in footer

## Customization

### Change Company Info
Edit the company details in:
- [Footer.jsx](src/components/Footer.jsx) - Company name and links
- [Contact.jsx](src/components/Contact.jsx) - Contact details

### Update Portfolio
Edit the portfolio items in [Portfolio.jsx](src/components/Portfolio.jsx):
```javascript
const portfolioItems = [
  // Add/edit items here
]
```

### Modify Colors
Global colors are defined in each component's CSS file. Main colors:
- Primary: `#00a8e8` (Cyan)
- Dark: `#1a252f` (Dark Navy)
- Accent: `#ffd700` (Gold)
- Gradient: `#667eea` to `#764ba2` (Purple)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized images and assets
- Lazy loading components
- Minimized animations
- Fast load times with Vite

## Future Enhancements

- [ ] 3D Model viewer for designs
- [ ] Blog section
- [ ] Client testimonials
- [ ] Project case studies
- [ ] Multi-language support
- [ ] Dark mode toggle
- [ ] Image gallery with lightbox

## License

This project is open source and available under the MIT License.

## Contact

For questions or support:
- Email: info@frameengineering.com
- GitHub: [khaled404b/Frame](https://github.com/khaled404b/Frame)

## Contributing

Feel free to fork this repository and submit issues or pull requests for improvements.

---

**Built with ❤️ by Frame Engineering Team**
