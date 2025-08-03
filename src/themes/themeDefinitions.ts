import { Theme } from '../types/theme';

export const theme1: Theme = {
  name: 'Theme 1 - Minimalist',
  colors: {
    primary: '#2c3e50',
    secondary: '#34495e',
    background: '#ffffff',
    surface: '#f8f9fa',
    text: '#2c3e50',
    textSecondary: '#6c757d',
    accent: '#3498db',
    border: '#e9ecef',
  },
  fonts: {
    primary: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
    secondary: "'Inter', sans-serif",
    heading: "'Inter', sans-serif",
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
  },
  layout: {
    maxWidth: '1200px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
};

export const theme2: Theme = {
  name: 'Theme 2 - Dark Sidebar',
  colors: {
    primary: '#1a1a1a',
    secondary: '#2d2d2d',
    background: '#121212',
    surface: '#1e1e1e',
    text: '#ffffff',
    textSecondary: '#b0b0b0',
    accent: '#bb86fc',
    border: '#333333',
  },
  fonts: {
    primary: "'Georgia', 'Times New Roman', serif",
    secondary: "'Georgia', serif",
    heading: "'Georgia', 'Times New Roman', serif",
  },
  spacing: {
    xs: '0.5rem',
    sm: '1rem',
    md: '1.5rem',
    lg: '2rem',
    xl: '3rem',
  },
  layout: {
    maxWidth: '1400px',
    borderRadius: '12px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
  },
};

export const theme3: Theme = {
  name: 'Theme 3 - Colorful Playful',
  colors: {
    primary: '#ff6b6b',
    secondary: '#4ecdc4',
    background: '#f7f1e3',
    surface: '#ffffff',
    text: '#2d3436',
    textSecondary: '#636e72',
    accent: '#ffa726',
    border: '#ffeaa7',
  },
  fonts: {
    primary: "'Pacifico', cursive",
    secondary: "'Comic Sans MS', cursive",
    heading: "'Pacifico', cursive",
  },
  spacing: {
    xs: '0.75rem',
    sm: '1.25rem',
    md: '2rem',
    lg: '3rem',
    xl: '4rem',
  },
  layout: {
    maxWidth: '1000px',
    borderRadius: '20px',
    boxShadow: '0 8px 16px rgba(255,107,107,0.2)',
  },
};

export const themes = {
  theme1,
  theme2,
  theme3,
}; 