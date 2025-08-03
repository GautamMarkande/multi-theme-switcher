import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useTheme } from '../context/ThemeContext';
import { Product } from '../types/theme';
import ProductCard from '../components/ProductCard';
import { ThemeType } from '../types/theme';

const HomeContainer = styled.div<{ theme: any; currentTheme: ThemeType }>`
  ${({ currentTheme, theme }) => 
    currentTheme === 'theme3' 
      ? `
        text-align: center;
        padding: ${theme.spacing.xl} 0;
      `
      : currentTheme === 'theme2'
      ? `
        width: 100%;
        max-width: 100%;
        padding: 0;
        display: flex;
        flex-direction: column;
        min-height: 100vh;
      `
      : ''
  }
`;

const Hero = styled.div<{ theme: any; currentTheme: ThemeType }>`
  margin-bottom: ${({ theme }) => theme.spacing.xl};
  padding: ${({ theme }) => theme.spacing.xl};
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.layout.borderRadius};
  box-shadow: ${({ theme }) => theme.layout.boxShadow};

  ${({ currentTheme, theme }) => 
    currentTheme === 'theme3' 
      ? `
        background: linear-gradient(135deg, ${theme.colors.accent}20 0%, ${theme.colors.secondary}20 100%);
        border: 2px solid ${theme.colors.accent};
        text-align: center;
      `
      : currentTheme === 'theme2'
      ? `
        background-color: ${theme.colors.surface};
        border: 1px solid ${theme.colors.border};
        width: 100%;
        max-width: 100%;
        margin: ${theme.spacing.xl} 0;
        text-align: center;
      `
      : `
        background-color: ${theme.colors.surface};
      `
  }
`;

const Title = styled.h1<{ theme: any; currentTheme: ThemeType }>`
  font-family: ${({ theme }) => theme.fonts.heading};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.md};
  
  ${({ currentTheme, theme }) => 
    currentTheme === 'theme3' 
      ? `
        font-size: 3rem;
        color: ${theme.colors.primary};
        text-shadow: 2px 2px 4px ${theme.colors.accent}40;
      `
      : ''
  }
`;

const Subtitle = styled.p<{ theme: any; currentTheme: ThemeType }>`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 1.1rem;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  
  ${({ currentTheme, theme }) => 
    currentTheme === 'theme3' 
      ? `
        font-family: ${theme.fonts.secondary};
        font-size: 1.3rem;
        color: ${theme.colors.textSecondary};
      `
      : ''
  }
`;

const Button = styled.button<{ theme: any; currentTheme: ThemeType }>`
  background-color: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.surface};
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};
  font-size: 1rem;
  font-weight: bold;
  border-radius: ${({ theme }) => theme.layout.borderRadius};
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  }

  ${({ currentTheme, theme }) => 
    currentTheme === 'theme3' 
      ? `
        background: linear-gradient(45deg, ${theme.colors.primary}, ${theme.colors.accent});
        font-family: ${theme.fonts.primary};
        font-size: 1.2rem;
        padding: ${theme.spacing.lg} ${theme.spacing.xl};
        
        &:hover {
          transform: scale(1.05) rotate(2deg);
          box-shadow: 0 8px 20px ${theme.colors.accent}40;
        }
      `
      : ''
  }
`;

const ProductsGrid = styled.div<{ theme: any; currentTheme: ThemeType }>`
  display: grid;
  gap: ${({ theme }) => theme.spacing.lg};
  margin-top: ${({ theme }) => theme.spacing.xl};
  
  ${({ currentTheme, theme }) => 
    currentTheme === 'theme3' 
      ? `
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: ${theme.spacing.xl};
      `
      : currentTheme === 'theme2'
      ? `
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: ${theme.spacing.lg};
        width: 100%;
        max-width: 100%;
      `
      : `
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: ${theme.spacing.md};
      `
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.md};
  }
`;

const LoadingContainer = styled.div<{ theme: any }>`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 200px;
  font-size: 1.2rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const ErrorContainer = styled.div<{ theme: any }>`
  text-align: center;
  padding: ${({ theme }) => theme.spacing.xl};
  color: ${({ theme }) => theme.colors.accent};
  font-size: 1.1rem;
`;

const Home: React.FC = () => {
  const { currentTheme, theme } = useTheme();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://fakestoreapi.com/products');
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleRefresh = () => {
    window.location.reload();
  };

  if (loading) {
    return (
      <HomeContainer theme={theme} currentTheme={currentTheme}>
        <LoadingContainer theme={theme}>
          Loading amazing products... ✨
        </LoadingContainer>
      </HomeContainer>
    );
  }

  if (error) {
    return (
      <HomeContainer theme={theme} currentTheme={currentTheme}>
        <ErrorContainer theme={theme}>
          <h2>Oops! Something went wrong</h2>
          <p>{error}</p>
          <Button theme={theme} currentTheme={currentTheme} onClick={handleRefresh}>
            Try Again
          </Button>
        </ErrorContainer>
      </HomeContainer>
    );
  }

  return (
    <HomeContainer theme={theme} currentTheme={currentTheme}>
      <Hero theme={theme} currentTheme={currentTheme}>
        <Title theme={theme} currentTheme={currentTheme}>
          {currentTheme === 'theme3' ? '🎉 Welcome to Our Amazing Store! 🎉' : 'Welcome to Our Store'}
        </Title>
        <Subtitle theme={theme} currentTheme={currentTheme}>
          {currentTheme === 'theme3' 
            ? 'Discover incredible products that will make your life awesome! 🌟'
            : 'Discover amazing products from our curated collection.'
          }
        </Subtitle>
        <Button theme={theme} currentTheme={currentTheme}>
          {currentTheme === 'theme3' ? '🚀 Start Shopping!' : 'Shop Now'}
        </Button>
      </Hero>

      <ProductsGrid theme={theme} currentTheme={currentTheme}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ProductsGrid>
    </HomeContainer>
  );
};

export default Home; 