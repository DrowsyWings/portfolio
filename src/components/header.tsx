import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import ThemeToggle from './themeToggle';
import './header.scss';

const Header: React.FC = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <>
    <header className="header">
      <nav className="navigation">
        {isHome ? (
          <>
            <a href="#projects" className="nav-link">Projects</a>
            <a href="blog" className="nav-link">Blog</a>
            <a href="#contact" className="nav-link">Contact</a>
          </>
        ) : (
          <>
            <Link to="/#projects" className="nav-link">Projects</Link>
            <Link to="/blog" className="nav-link">Blog</Link>
            <Link to="/#contact" className="nav-link">Contact</Link>
          </>
        )}
        <ThemeToggle />
      </nav>
    </header>
    </>
  );
};

export default Header;