# Sponsorship Management System - Frontend

A premium Next.js 14+ frontend application for managing sports sponsorships, contracts, and payments.

## 🚀 Tech Stack

- **Next.js 14+** - React framework with App Router
- **React 18** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Premium icon set
- **Recharts** - Charting library for analytics
- **date-fns** - Date manipulation

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🎨 Design System

### Color Palette
- **Primary**: Blue gradient (50-900)
- **Accent**: Purple/Pink gradient
- **Success**: Green tones
- **Warning**: Amber/Orange
- **Danger**: Red tones

### Animations
- Fade in/out
- Slide transitions
- Scale effects
- Float effect
- Shimmer effect
- Bounce subtle

### Effects
- Glassmorphism
- Gradient backgrounds
- Premium shadows
- Glow effects

## 📁 Project Structure

```
frontend/
├── app/              # Next.js app directory
│   ├── layout.js     # Root layout
│   ├── page.js       # Home page
│   └── globals.css   # Global styles
├── components/       # React components
├── services/         # API service functions
├── utils/            # Utility functions
├── context/          # React context providers
└── package.json      # Dependencies
```

## 🌐 Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## 🎯 Features

- Premium UI/UX design
- Smooth animations
- Responsive layout
- Dark mode support (planned)
- Real-time data updates
- Interactive dashboards

## 📝 Development

The application connects to the FastAPI backend at `http://localhost:8000`.

Make sure the backend server is running before starting the frontend.

## 🔗 Backend Integration

This frontend connects to the Sponsorship Management System backend API with 37+ endpoints for:
- Sponsor management
- Match scheduling
- Contract tracking
- Payment processing
- Analytics dashboard

## 📄 License

MIT
