import React from 'react';
import styled from 'styled-components';
import { Product } from '../types/theme';
import { useTheme } from '../context/ThemeContext';
import { ThemeType } from '../types/theme';

const Card = styled.div<{ theme: any; currentTheme: ThemeType }>`
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.layout.borderRadius};
  padding: ${({ theme }) => theme.spacing.lg};
  box-shadow: ${({ theme }) => theme.layout.boxShadow};
  transition: all 0.3s ease-in-out;
  cursor: pointer;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  }

  ${({ currentTheme, theme }) => 
    currentTheme === 'theme3' 
      ? `
        border-radius: ${theme.layout.borderRadius};
        background: linear-gradient(135deg, ${theme.colors.surface} 0%, ${theme.colors.accent}20 100%);
        border: 2px solid ${theme.colors.accent};
        
        &:hover {
          transform: scale(1.05) rotate(2deg);
          box-shadow: 0 12px 30px ${theme.colors.accent}40;
        }
      `
      : currentTheme === 'theme2'
      ? `
        border-radius: ${theme.layout.borderRadius};
        background-color: ${theme.colors.surface};
        border: 1px solid ${theme.colors.border};
        
        &:hover {
          background-color: ${theme.colors.accent}10;
          border-color: ${theme.colors.accent};
        }
      `
      : `
        border-radius: ${theme.layout.borderRadius};
        background-color: ${theme.colors.surface};
        
        &:hover {
          border-color: ${theme.colors.accent};
        }
      `
  }
`;

const ProductImage = styled.img<{ theme: any; currentTheme: ThemeType }>`
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: ${({ theme }) => theme.layout.borderRadius};
  margin-bottom: ${({ theme }) => theme.spacing.md};
  transition: all 0.3s ease;

  ${({ currentTheme, theme }) => 
    currentTheme === 'theme3' 
      ? `
        border-radius: 50%;
        height: 150px;
        width: 150px;
        margin: 0 auto ${theme.spacing.md} auto;
        display: block;
        border: 3px solid ${theme.colors.accent};
        
        &:hover {
          transform: rotate(5deg);
        }
      `
      : ''
  }
`;

const ProductTitle = styled.h3<{ theme: any; currentTheme: ThemeType }>`
  font-family: ${({ theme }) => theme.fonts.heading};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  font-size: ${({ currentTheme }) => currentTheme === 'theme3' ? '1.2rem' : '1.1rem'};
  
  ${({ currentTheme, theme }) => 
    currentTheme === 'theme3' 
      ? `
        text-align: center;
        color: ${theme.colors.primary};
      `
      : ''
  }
`;

const ProductDescription = styled.p<{ theme: any; currentTheme: ThemeType }>`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.9rem;
  line-height: 1.4;
  margin-bottom: ${({ theme }) => theme.spacing.md};
  
  ${({ currentTheme, theme }) => 
    currentTheme === 'theme3' 
      ? `
        text-align: center;
        font-family: ${theme.fonts.secondary};
      `
      : ''
  }
`;

const ProductPrice = styled.div<{ theme: any; currentTheme: ThemeType }>`
  font-size: 1.2rem;
  font-weight: bold;
  color: ${({ theme }) => theme.colors.accent};
  margin-bottom: ${({ theme }) => theme.spacing.md};
  
  ${({ currentTheme, theme }) => 
    currentTheme === 'theme3' 
      ? `
        text-align: center;
        font-size: 1.5rem;
        color: ${theme.colors.primary};
      `
      : ''
  }
`;

const ProductRating = styled.div<{ theme: any }>`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const Star = styled.span<{ theme: any }>`
  color: ${({ theme }) => theme.colors.accent};
`;

const Category = styled.span<{ theme: any; currentTheme: ThemeType }>`
  display: inline-block;
  padding: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.sm};
  background-color: ${({ theme }) => theme.colors.accent}20;
  color: ${({ theme }) => theme.colors.accent};
  border-radius: ${({ theme }) => theme.layout.borderRadius};
  font-size: 0.8rem;
  font-weight: bold;
  text-transform: uppercase;
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  
  ${({ currentTheme, theme }) => 
    currentTheme === 'theme3' 
      ? `
        background-color: ${theme.colors.secondary};
        color: ${theme.colors.surface};
        text-align: center;
        display: block;
      `
      : ''
  }
`;

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { currentTheme, theme } = useTheme();

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star key={i} theme={theme}>
          {i <= rating ? '★' : '☆'}
        </Star>
      );
    }
    return stars;
  };

  return (
    <Card theme={theme} currentTheme={currentTheme}>
      <ProductImage 
        src={product.image} 
        alt={product.title}
        theme={theme}
        currentTheme={currentTheme}
      />
      <Category theme={theme} currentTheme={currentTheme}>
        {product.category}
      </Category>
      <ProductTitle theme={theme} currentTheme={currentTheme}>
        {product.title}
      </ProductTitle>
      <ProductDescription theme={theme} currentTheme={currentTheme}>
        {product.description.length > 100 
          ? `${product.description.substring(0, 100)}...` 
          : product.description
        }
      </ProductDescription>
      <ProductPrice theme={theme} currentTheme={currentTheme}>
        ${product.price}
      </ProductPrice>
      <ProductRating theme={theme}>
        {renderStars(product.rating.rate)} ({product.rating.count} reviews)
      </ProductRating>
    </Card>
  );
};

export default ProductCard; 