import React from 'react';
import './BlogComponents.css';

interface HighlightProps {
  children: React.ReactNode;
}

export const WhiteBoldHighlight: React.FC<HighlightProps> = ({ children }) => {
  return (
    <span className="blog-highlight blog-highlight-white">{children}</span>
  );
};

interface CustomColorHighlightProps {
  children: React.ReactNode;
  color: string;
}

export const CustomColorHighlight: React.FC<CustomColorHighlightProps> = ({
  children,
  color,
}) => {
  return (
    <span className="blog-highlight blog-highlight-custom" style={{ color }}>
      {children}
    </span>
  );
};

export const NormalHighlight: React.FC<HighlightProps> = ({ children }) => {
  return (
    <span className="blog-highlight blog-highlight-normal">{children}</span>
  );
};
