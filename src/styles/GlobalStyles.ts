import { createGlobalStyle } from 'styled-components';
import { Theme } from '../types/theme';

export const GlobalStyles = createGlobalStyle<{ theme: Theme }>`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: ${({ theme }) => theme?.fonts?.primary || "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"};
    background-color: ${({ theme }) => theme?.colors?.background || '#ffffff'};
    color: ${({ theme }) => theme?.colors?.text || '#2c3e50'};
    line-height: 1.6;
    transition: all 0.3s ease-in-out;
    min-height: 100vh;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: ${({ theme }) => theme?.fonts?.heading || "'Inter', sans-serif"};
    color: ${({ theme }) => theme?.colors?.text || '#2c3e50'};
    margin-bottom: ${({ theme }) => theme?.spacing?.md || '1rem'};
  }

  h1 {
    font-size: 2.5rem;
    font-weight: bold;
  }

  h2 {
    font-size: 2rem;
    font-weight: bold;
  }

  h3 {
    font-size: 1.5rem;
    font-weight: bold;
  }

  p {
    margin-bottom: ${({ theme }) => theme?.spacing?.md || '1rem'};
    color: ${({ theme }) => theme?.colors?.textSecondary || '#6c757d'};
  }

  a {
    color: ${({ theme }) => theme?.colors?.accent || '#3498db'};
    text-decoration: none;
    transition: color 0.3s ease;
  }

  a:hover {
    color: ${({ theme }) => theme?.colors?.primary || '#2c3e50'};
  }

  button {
    font-family: ${({ theme }) => theme?.fonts?.primary || "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"};
    cursor: pointer;
    border: none;
    border-radius: ${({ theme }) => theme?.layout?.borderRadius || '8px'};
    transition: all 0.3s ease;
  }

  img {
    max-width: 100%;
    height: auto;
  }

  /* Responsive design */
  @media (max-width: 768px) {
    h1 {
      font-size: 2rem;
    }
    
    h2 {
      font-size: 1.5rem;
    }
    
    h3 {
      font-size: 1.25rem;
    }
  }

  /* Smooth scrolling */
  html {
    scroll-behavior: smooth;
  }

  /* Focus styles for accessibility */
  *:focus {
    outline: 2px solid ${({ theme }) => theme?.colors?.accent || '#3498db'};
    outline-offset: 2px;
  }
`; 