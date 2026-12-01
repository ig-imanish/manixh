import React from 'react';
import './BlogComponents.css';

interface BlogTextLineProps {
  icon: React.ReactNode;
  children: React.ReactNode;
}

export const BlogTextLine: React.FC<BlogTextLineProps> = ({
  icon,
  children,
}) => {
  return (
    <div className="blog-text-line">
      <span className="blog-text-line-icon">{icon}</span>
      <span className="blog-text-line-content">{children}</span>
    </div>
  );
};
