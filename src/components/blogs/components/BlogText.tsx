import React from 'react';
import './BlogComponents.css';

interface BlogTitleProps {
  children: React.ReactNode;
}

export const BlogTitle: React.FC<BlogTitleProps> = ({ children }) => {
  return <h1 className="blog-title">{children}</h1>;
};

interface BlogHeaderProps {
  children: React.ReactNode;
}

export const BlogHeader: React.FC<BlogHeaderProps> = ({ children }) => {
  return <h2 className="blog-header">{children}</h2>;
};

interface BlogDescProps {
  children: React.ReactNode;
}

export const BlogDesc: React.FC<BlogDescProps> = ({ children }) => {
  return <p className="blog-desc">{children}</p>;
};

interface BlogParagraphProps {
  children: React.ReactNode;
}

export const BlogParagraph: React.FC<BlogParagraphProps> = ({ children }) => {
  return <p className="blog-paragraph">{children}</p>;
};
