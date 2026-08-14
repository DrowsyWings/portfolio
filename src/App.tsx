import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import './App.scss';
import Header from './components/header';
import Terminal from './components/terminal';
import Projects from './components/projects';
import Blog from './components/blog';
import BlogPost from './components/blogPost';
import Contact from './components/contact';
import SEO from './components/SEO';
import StructuredData from './components/StructuredData';

const HomePage: React.FC = () => {
  const siteTitle = 'Anish Tak';
  const siteUrl = window.location.origin;

  return (
    <>
      <SEO
        title={`${siteTitle} - Software Engineer`}
        description="Portfolio of Anish Tak, software engineer. Explore my projects, blog posts, and get in touch."
        keywords="web developer, software engineer, portfolio, projects, Anish Tak"
        canonicalUrl={siteUrl}
      />

      <StructuredData
        type="Person"
        name={siteTitle}
        url={siteUrl}
        jobTitle="Software Engineer"
        description="Software engineer and open-source contributor"
        sameAs={[
          'https://github.com/DrowsyWings',
          'https://www.linkedin.com/in/anish-tak/',
          'https://x.com/DrowsyWings',
        ]}
      />

      <Terminal />
      <Projects />
      <Blog />
      <Contact />
    </>
  );
};

const ScrollToHash: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    // Wait for the target route's content to mount before scrolling.
    const raf = requestAnimationFrame(() => {
      const el = document.getElementById(hash.slice(1));
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname, hash]);

  return null;
};

function App() {
  return (
    <div className="App">
      <ScrollToHash />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
      </Routes>
    </div>
  );
}

export default App;