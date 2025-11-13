# zkAttest - The Verifiable Credential Engine

A highly interactive landing page for zkAttest, a B2B platform for privacy-preserving zero-knowledge attestations in Web3.

## Features

- 🎨 Modern, dark-themed design with animated backgrounds
- ⚡ Built with Next.js 14, React 18, and TypeScript
- 🎭 Smooth animations powered by Framer Motion
- 🎯 Fully responsive design
- 🌈 Gradient effects and interactive hover states
- 📱 Mobile-friendly navigation
- 🔥 Optimized performance

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React

## Getting Started

### Installation

Install dependencies:

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

Create a production build:

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   ├── Navbar.tsx          # Navigation bar
│   ├── Hero.tsx            # Hero section
│   ├── Features.tsx        # Features section
│   ├── HowItWorks.tsx      # How it works section
│   ├── CodeExample.tsx     # Code example section
│   ├── UseCases.tsx        # Use cases section
│   ├── FAQ.tsx             # FAQ section
│   ├── CTA.tsx             # Call-to-action section
│   ├── Footer.tsx          # Footer
│   └── FloatingIcons.tsx   # Animated background icons
└── public/                 # Static assets
```

## Key Sections

1. **Hero** - Eye-catching introduction with animated background
2. **Features** - Core platform capabilities
3. **How It Works** - 4-step process explanation
4. **Code Example** - Interactive SDK showcase
5. **Use Cases** - Industry-specific applications
6. **FAQ** - Common questions and answers
7. **CTA** - Call-to-action with key metrics
8. **Footer** - Links and additional information

## Customization

### Colors

Primary colors can be customized in `tailwind.config.js`:

```javascript
colors: {
  primary: {
    DEFAULT: '#8B5CF6',
    dark: '#7C3AED',
  },
}
```

### Animations

Custom animations are defined in `tailwind.config.js` and can be modified:

- `float` - Floating animation for icons
- `pulse-slow` - Slow pulse effect
- `gradient` - Gradient animation

## License

MIT License - feel free to use this for your own projects!

## Support

For questions or support, please contact the zkAttest team.
