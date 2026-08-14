import React from 'react';
import { Routes, Route } from 'react-router-dom';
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

function App() {
  return (
    <div className="App">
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