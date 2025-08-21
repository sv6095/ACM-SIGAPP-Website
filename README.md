# SRM ACM-SIGAPP Website

A modern, interactive website for the SRM ACM Special Interest Group on Applied Computing, built with Next.js 14, React 18, and cutting-edge web technologies.

## 🚀 Technology Stack

### Frontend
- **Next.js 14** (App Router) with React 18
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Framer Motion** + **GSAP** for animations
- **Lottie React** for JSON animations

### UI & Components
- **Radix UI** for accessible primitives
- **Lucide React** + **React Icons** for icons
- **React Hook Form** + **Zod** for forms & validation
- **Next/Image** with AVIF/WebP optimization
- **Next Themes** for dark/light mode support

### Performance & Analytics
- **Vercel Analytics** for insights
- **Vercel** deployment with edge SSR/ISR
- **Dynamic imports** for heavy animation modules

## 🎨 Design System

### Theme
- Dark base with neon cyan/purple accents
- Glassmorphism cards with backdrop blur
- Subtle gradients and grid textures
- Responsive design with mobile-first approach

### Typography
- **Inter** for headings
- **Source Sans Pro** for body text
- **JetBrains Mono** for code snippets

### Animations
- Magnetic hover effects
- Text scramble and typewriter effects
- Parallax scrolling
- Staggered reveal animations
- Morphing blob backgrounds
- Particle systems
- Floating elements
- Scroll progress indicators
- Liquid morphing effects

## 📁 Project Structure

```
srm-acm-sigapp-website/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles & Tailwind
│   ├── layout.tsx         # Root layout with fonts & theme
│   └── page.tsx           # Main page component
├── components/
│   ├── animations/        # Animation components
│   │   ├── AdvancedParallax.tsx
│   │   ├── AnimatedText.tsx
│   │   ├── FloatingElements.tsx
│   │   ├── LiquidMorph.tsx
│   │   ├── Magnetic.tsx
│   │   ├── ParallaxSection.tsx
│   │   ├── ParticleSystem.tsx
│   │   ├── RotatingTypewriter.tsx
│   │   ├── ScrollProgress.tsx
│   │   ├── StaggeredReveal.tsx
│   │   └── TickerScroll.tsx
│   ├── providers/         # Context providers
│   │   └── ThemeProvider.tsx
│   ├── sections/          # Page sections
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Domains.tsx
│   │   ├── Events.tsx
│   │   ├── Team.tsx
│   │   └── Contact.tsx
│   └── ui/               # Reusable UI components
│       ├── button.tsx
│       ├── card.tsx
│       ├── logo-grid.tsx
│       └── logo.tsx
├── content/              # Static data
│   ├── domains.json
│   ├── events.json
│   ├── logos.json
│   ├── members.json
│   ├── projects.json
│   ├── ticker.json
│   └── ticker.ts
├── lib/                  # Utilities
│   └── utils.ts
├── public/              # Static assets
│   └── logos/           # Logo assets
│       ├── clubs/
│       ├── institutions/
│       └── partners/
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd srm-acm-sigapp-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript type checking
```

### Build for Production

```bash
npm run build
npm start
```

## 🎯 Features

### Sections
- **Hero**: Animated landing with magnetic CTAs and particle effects
- **About**: Mission, vision, and core values with staggered reveals
- **Domains**: Technical and non-technical areas with interactive cards
- **Events**: Upcoming workshops and hackathons with ticker scroll
- **Team**: Member showcase with social links and floating elements
- **Projects**: Portfolio with filtering and parallax effects
- **Contact**: Form with validation, newsletter signup, and social links

### Interactive Elements
- Magnetic hover effects on buttons and cards
- Text animations (scramble, typewriter, rotating)
- Parallax scrolling effects with advanced configurations
- Smooth page transitions and scroll progress indicators
- Responsive navigation with theme switching
- Form validation with real-time feedback
- Liquid morphing backgrounds
- Particle systems and floating elements

### Performance Optimizations
- Image optimization with Next/Image
- Code splitting with dynamic imports
- ISR for static content
- Optimized fonts with next/font
- Reduced motion support for accessibility
- Efficient animation libraries (GSAP + Framer Motion)

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Configure environment variables if needed
3. Deploy automatically on push

### Manual Deployment
```bash
npm run build
# Upload the .next folder to your hosting provider
```

## 📝 Content Management

### Adding Events
Edit `content/events.json` to add new events:
```json
{
  "id": 5,
  "title": "New Workshop",
  "summary": "Description here",
  "date": "Date",
  "time": "Time",
  "location": "Location",
  "cta": "Registration link"
}
```

### Adding Team Members
Edit `content/members.json` to add new members:
```json
{
  "name": "Member Name",
  "role": "Role",
  "skills": ["Skill 1", "Skill 2"],
  "img": "/members/member.png",
  "linkedin": "LinkedIn URL"
}
```

### Adding Projects
Edit `content/projects.json` to add new projects:
```json
{
  "title": "Project Name",
  "domain": "Domain",
  "summary": "Project description",
  "img": "/projects/project.png",
  "github": "GitHub URL"
}
```

### Adding Logos
Edit `content/logos.json` to add new partner/institution logos:
```json
{
  "name": "Organization Name",
  "category": "partners|institutions|clubs",
  "img": "/logos/category/logo.png",
  "url": "Organization URL"
}
```

## 🎨 Animation Components

The project includes a comprehensive set of animation components:

- **AdvancedParallax**: Multi-layer parallax scrolling effects
- **AnimatedText**: Text scramble and reveal animations
- **FloatingElements**: Floating UI elements with physics
- **LiquidMorph**: Morphing blob backgrounds
- **Magnetic**: Magnetic hover effects for interactive elements
- **ParticleSystem**: Dynamic particle animations
- **RotatingTypewriter**: Rotating typewriter text effects
- **ScrollProgress**: Scroll progress indicators
- **StaggeredReveal**: Staggered element reveal animations
- **TickerScroll**: Horizontal scrolling ticker components

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Use Tailwind CSS for styling
- Implement responsive design
- Add proper accessibility attributes
- Test animations with reduced motion preferences

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Contact

- **Giridharan S** (Chairperson) 
- **Divyan S** (Vice Chairperson) 
- **Shantanu V** (Technical Director)
- **Email**: srmacmsigapp@gmail.com
- **Instagram**: [@srmacmsigapp](https://www.instagram.com/srmacmsigapp)
- **LinkedIn**: [SRM ACM SIGAPP](https://www.linkedin.com/company/srm-acm-sigapp)

---

Built with ❤️ by the SRM ACM SIGAPP Team
