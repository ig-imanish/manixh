import React from 'react';
import {
  FaLightbulb,
  FaExclamationTriangle,
  FaTimesCircle,
} from 'react-icons/fa';
import './BlogComponents.css';

interface AlertProps {
  children: React.ReactNode;
  title?: string;
}

export const BlogTip: React.FC<AlertProps> = ({ children, title = 'Tip' }) => {
  return (
    <div className="blog-alert blog-tip">
      <FaLightbulb className="blog-alert-icon" />
      <div className="blog-alert-content">
        <div className="blog-alert-title">{title}</div>
        <div>{children}</div>
      </div>
    </div>
  );
};

export const BlogWarn: React.FC<AlertProps> = ({
  children,
  title = 'Warning',
}) => {
  return (
    <div className="blog-alert blog-warn">
      <FaExclamationTriangle className="blog-alert-icon" />
      <div className="blog-alert-content">
        <div className="blog-alert-title">{title}</div>
        <div>{children}</div>
      </div>
    </div>
  );
};

export const BlogDontDo: React.FC<AlertProps> = ({
  children,
  title = "Don't Do This",
}) => {
  return (
    <div className="blog-alert blog-dont">
      <FaTimesCircle className="blog-alert-icon" />
      <div className="blog-alert-content">
        <div className="blog-alert-title">{title}</div>
        <div>{children}</div>
      </div>
    </div>
  );
};
