import React, { useEffect, useState } from 'react';
import { getAllBlogs } from '../blogs/blogLoader';
import type { Blog as BlogType } from '../blogs/blog';
import BlogCard from './blogCard';
import Reveal from './Reveal';
import SEO from './SEO';
import StructuredData from './StructuredData';
import './blog.scss';

const Blog: React.FC = () => {
  const [blogs, setBlogs] = useState<BlogType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBlogs = async () => {
      const blogData = await getAllBlogs();
      setBlogs(blogData);
      setLoading(false);
    };

    loadBlogs();
  }, []);

  const siteTitle = 'Anish Tak';
  const siteUrl = window.location.origin;

  if (loading) {
    return (
      <section className="blog-section" id="blog">
        <SEO
          title={`${siteTitle}`}
          description="Read my latest thoughts, tutorials, and experiences on web development, programming, and technology."
        />
        <div className="blog-container">
          <div className="blog-header">
            <h2 className="blog-title">Blog</h2>
            <div className="title-underline"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="blog-section" id="blog">
      <SEO
        title={`${siteTitle}`}
        description="Read my latest thoughts, tutorials, and experiences on web development, programming, and technology."
        keywords="web development, programming, tutorials, tech blog"
        canonicalUrl={`${siteUrl}/blog`}
      />

      <StructuredData
        type="Website"
        name={`${siteTitle} - Blog`}
        description="A collection of articles about web development, programming, and technology."
        url={`${siteUrl}/blog`}
      />

      <div className="blog-container">
        <Reveal className="blog-header">
          <h2 className="blog-title">Blog</h2>
          <div className="title-underline"></div>
          <p className="blog-subtitle">Thoughts, tutorials, and experiences from my journey</p>
        </Reveal>

        <div className="blog-list">
          {blogs.length > 0 ? (
            blogs.map((blog, index) => (
              <Reveal key={blog.id} delay={Math.min(index, 3) * 80}>
                <BlogCard blog={blog} />
              </Reveal>
            ))
          ) : (
            <p className="no-blogs">No blog posts yet. Check back soon!</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Blog;