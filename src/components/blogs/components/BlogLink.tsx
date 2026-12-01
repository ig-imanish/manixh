import React from 'react';
import { FiExternalLink } from 'react-icons/fi';
import './BlogComponents.css';

interface BlogLinkProps {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}

export const BlogLink: React.FC<BlogLinkProps> = ({
  href,
  children,
  external = false,
}) => {
  return (
    <a
      href={href}
      className="blog-link"
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
    >
      {children}
      {external && <FiExternalLink className="blog-link-icon" />}
    </a>
  );
};

interface BlogButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  icon?: React.ReactNode;
}

export const BlogButton: React.FC<BlogButtonProps> = ({
  href,
  onClick,
  children,
  icon,
}) => {
  if (href) {
    return (
      <a
        href={href}
        className="blog-button"
        target="_blank"
        rel="noopener noreferrer"
      >
        {icon && <span className="blog-button-icon">{icon}</span>}
        {children}
      </a>
    );
  }

  return (
    <button className="blog-button" onClick={onClick}>
      {icon && <span className="blog-button-icon">{icon}</span>}
      {children}
    </button>
  );
};

interface BlogButtonsContainerProps {
  children: React.ReactNode;
  direction?: 'row' | 'col';
}

export const BlogButtonsContainer: React.FC<BlogButtonsContainerProps> = ({
  children,
  direction = 'row',
}) => {
  return (
    <div className={`blog-buttons-container blog-buttons-${direction}`}>
      {children}
    </div>
  );
};
