import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { getBlogBySlug } from '../blogs/blogLoader';
import type { Blog } from '../blogs/blog';
import SEO from './SEO';
import StructuredData from './StructuredData';
import './blogPost.scss';

const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBlog = async () => {
      if (!slug) {
        setLoading(false);
        return;
      }

      const blogData = await getBlogBySlug(slug);
      setBlog(blogData);
      setLoading(false);
    };

    loadBlog();
  }, [slug]);

  if (loading) {
    return (
      <div className="blog-post-wrapper">
        <div className="blog-post-container">
          <div className="blog-post-loading">Loading...</div>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="blog-post-wrapper">
        <SEO
          title="Blog Post Not Found |  Anish Tak"
          description="The requested blog post could not be found."
        />
        <div className="blog-post-container">
          <div className="blog-post-not-found">
            <h1>Blog Post Not Found</h1>
            <button onClick={() => navigate('/blog')} className="back-button">
              ← Back to Blog
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentUrl = `${window.location.origin}/blog/${blog.id}`;
  const siteTitle = 'Anish Tak';

  return (
    <div className="blog-post-wrapper">
      <SEO
        title={`${blog.title} | ${siteTitle}`}
        description={blog.excerpt}
        keywords={blog.tags.join(', ')}
        author={siteTitle}
        ogType="article"
        canonicalUrl={currentUrl}
        article={{
          publishedTime: new Date(blog.date).toISOString(),
          author: siteTitle,
          tags: blog.tags,
        }}
      />

      <StructuredData
        type="BlogPosting"
        title={blog.title}
        description={blog.excerpt}
        author={siteTitle}
        datePublished={new Date(blog.date).toISOString()}
        url={currentUrl}
        keywords={blog.tags}
      />

      <div className="blog-post-container">
        <button onClick={() => navigate('/blog')} className="back-button">
          ← Back to Blog
        </button>

        <article className="blog-post-article">
          <header className="blog-post-header">
            <h1 className="blog-post-title">{blog.title}</h1>
            <div className="blog-post-meta">
              <span className="blog-post-date">
                {new Date(blog.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </span>
              <span className="blog-post-read-time">{blog.readTime}</span>
            </div>
            {/*{blog.tags.length > 0 && (
              <div className="blog-post-tags">
                {blog.tags.map((tag, index) => (
                  <span key={index} className="blog-post-tag">{tag}</span>
                ))}
              </div>
            )}*/}
          </header>

          <div className="blog-post-content">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {blog.content || ''}
            </ReactMarkdown>
          </div>
        </article>
      </div>
    </div>
  );
};

export default BlogPost;