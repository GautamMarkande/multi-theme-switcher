import React, { useState } from 'react';
import styled from 'styled-components';
import { useTheme } from '../context/ThemeContext';
import { ThemeType } from '../types/theme';

const ContactContainer = styled.div<{ theme: any; currentTheme: ThemeType }>`
  ${({ currentTheme, theme }) => 
    currentTheme === 'theme3' 
      ? `
        text-align: center;
        padding: ${theme.spacing.xl} 0;
      `
      : ''
  }
`;

const ContactSection = styled.section<{ theme: any; currentTheme: ThemeType }>`
  margin-bottom: ${({ theme }) => theme.spacing.xl};
  padding: ${({ theme }) => theme.spacing.xl};
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.layout.borderRadius};
  box-shadow: ${({ theme }) => theme.layout.boxShadow};
  
  ${({ currentTheme, theme }) => 
    currentTheme === 'theme3' 
      ? `
        background: linear-gradient(135deg, ${theme.colors.accent}10 0%, ${theme.colors.secondary}10 100%);
        border: 2px solid ${theme.colors.accent};
        margin-bottom: ${theme.spacing.xl};
      `
      : currentTheme === 'theme2'
      ? `
        background-color: ${theme.colors.surface};
        border: 1px solid ${theme.colors.border};
        margin-bottom: ${theme.spacing.lg};
      `
      : `
        background-color: ${theme.colors.surface};
      `
  }
`;

const Title = styled.h1<{ theme: any; currentTheme: ThemeType }>`
  font-family: ${({ theme }) => theme.fonts.heading};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  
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

const ContactGrid = styled.div<{ theme: any; currentTheme: ThemeType }>`
  display: grid;
  gap: ${({ theme }) => theme.spacing.xl};
  
  ${({ currentTheme, theme }) => 
    currentTheme === 'theme3' 
      ? `
        grid-template-columns: 1fr 1fr;
        gap: ${theme.spacing.xl};
      `
      : currentTheme === 'theme2'
      ? `
        grid-template-columns: 3fr 1fr;
        gap: ${theme.spacing.lg};
      `
      : `
        grid-template-columns: 1fr 1fr;
        gap: ${theme.spacing.lg};
      `
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.lg};
  }
`;

const Form = styled.form<{ theme: any; currentTheme: ThemeType }>`
  ${({ currentTheme, theme }) => 
    currentTheme === 'theme3' 
      ? `
        text-align: center;
      `
      : ''
  }
`;

const FormGroup = styled.div<{ theme: any }>`
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const Label = styled.label<{ theme: any; currentTheme: ThemeType }>`
  display: block;
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  font-weight: bold;
  color: ${({ theme }) => theme.colors.text};
  
  ${({ currentTheme, theme }) => 
    currentTheme === 'theme3' 
      ? `
        font-family: ${theme.fonts.secondary};
        font-size: 1.1rem;
        text-align: center;
      `
      : ''
  }
`;

const Input = styled.input<{ theme: any; currentTheme: ThemeType }>`
  width: 100%;
  padding: ${({ theme }) => theme.spacing.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.layout.borderRadius};
  background-color: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  font-family: ${({ theme }) => theme.fonts.primary};
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.accent};
    box-shadow: 0 0 0 2px ${({ theme }) => theme.colors.accent}20;
  }

  ${({ currentTheme, theme }) => 
    currentTheme === 'theme3' 
      ? `
        border: 2px solid ${theme.colors.accent};
        background: linear-gradient(135deg, ${theme.colors.surface} 0%, ${theme.colors.accent}10 100%);
        font-family: ${theme.fonts.secondary};
        font-size: 1.1rem;
        
        &:focus {
          border-color: ${theme.colors.primary};
          box-shadow: 0 0 0 3px ${theme.colors.primary}30;
        }
      `
      : ''
  }
`;

const TextArea = styled.textarea<{ theme: any; currentTheme: ThemeType }>`
  width: 100%;
  padding: ${({ theme }) => theme.spacing.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.layout.borderRadius};
  background-color: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  font-family: ${({ theme }) => theme.fonts.primary};
  min-height: 120px;
  resize: vertical;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.accent};
    box-shadow: 0 0 0 2px ${({ theme }) => theme.colors.accent}20;
  }

  ${({ currentTheme, theme }) => 
    currentTheme === 'theme3' 
      ? `
        border: 2px solid ${theme.colors.accent};
        background: linear-gradient(135deg, ${theme.colors.surface} 0%, ${theme.colors.accent}10 100%);
        font-family: ${theme.fonts.secondary};
        font-size: 1.1rem;
        
        &:focus {
          border-color: ${theme.colors.primary};
          box-shadow: 0 0 0 3px ${theme.colors.primary}30;
        }
      `
      : ''
  }
`;

const SubmitButton = styled.button<{ theme: any; currentTheme: ThemeType }>`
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

const ContactInfo = styled.div<{ theme: any; currentTheme: ThemeType }>`
  ${({ currentTheme, theme }) => 
    currentTheme === 'theme3' 
      ? `
        text-align: center;
      `
      : ''
  }
`;

const InfoItem = styled.div<{ theme: any; currentTheme: ThemeType }>`
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  padding: ${({ theme }) => theme.spacing.md};
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.layout.borderRadius};
  
  ${({ currentTheme, theme }) => 
    currentTheme === 'theme3' 
      ? `
        background: linear-gradient(135deg, ${theme.colors.surface} 0%, ${theme.colors.accent}20 100%);
        border: 2px solid ${theme.colors.accent};
        text-align: center;
        
        &:hover {
          transform: scale(1.05);
          box-shadow: 0 8px 20px ${theme.colors.accent}40;
        }
      `
      : currentTheme === 'theme2'
      ? `
        background-color: ${theme.colors.surface};
        border: 1px solid ${theme.colors.border};
        
        &:hover {
          background-color: ${theme.colors.accent}10;
          border-color: ${theme.colors.accent};
        }
      `
      : `
        background-color: ${theme.colors.surface};
        
        &:hover {
          border-color: ${theme.colors.accent};
        }
      `
  }
  transition: all 0.3s ease;
`;

const InfoIcon = styled.div<{ theme: any; currentTheme: ThemeType }>`
  font-size: 2rem;
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  
  ${({ currentTheme, theme }) => 
    currentTheme === 'theme3' 
      ? `
        font-size: 2.5rem;
        text-align: center;
      `
      : ''
  }
`;

const InfoTitle = styled.h3<{ theme: any; currentTheme: ThemeType }>`
  font-family: ${({ theme }) => theme.fonts.heading};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  
  ${({ currentTheme, theme }) => 
    currentTheme === 'theme3' 
      ? `
        font-size: 1.3rem;
        color: ${theme.colors.primary};
        text-align: center;
      `
      : ''
  }
`;

const InfoText = styled.p<{ theme: any; currentTheme: ThemeType }>`
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.6;
  
  ${({ currentTheme, theme }) => 
    currentTheme === 'theme3' 
      ? `
        font-family: ${theme.fonts.secondary};
        text-align: center;
        font-size: 1.1rem;
      `
      : ''
  }
`;

const Contact: React.FC = () => {
  const { currentTheme, theme } = useTheme();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would send this data to your backend
    alert(currentTheme === 'theme3' 
      ? '🎉 Thanks for your message! We\'ll get back to you soon! 🎉' 
      : 'Thank you for your message! We\'ll get back to you soon.'
    );
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <ContactContainer theme={theme} currentTheme={currentTheme}>
      <ContactSection theme={theme} currentTheme={currentTheme}>
        <Title theme={theme} currentTheme={currentTheme}>
          {currentTheme === 'theme3' ? '📞 Get In Touch! 📞' : 'Contact Us'}
        </Title>
        
        <ContactGrid theme={theme} currentTheme={currentTheme}>
          <Form onSubmit={handleSubmit} theme={theme} currentTheme={currentTheme}>
            <FormGroup theme={theme}>
              <Label theme={theme} currentTheme={currentTheme}>
                {currentTheme === 'theme3' ? '👤 Your Name' : 'Name'}
              </Label>
              <Input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                theme={theme}
                currentTheme={currentTheme}
              />
            </FormGroup>

            <FormGroup theme={theme}>
              <Label theme={theme} currentTheme={currentTheme}>
                {currentTheme === 'theme3' ? '📧 Email Address' : 'Email'}
              </Label>
              <Input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                theme={theme}
                currentTheme={currentTheme}
              />
            </FormGroup>

            <FormGroup theme={theme}>
              <Label theme={theme} currentTheme={currentTheme}>
                {currentTheme === 'theme3' ? '📝 Subject' : 'Subject'}
              </Label>
              <Input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                required
                theme={theme}
                currentTheme={currentTheme}
              />
            </FormGroup>

            <FormGroup theme={theme}>
              <Label theme={theme} currentTheme={currentTheme}>
                {currentTheme === 'theme3' ? '💬 Your Message' : 'Message'}
              </Label>
              <TextArea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                theme={theme}
                currentTheme={currentTheme}
              />
            </FormGroup>

            <SubmitButton type="submit" theme={theme} currentTheme={currentTheme}>
              {currentTheme === 'theme3' ? '🚀 Send Message!' : 'Send Message'}
            </SubmitButton>
          </Form>

          <ContactInfo theme={theme} currentTheme={currentTheme}>
            <InfoItem theme={theme} currentTheme={currentTheme}>
              <InfoIcon theme={theme} currentTheme={currentTheme}>🏢</InfoIcon>
              <InfoTitle theme={theme} currentTheme={currentTheme}>
                {currentTheme === 'theme3' ? '🏢 Company Info' : 'Company'}
              </InfoTitle>
              <InfoText theme={theme} currentTheme={currentTheme}>
                Hipster Pte. Ltd.<br />
                # 01-04, 75 Ayer Rajah Crescent<br />
                139953, Singapore
              </InfoText>
            </InfoItem>

            <InfoItem theme={theme} currentTheme={currentTheme}>
              <InfoIcon theme={theme} currentTheme={currentTheme}>📞</InfoIcon>
              <InfoTitle theme={theme} currentTheme={currentTheme}>
                {currentTheme === 'theme3' ? '📞 Phone' : 'Phone'}
              </InfoTitle>
              <InfoText theme={theme} currentTheme={currentTheme}>
                +65 8231 4107
              </InfoText>
            </InfoItem>

            <InfoItem theme={theme} currentTheme={currentTheme}>
              <InfoIcon theme={theme} currentTheme={currentTheme}>📧</InfoIcon>
              <InfoTitle theme={theme} currentTheme={currentTheme}>
                {currentTheme === 'theme3' ? '📧 Email' : 'Email'}
              </InfoTitle>
              <InfoText theme={theme} currentTheme={currentTheme}>
                hr@hipster-inc.com
              </InfoText>
            </InfoItem>

            <InfoItem theme={theme} currentTheme={currentTheme}>
              <InfoIcon theme={theme} currentTheme={currentTheme}>🌐</InfoIcon>
              <InfoTitle theme={theme} currentTheme={currentTheme}>
                {currentTheme === 'theme3' ? '🌐 Website' : 'Website'}
              </InfoTitle>
              <InfoText theme={theme} currentTheme={currentTheme}>
                www.hipster-inc.com
              </InfoText>
            </InfoItem>

            <InfoItem theme={theme} currentTheme={currentTheme}>
              <InfoIcon theme={theme} currentTheme={currentTheme}>🆔</InfoIcon>
              <InfoTitle theme={theme} currentTheme={currentTheme}>
                {currentTheme === 'theme3' ? '🆔 UEN' : 'UEN'}
              </InfoTitle>
              <InfoText theme={theme} currentTheme={currentTheme}>
                201621408D
              </InfoText>
            </InfoItem>
          </ContactInfo>
        </ContactGrid>
      </ContactSection>
    </ContactContainer>
  );
};

export default Contact; 