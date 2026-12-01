import React from 'react';
import './BlogComponents.css';

interface ListProps {
  items: React.ReactNode[];
}

export const BlogOrderedList: React.FC<ListProps> = ({ items }) => {
  return (
    <ol className="blog-list blog-list-ordered">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ol>
  );
};

export const BlogUnorderedList: React.FC<ListProps> = ({ items }) => {
  return (
    <ul className="blog-list blog-list-unordered">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
};
