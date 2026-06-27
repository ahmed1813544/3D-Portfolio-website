<img width="952" height="428" alt="image" src="https://github.com/user-attachments/assets/aab4d5f7-d51e-4f18-be6b-d26f366a5ab4" />

# 3D Portfolio Website

A stunning, interactive 3D portfolio website built with Three.js, featuring immersive animations, creative effects, and a modern motion-driven design system.

![Portfolio Preview](https://via.placeholder.com/1200x600/09110f/9bf4df?text=3D+Portfolio+Preview)

[👀 View Interactive Preview](preview.html) | [🌐 Live Demo](https://ahmed1813544.github.io/3D-Portfolio-website/)

## 🌟 Features

### Visual Experience
- **Interactive 3D Scene**: Real-time Three.js background with animated geometric shapes, particles, and constellation effects
- **Motion-Driven Design**: Smooth scroll animations, hover effects, and entrance animations using Intersection Observer
- **Dynamic Background**: Animated gradient backgrounds that shift over time for a living, breathing atmosphere
- **Cursor Glow Effect**: Interactive teal radial gradient that follows mouse movement
- **Responsive Design**: Fully responsive layout optimized for desktop, tablet, and mobile devices

### Creative Elements
- **Animated Project Cards**: Project cards with lift effects, enhanced shadows, and gradient underline animations
- **Pulsing & Wave Animations**: Custom CSS animations for visual elements (orbit pulses, wave movements)
- **Gradient Text Effects**: Animated gradient text on key elements (eyebrow text cycles through colors)
- **Floating Particles**: 120 coral-colored particles with additive blending for depth
- **Interactive Hover States**: Enhanced feedback on all interactive elements

### Technical Implementation
- **Three.js Integration**: Complex 3D scene with icosahedron core, wireframe shell, orbital rings, and node constellation
- **Performance Optimized**: Respects `prefers-reduced-motion` for accessibility
- **Smooth Animations**: CSS and JavaScript animations with proper timing and easing
- **Modern Build Setup**: Vite for fast development and optimized production builds

## 🚀 Tech Stack

- **Three.js** - 3D graphics and animations
- **Vite** - Build tool and development server
- **Lucide Icons** - Modern icon library
- **CSS3** - Advanced animations and effects
- **Vanilla JavaScript** - No framework dependencies

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/ahmed1813544/3D-Portfolio-website.git

# Navigate to the project directory
cd "codex web"

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎨 Design System

The website follows a motion-driven design philosophy with:

- **Color Palette**: Dark theme with teal (#9bf4df), coral (#ff6b4a), and gold (#f4d48d) accents
- **Typography**: Inter font family for clean, modern readability
- **Animations**: 150-300ms micro-interactions with smooth easing
- **Accessibility**: WCAG AA compliant with reduced motion support

## 📱 Sections

1. **Hero Section**: 
   - Large name display with gradient text effect
   - Role description and call-to-action buttons
   - Stats panel showing launch count and tech stack
   - Interactive 3D background

2. **Work Section**:
   - Three project cards with hover animations
   - Visual representations (orbit, stack, wave)
   - Project descriptions and categories
   - Gradient underline effects on hover

3. **Stack Section**:
   - Technology grid showcasing skills
   - Clean layout with hover effects
   - Responsive grid system

4. **Contact Section**:
   - Call-to-action with email button
   - Gradient background effect
   - Social proof and credibility elements

## 🎯 Key Interactions

- **Scroll Animations**: Elements fade in as they enter viewport
- **Hover Effects**: Cards lift, buttons shine, text colors change
- **3D Scene**: Responds to mouse movement with parallax effects
- **Cursor Glow**: Subtle glow follows cursor for depth
- **Responsive Touch**: Optimized for both desktop and mobile

## 🔧 Customization

### Colors
Edit the CSS variables in `src/styles.css`:
```css
:root {
  --ink: #f5efe4;
  --muted: #b7c7bd;
  --teal: #9bf4df;
  --coral: #ff6b4a;
  --gold: #f4d48d;
}
```

### 3D Scene
Modify the Three.js configuration in `src/main.js`:
- Change colors, geometries, and animations
- Adjust particle count and distribution
- Modify camera positioning and movement

### Content
Update text and links in `index.html`:
- Personalize the hero section
- Add your own projects
- Update contact information

## 🌐 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Contact

For questions or support, please reach out via the contact section on the website.

---

**Built with ❤️ using Three.js and modern web technologies**
