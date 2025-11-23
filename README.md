# Holiday Party Invitation Web App

A modern, responsive single-page holiday party invitation web app built with Next.js 14, Tailwind CSS, and Framer Motion.

## Features

- 🎨 Custom design system with festive colors (red, green, cream)
- 📱 Fully responsive design (mobile-first, centered card on desktop)
- ✨ Smooth animations using Framer Motion
- 🎄 Diagonal stripe background pattern
- 🎯 Prominent RSVP button with hover effects

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion
- **Icons:** Lucide React
- **Fonts:** Google Fonts (Playfair Display, Montserrat)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Design System

### Colors
- `primary-red`: #FF2E2E
- `primary-green`: #548C59
- `cream-bg`: #F9F7F2
- `text-dark`: #1A1A1A

### Typography
- **Headers:** Playfair Display (Serif)
- **Body:** Montserrat (Sans-serif)

## Project Structure

```
├── app/
│   ├── layout.tsx      # Root layout with font configuration
│   ├── page.tsx        # Main invitation page
│   └── globals.css     # Global styles and stripe pattern
├── tailwind.config.ts  # Tailwind configuration with custom colors
├── next.config.js      # Next.js configuration
└── package.json        # Dependencies
```

## Customization

To update the RSVP form URL, edit the `href` attribute in `app/page.tsx`:

```tsx
<motion.a
  href="YOUR_GOOGLE_FORM_URL_HERE"
  ...
>
```

## Build for Production

```bash
npm run build
npm start
```

## License

Private project for holiday party invitation.

