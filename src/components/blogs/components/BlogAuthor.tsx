import React from 'react';
import './BlogComponents.css';

interface BlogAuthorProps {
  name?: string;
  avatar?: string;
  children: React.ReactNode;
}

export const BlogAuthor: React.FC<BlogAuthorProps> = ({
  name = 'Manish Kumar',
  avatar = 'https://avatars.githubusercontent.com/u/153966717?s=400&u=0014e7bd6e009b5daaab37c8adc58c0d154de48c&v=4',
  children,
}) => {
  return (
    <div className="blog-author">
      <img src={avatar} alt={name} className="blog-author-avatar" />
      <div className="blog-author-content">
        <div className="blog-author-name">{name}</div>
        <div className="blog-author-label">Author's Reply</div>
        <p className="blog-author-text">{children}</p>
      </div>
    </div>
  );
};
