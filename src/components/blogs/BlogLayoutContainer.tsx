import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { HiArrowLeft, HiArrowRight } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import Footer from '../footer/Footer';
import './BlogLayoutContainer.css';

interface BlogLayoutContainerProps {
  children: ReactNode;
}

export default function BlogLayoutContainer({
  children,
}: BlogLayoutContainerProps) {
  useEffect(() => {
    window.scrollTo(0, 0); // Scroll to top on route change
  }, []);

  return (
    <div className="blog-layout-wrapper">
      <div className="blog-layout-container standard-container">
        <article className="blog-article">{children}</article>
        <div className="view-all-projects" style={{ marginBottom: '24px' }}>
          <Link to="/blogs" className="view-all-btn" aria-label="Back to Blogs">
            <HiArrowLeft className="arrow-icon" />
            <span>Back to Blogs</span>
          </Link>
          <Link to="/" className="view-all-btn" aria-label="Back to Home">
            <span>Back to Home</span>
            <HiArrowRight className="arrow-icon" />
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}
