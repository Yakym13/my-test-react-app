import React from 'react';

type HeaderProps = {
  title?: string;
  subtitle?: string;
};

const Header: React.FC<HeaderProps> = ({
  title = 'My Test React App',
  subtitle = 'A simple header component',
}) => {
  return (
    <header style={headerStyle}>
      <div style={brandStyle}>
        <h1 style={titleStyle}>{title}</h1>
        <p style={subtitleStyle}>{subtitle}</p>
      </div>
      <nav style={navStyle}>
        <a href="#home" style={linkStyle}>
          Home
        </a>
        <a href="#about" style={linkStyle}>
          About
        </a>
        <a href="#contact" style={linkStyle}>
          Contact
        </a>
      </nav>
    </header>
  );
};

const headerStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '1rem 2rem',
  backgroundColor: '#282c34',
  color: '#ffffff',
};

const brandStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
};

const titleStyle: React.CSSProperties = {
  margin: 0,
  fontSize: '1.5rem',
};

const subtitleStyle: React.CSSProperties = {
  margin: 0,
  fontSize: '0.9rem',
  color: '#b0b7c3',
};

const navStyle: React.CSSProperties = {
  display: 'flex',
  gap: '1rem',
};

const linkStyle: React.CSSProperties = {
  color: '#61dafb',
  textDecoration: 'none',
  fontWeight: 500,
};

export default Header;
