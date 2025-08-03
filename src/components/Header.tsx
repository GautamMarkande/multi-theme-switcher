import React from "react";
import styled from "styled-components";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { Theme, ThemeType } from "../types/theme";

const HeaderContainer = styled.header<{ theme: any }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background-color: ${({ theme }) => theme.colors.surface};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};
  z-index: 1000;
  box-shadow: ${({ theme }) => theme.layout.boxShadow};
  transition: all 0.3s ease-in-out;
`;

const HeaderContent = styled.div<{ theme: any }>`
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled.div<{ theme: Theme; currentTheme: ThemeType }>`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.5rem;
  font-weight: bold;
  color: ${({ theme, currentTheme }) =>
    currentTheme !== "theme2" ? theme.colors.primary : theme.colors.accent};
  cursor: pointer;
  transition: color 0.3s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
  }
  @media (max-width: 768px) {
    #brand-name {
      display: none;
    }
`;

const Navigation = styled.nav<{ theme: any }>`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.lg};
`;

const NavLink = styled(Link)<{ theme: any; $isActive: boolean; name?: string }>`
  outline: none;
  color: ${({ theme, $isActive }) =>
    $isActive ? theme.colors.accent : theme.colors.text};
  text-decoration: none;
  font-family: ${({ theme }) => theme.fonts.primary};
  font-weight: ${({ $isActive }) => ($isActive ? "bold" : "normal")};
  padding: ${({ theme }) => theme.spacing.sm};
  border-radius: ${({ theme }) => theme.layout.borderRadius};
  transition: all 0.3s ease;
  position: relative;

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
  }

  &::after {
    content: "";
    position: absolute;
    bottom: -2px;
    left: 50%;
    transform: translateX(-50%);
    width: ${({ $isActive }) => ($isActive ? "100%" : "0")};
    height: 2px;
    background-color: ${({ theme }) => theme.colors.accent};
    transition: width 0.3s ease;
  }

  &:hover::after {
    width: 100%;
  }
  @media (max-width: 768px) {
    display: ${({ name }) => (name !== "contact" ? "none" : "block")};
  }
`;

const ThemeSelector = styled.div<{ theme: any }>`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const Select = styled.select<{ theme: any }>`
  background-color: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.layout.borderRadius};
  padding: ${({ theme }) => theme.spacing.sm};
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
  width: fit-content;
  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.accent};
    box-shadow: 0 0 0 2px ${({ theme }) => theme.colors.accent}20;
  }

  option {
    background-color: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.text};
  }
`;

const Header: React.FC = () => {
  const { currentTheme, setTheme, theme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const handleThemeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const newTheme = event.target.value as ThemeType;
    setTheme(newTheme);
  };

  return (
    <HeaderContainer theme={theme}>
      <HeaderContent theme={theme}>
        <Logo
          theme={theme}
          currentTheme={currentTheme}
          onClick={() => navigate("/")}
        >
         <span id='logo'>🎨</span><span id="brand-name">MultiTheme</span>
        </Logo>

        <Navigation theme={theme}>
          <NavLink
            to="/"
            theme={theme}
            $isActive={location.pathname === "/"}
            name={"home"}
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            theme={theme}
            $isActive={location.pathname === "/about"}
            name={"about"}
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            theme={theme}
            $isActive={location.pathname === "/contact"}
            name={"contact"}
          >
            Contact
          </NavLink>
          <ThemeSelector theme={theme}>
            <Select
              value={currentTheme}
              onChange={handleThemeChange}
              theme={theme}
            >
              <option value="theme1">Theme 1</option>
              <option value="theme2">Theme 2</option>
              <option value="theme3">Theme 3</option>
            </Select>
          </ThemeSelector>
        </Navigation>
      </HeaderContent>
    </HeaderContainer>
  );
};

export default Header;
