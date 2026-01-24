import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { Blog } from '../blogs/blog';
import './blogCard.scss';

interface BlogCardProps {
  blog: Blog;
}

const BlogCard: React.FC<BlogCardProps> = ({ blog }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/blog/${blog.id}`);
  };

  return (
    <article className="blog-item" onClick={handleClick}>
      <h3 className="blog-item-title">{blog.title}</h3>
      <p className="blog-item-excerpt">{blog.excerpt}</p>
      <div className="blog-item-meta">
        <span className="blog-item-date">
          {new Date(blog.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </span>
        <span className="blog-item-read-time">{blog.readTime}</span>
      </div>
      {blog.tags.length > 0 && (
        <div className="blog-item-tags">
          {blog.tags.map((tag, index) => (
            <span key={index} className="blog-item-tag">{tag}</span>
          ))}
        </div>
      )}
    </article>
  );
};

export default BlogCard;