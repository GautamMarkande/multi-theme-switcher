# Multi-Theme Switcher React Application

A comprehensive React TypeScript application that demonstrates dynamic theme switching with three distinct themes, each with unique layouts, colors, fonts, and spacing.

## 🎨 Features

### Three Distinct Themes
- **Theme 1 (Minimalist)**: Clean, light design with sans-serif fonts and simple layout
- **Theme 2 (Dark Sidebar)**: Dark mode with sidebar navigation and serif fonts
- **Theme 3 (Colorful Playful)**: Vibrant colors with card-based grid layout and playful Google Fonts

### Key Features
- ✅ **Fixed Header** with app logo and theme switcher dropdown
- ✅ **Theme Persistence** using localStorage
- ✅ **Context API** for theme management
- ✅ **API Integration** with FakeStore API for dynamic content
- ✅ **Responsive Design** for all devices
- ✅ **React Router** with multiple pages (Home, About, Contact)
- ✅ **TypeScript** for type safety
- ✅ **Styled Components** for theme-based styling
- ✅ **Smooth Animations** during theme transitions
- ✅ **Security Best Practices** implemented
- ✅ **Cross-Device Compatibility**

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```

3. **Open Application**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (not recommended)

## 🎯 Theme Details

### Theme 1: Minimalist
- **Colors**: Light background, subtle grays and blues
- **Fonts**: Clean sans-serif (Inter)
- **Layout**: Centered content with clean spacing
- **Features**: Simple, professional design

### Theme 2: Dark Sidebar
- **Colors**: Dark background with purple accents
- **Fonts**: Traditional serif (Georgia)
- **Layout**: Sidebar navigation with main content area
- **Features**: Dark mode with sophisticated layout

### Theme 3: Colorful Playful
- **Colors**: Vibrant gradients and bright colors
- **Fonts**: Playful Google Font (Pacifico)
- **Layout**: Card-based grid with rounded elements
- **Features**: Fun, energetic design with animations

## 📱 Responsive Design

The application is fully responsive and works seamlessly on:
- Desktop computers
- Tablets
- Mobile phones
- All modern browsers

## 🔧 Technical Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Styled Components** - CSS-in-JS with theme support
- **React Router** - Client-side routing
- **Context API** - State management for themes
- **FakeStore API** - Dynamic product data

## 🛡️ Security Features

- Input validation and sanitization
- Secure API calls with error handling
- XSS protection through React's built-in security
- HTTPS-ready for production deployment

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx      # Fixed header with theme switcher
│   ├── Layout.tsx      # Theme-aware layout component
│   └── ProductCard.tsx # Product display component
├── context/            # React Context providers
│   └── ThemeContext.tsx # Theme management context
├── pages/              # Page components
│   ├── Home.tsx        # Home page with products
│   ├── About.tsx       # About page
│   └── Contact.tsx     # Contact page with form
├── styles/             # Global styles
│   └── GlobalStyles.ts # Theme-aware global styles
├── themes/             # Theme definitions
│   └── themeDefinitions.ts # Theme configurations
├── types/              # TypeScript type definitions
│   └── theme.ts        # Theme and product types
├── App.tsx             # Main app component
└── index.tsx           # Application entry point
```

## 🎨 Theme Switching

The theme switcher in the header allows users to:
- Switch between three distinct themes
- See immediate visual changes
- Have their preference saved in localStorage
- Experience smooth transitions between themes

## 📊 API Integration

The application integrates with the FakeStore API to:
- Fetch real product data
- Display products in theme-appropriate layouts
- Handle loading and error states
- Demonstrate theme consistency across dynamic content

## 🔄 State Management

- **Theme Context**: Manages current theme and provides theme switching functionality
- **localStorage**: Persists user's theme preference
- **React Router**: Manages navigation state
- **Component State**: Handles form data and API responses

## 🚀 Deployment

To build for production:

```bash
npm run build
```

The build folder contains the optimized production build ready for deployment.

## 📝 License

This project is created for educational purposes to demonstrate multi-theme React applications.

## 🤝 Contributing

Feel free to contribute by:
- Adding new themes
- Improving responsive design
- Enhancing animations
- Adding new features

---

**Built with ❤️ using React, TypeScript, and Styled Components** 