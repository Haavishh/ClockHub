# Customizable Digital Clock

A full-screen digital clock built with React, TypeScript, Tailwind CSS, and Motion, focused on clean typography, smooth transitions, and distinct visual themes.

## Features

- **7 Visual Themes**: Frosted Glass (with ambient mesh background gradients), Minimal Dark, Minimal Light, Neon Terminal, Cyberpunk, Amber Display, and Ocean Abyss.
- **Typography Options**: Switch seamlessly between Sans (`Inter`), Serif (`Playfair Display`), Mono (`JetBrains Mono`), and Display (`Space Grotesk`).
- **Display Controls**: Toggle 12-hour / 24-hour time, seconds display, full date display, and theme-specific neon glow effects.
- **Accurate Time Sync**: Aligns ticks to the start of each second using tabular numerals to prevent horizontal layout jitter.
- **Persistent Preferences**: Automatically saves your active configuration in `localStorage`.

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS v4
- **Animations**: Motion (`motion/react`)
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 20+
- npm (or Bun)

### Installation

```bash
git clone <your-repo-url>
cd customizable-digital-clock
npm install
```

### Development

Start the local development server on port 3000:

```bash
npm run dev
```

### Build & Typecheck

```bash
# Type-check with TypeScript
npm run lint

# Build for production
npm run build

# Preview production build locally
npm run preview
```

## Project Structure

```text
├── .github/                  # GitHub Actions workflows, issue & PR templates, Dependabot
├── src/
│   ├── components/
│   │   ├── ClockDisplay.tsx  # Full-screen clock and date renderer
│   │   └── SettingsPanel.tsx # Slide-over configuration drawer
│   ├── hooks/
│   │   └── useSettings.ts    # Persistent clock settings hook
│   ├── App.tsx               # Root layout and ambient mesh background
│   ├── index.css             # Tailwind CSS and Google Fonts imports
│   ├── main.tsx              # React entry point
│   ├── themes.ts             # Theme definitions
│   └── types.ts              # TypeScript interfaces
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) and our [Code of Conduct](CODE_OF_CONDUCT.md) before opening a pull request.

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
