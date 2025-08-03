import React from "react";
import styled from "styled-components";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { ThemeType } from "../types/theme";

const LayoutContainer = styled.div<{ theme: any; currentTheme: ThemeType }>`
  min-height: 100vh;
  padding-top: 80px;
  transition: all 0.3s ease-in-out;

  ${({ currentTheme, theme }) =>
    currentTheme === "theme2"
      ? `
      
         @media (max-width: 768px) {
          grid-template-columns: 1fr;
        }
      `
      : `
        max-width: ${theme.layout.maxWidth};
        margin: 0 auto;
        padding: ${theme.spacing.xl} ${theme.spacing.lg};
      `}
`;

const Sidebar = styled.aside<{ theme: any }>`
  background-color: ${({ theme }) => theme.colors.surface};
  border-right: 1px solid ${({ theme }) => theme.colors.border};
  padding: ${({ theme }) => theme.spacing.lg};
  position: fixed;
  top: 80px;
  left: 0;
  width: 250px;
  height: calc(100vh - 80px);
  overflow-y: auto;
  transition: all 0.3s ease-in-out;

  @media (max-width: 768px) {
    position: static;
    width: 100%;
    height: auto;
    border-right: none;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  }
`;

const MainContent = styled.main<{ theme: any; currentTheme: ThemeType }>`
  ${({ currentTheme, theme }) =>
    currentTheme === "theme2"
      ? `
        margin-left: 250px;
        display: flex;
        justify-content: center;
        align-items: center;
        padding: ${theme.spacing.sm};
      `
      : `
        padding: ${theme.spacing.lg} 0;
      `}
  transition: all 0.3s ease-in-out;
  margin-top: 30px;
  @media (max-width: 768px) {
    margin-top: 80px;
    margin-left: 0;
  }
`;

const Navigation = styled.nav<{ theme: any }>`
  margin-bottom: ${({ theme }) => theme.spacing.xl};
`;

const NavList = styled.ul<{ theme: any }>`
  list-style: none;
  padding: 0;
`;

const NavItem = styled.li<{ theme: any }>`
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

const NavLink = styled(Link)<{ theme: any; $isActive: boolean }>`
  display: block;
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
  color: ${({ theme, $isActive }) =>
    $isActive ? theme.colors.accent : theme.colors.textSecondary};
  text-decoration: none;
  border-radius: ${({ theme }) => theme.layout.borderRadius};
  transition: all 0.3s ease;
  font-family: ${({ theme }) => theme.fonts.primary};

  &:hover {
    background-color: ${({ theme }) => theme.colors.accent}20;
    color: ${({ theme }) => theme.colors.accent};
  }
`;

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { currentTheme, theme } = useTheme();
  const location = useLocation();

  return (
    <LayoutContainer theme={theme} currentTheme={currentTheme}>
      {currentTheme === "theme2" && (
        <Sidebar theme={theme}>
          <Navigation theme={theme}>
            <h3>Navigation</h3>
            <NavList theme={theme}>
              <NavItem theme={theme}>
                <NavLink
                  to="/"
                  theme={theme}
                  $isActive={location.pathname === "/"}
                >
                  🏠 Home
                </NavLink>
              </NavItem>
              <NavItem theme={theme}>
                <NavLink
                  to="/about"
                  theme={theme}
                  $isActive={location.pathname === "/about"}
                >
                  ℹ️ About
                </NavLink>
              </NavItem>
              <NavItem theme={theme}>
                <NavLink
                  to="/contact"
                  theme={theme}
                  $isActive={location.pathname === "/contact"}
                >
                  📞 Contact
                </NavLink>
              </NavItem>
            </NavList>
          </Navigation>

          <div>
            <h3>Theme Info</h3>
            <p>Current: {theme.name}</p>
            <p>
              This theme features a dark sidebar layout with serif fonts for a
              more traditional reading experience.
            </p>
          </div>
        </Sidebar>
      )}

      <MainContent theme={theme} currentTheme={currentTheme}>
        {children}
      </MainContent>
    </LayoutContainer>
  );
};

export default Layout;
