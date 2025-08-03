import React from "react";
import styled from "styled-components";
import { useTheme } from "../context/ThemeContext";
import { ThemeType } from "../types/theme";

const AboutContainer = styled.div<{ theme: any; currentTheme: ThemeType }>`
  ${({ currentTheme, theme }) =>
    currentTheme === "theme3"
      ? `
        text-align: center;
        padding: ${theme.spacing.xl} 0;
      `
      : ""}
 
`;

const AboutSection = styled.section<{ theme: any; currentTheme: ThemeType }>`
  margin-bottom: ${({ theme }) => theme.spacing.xl};
  padding: ${({ theme }) => theme.spacing.xl};
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.layout.borderRadius};
  box-shadow: ${({ theme }) => theme.layout.boxShadow};

  ${({ currentTheme, theme }) =>
    currentTheme === "theme3"
      ? `
        background: linear-gradient(135deg, ${theme.colors.accent}10 0%, ${theme.colors.secondary}10 100%);
        border: 2px solid ${theme.colors.accent};
        margin-bottom: ${theme.spacing.xl};
      `
      : currentTheme === "theme2"
      ? `
        background-color: ${theme.colors.surface};
        border: 1px solid ${theme.colors.border};
        margin-bottom: ${theme.spacing.lg};
      `
      : `
        background-color: ${theme.colors.surface};
      `}
`;

const Title = styled.h1<{ theme: any; currentTheme: ThemeType }>`
  font-family: ${({ theme }) => theme.fonts.heading};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.lg};

  ${({ currentTheme, theme }) =>
    currentTheme === "theme3"
      ? `
        font-size: 3rem;
        color: ${theme.colors.primary};
        text-shadow: 2px 2px 4px ${theme.colors.accent}40;
      `
      : ""}
`;

const Subtitle = styled.h2<{ theme: any; currentTheme: ThemeType }>`
  font-family: ${({ theme }) => theme.fonts.heading};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.md};

  ${({ currentTheme, theme }) =>
    currentTheme === "theme3"
      ? `
        font-size: 2rem;
        color: ${theme.colors.secondary};
      `
      : ""}
`;

const Content = styled.div<{ theme: any; currentTheme: ThemeType }>`
  ${({ currentTheme, theme }) =>
    currentTheme === "theme3"
      ? `
        text-align: center;
        font-family: ${theme.fonts.secondary};
        font-size: 1.1rem;
      `
      : ""}
`;

const FeatureGrid = styled.div<{ theme: any; currentTheme: ThemeType }>`
  display: grid;
  gap: ${({ theme }) => theme.spacing.lg};
  margin-top: ${({ theme }) => theme.spacing.xl};

  ${({ currentTheme, theme }) =>
    currentTheme === "theme3"
      ? `
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: ${theme.spacing.xl};
      `
      : currentTheme === "theme2"
      ? `
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: ${theme.spacing.lg};
      `
      : `
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: ${theme.spacing.md};
      `}

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.md};
  }
`;

const FeatureCard = styled.div<{ theme: any; currentTheme: ThemeType }>`
  padding: ${({ theme }) => theme.spacing.lg};
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.layout.borderRadius};
  transition: all 0.3s ease;

  ${({ currentTheme, theme }) =>
    currentTheme === "theme3"
      ? `
        background: linear-gradient(135deg, ${theme.colors.surface} 0%, ${theme.colors.accent}20 100%);
        border: 2px solid ${theme.colors.accent};
        text-align: center;
        
        &:hover {
          transform: scale(1.05) rotate(2deg);
          box-shadow: 0 8px 20px ${theme.colors.accent}40;
        }
      `
      : currentTheme === "theme2"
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
          transform: translateY(-2px);
        }
      `}
`;

const FeatureIcon = styled.div<{ theme: any; currentTheme: ThemeType }>`
  font-size: 2.5rem;
  margin-bottom: ${({ theme }) => theme.spacing.md};

  ${({ currentTheme, theme }) =>
    currentTheme === "theme3"
      ? `
        font-size: 3rem;
        text-align: center;
      `
      : ""}
`;

const FeatureTitle = styled.h3<{ theme: any; currentTheme: ThemeType }>`
  font-family: ${({ theme }) => theme.fonts.heading};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.sm};

  ${({ currentTheme, theme }) =>
    currentTheme === "theme3"
      ? `
        font-size: 1.5rem;
        color: ${theme.colors.primary};
        text-align: center;
      `
      : ""}
`;

const FeatureDescription = styled.p<{ theme: any; currentTheme: ThemeType }>`
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.6;

  ${({ currentTheme, theme }) =>
    currentTheme === "theme3"
      ? `
        font-family: ${theme.fonts.secondary};
        text-align: center;
      `
      : ""}
`;

const About: React.FC = () => {
  const { currentTheme, theme } = useTheme();

  const features = [
    {
      icon: "🎨",
      title: "Multi-Theme Design",
      description:
        "Experience three completely different themes with unique layouts, colors, and typography.",
    },
    {
      icon: "📱",
      title: "Responsive Design",
      description:
        "Fully responsive across all devices with adaptive layouts for mobile, tablet, and desktop.",
    },
    {
      icon: "⚡",
      title: "Fast Performance",
      description:
        "Optimized for speed with smooth animations and efficient rendering across all themes.",
    },
    {
      icon: "🔒",
      title: "Secure & Reliable",
      description:
        "Built with security best practices and reliable API integration for a safe user experience.",
    },
    {
      icon: "🎯",
      title: "User Experience",
      description:
        "Intuitive navigation and seamless theme switching with persistent preferences.",
    },
    {
      icon: "🚀",
      title: "Modern Technology",
      description:
        "Built with React, TypeScript, and styled-components for a modern development experience.",
    },
  ];

  return (
    <AboutContainer theme={theme} currentTheme={currentTheme}>
      <AboutSection theme={theme} currentTheme={currentTheme}>
        <Title theme={theme} currentTheme={currentTheme}>
          {currentTheme === "theme3"
            ? "🌟 About Our Amazing App! 🌟"
            : "About Our Application"}
        </Title>
        <Content theme={theme} currentTheme={currentTheme}>
          <p>
            {currentTheme === "theme3"
              ? "Welcome to our super awesome multi-theme switcher application! This is where magic happens and themes come to life! 🎉"
              : "Welcome to our multi-theme switcher application. This demonstration showcases the power of dynamic theming in modern web applications."}
          </p>
          <p>
            {currentTheme === "theme3"
              ? "We believe that every user should have the power to customize their experience. That's why we created three totally different themes that change not just colors, but the entire layout and feel of the application! ✨"
              : "Our application demonstrates how different themes can completely transform the user experience, from minimalist designs to colorful playful layouts."}
          </p>
        </Content>
      </AboutSection>

      <AboutSection theme={theme} currentTheme={currentTheme}>
        <Subtitle theme={theme} currentTheme={currentTheme}>
          {currentTheme === "theme3"
            ? "✨ What Makes Us Special ✨"
            : "Key Features"}
        </Subtitle>
        <FeatureGrid theme={theme} currentTheme={currentTheme}>
          {features.map((feature, index) => (
            <FeatureCard key={index} theme={theme} currentTheme={currentTheme}>
              <FeatureIcon theme={theme} currentTheme={currentTheme}>
                {feature.icon}
              </FeatureIcon>
              <FeatureTitle theme={theme} currentTheme={currentTheme}>
                {feature.title}
              </FeatureTitle>
              <FeatureDescription theme={theme} currentTheme={currentTheme}>
                {feature.description}
              </FeatureDescription>
            </FeatureCard>
          ))}
        </FeatureGrid>
      </AboutSection>

      <AboutSection theme={theme} currentTheme={currentTheme}>
        <Subtitle theme={theme} currentTheme={currentTheme}>
          {currentTheme === "theme3" ? "🎯 Our Mission 🎯" : "Our Mission"}
        </Subtitle>
        <Content theme={theme} currentTheme={currentTheme}>
          <p>
            {currentTheme === "theme3"
              ? "We're on a mission to make the web more fun and accessible! By providing multiple theme options, we ensure that every user can find their perfect visual experience. Whether you love clean minimalism, dark sophisticated layouts, or colorful playful designs - we've got you covered! 🌈"
              : "Our mission is to demonstrate the power of dynamic theming in modern web applications. We show how different visual approaches can enhance user experience and accessibility."}
          </p>
          <p>
            {currentTheme === "theme3"
              ? "This application is built with love using React, TypeScript, and styled-components. It's designed to be fast, secure, and compatible with all devices. Plus, it includes real API integration to show how themes work with dynamic content! 🚀"
              : "Built with modern web technologies including React, TypeScript, and styled-components, this application showcases best practices in theme management and responsive design."}
          </p>
        </Content>
      </AboutSection>
    </AboutContainer>
  );
};

export default About;
