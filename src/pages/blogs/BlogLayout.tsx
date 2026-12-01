import { useEffect } from 'react';
import { HiArrowLeft, HiArrowRight } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import Footer from '../../components/footer/Footer';
import SectionTitle from '../../components/sectionTitle/SectionTitle';
import './BlogsLayout.css';
import '../../components/blogs/BlogLayoutContainer.css';

export default function BlogsLayout() {
  useEffect(() => {
    window.scrollTo(0, 0); // Scroll to top on route change
  }, []);

  return (
    <div className="blogs-layout">
      <div className="blogs-container standard-container">
        <SectionTitle>My Blog</SectionTitle>
        <p className="blogs-description">
          Sharing my knowledge and experiences to help others grow.
        </p>

        <div className="blog-posts-grid">
          <Link to="/blogs/how-to-plan-a-project" className="blog-post-card">
            <div className="blog-post-image">
              <img
                src="/blog/images/howToPlanAProject.jpg"
                alt="How to Plan a Project"
              />
            </div>
            <div className="blog-post-content">
              <div className="blog-post-meta">
                <span>Oct 23, 2025</span>
                <span>12 min read</span>
              </div>
              <h3 className="blog-post-title">How to Plan a Project: A-to-Z</h3>
              <p className="blog-post-excerpt">
                Stop jumping straight into coding! Learn the professional way to
                plan your projects from idea to deployment. A complete guide for
                developers who want to build better.
              </p>
              <div className="blog-post-tags">
                <span className="blog-tag">Planning</span>
                <span className="blog-tag">Best Practices</span>
                <span className="blog-tag">Architecture</span>
              </div>
            </div>
          </Link>

          {/* X Article 1 */}
          <a
            href="https://x.com/Manixh02/status/2010700888424267966?s=20"
            className="blog-post-card"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="blog-post-image">
              <img
                src="https://pbs.twimg.com/media/G-dwV-1bIAAQzRN?format=jpg&name=large"
                alt="X Article 1"
              />
            </div>
            <div className="blog-post-content">
              <div className="blog-post-meta">
                <span>Jan 18, 2026</span>
                <span>2 min read</span>
              </div>
              <h3 className="blog-post-title">
                Don’t make these portfolio mistakes
              </h3>
              <p className="blog-post-excerpt">
                Your portfolio isn’t just a website. It’s your living resume.
                That’s why it should be well built and regularly maintained.
                Yes, maintained - we’ll talk about that later.
              </p>
              <div className="blog-post-tags">
                <span className="blog-tag">Portfolio</span>
                <span className="blog-tag">Tips</span>
                <span className="blog-tag">Mistakes</span>
                <span className="blog-tag">X Article</span>
              </div>
            </div>
          </a>

          {/* X Article 2 */}
          <a
            href="https://x.com/Manixh02/status/2012486247080743018?s=20"
            className="blog-post-card"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="blog-post-image">
              <img
                src="https://pbs.twimg.com/media/G-xvk8oboAAlJJE?format=jpg&name=large"
                alt="X Article 2"
              />
            </div>
            <div className="blog-post-content">
              <div className="blog-post-meta">
                <span>Jan 20, 2026</span>
                <span>3 min read</span>
              </div>
              <h3 className="blog-post-title">
                Why You Should Start Contributing to Open Source
              </h3>
              <p className="blog-post-excerpt">
                Most developers think open source is only for experts or people
                with too much free time. That’s wrong. Open source is for
                everyone. Here’s why you should..
              </p>
              <div className="blog-post-tags">
                <span className="blog-tag">Open Source</span>
                <span className="blog-tag">Contributions</span>
                <span className="blog-tag">X Article</span>
              </div>
            </div>
          </a>
        </div>

        <div className="view-all-projects">
          <Link to="/" className="view-all-btn" aria-label="back to home">
            <HiArrowLeft className="arrow-icon" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/projects"
            className="view-all-btn"
            aria-label="View Projects"
          >
            <span>View Projects</span>
            <HiArrowRight className="arrow-icon" />
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}
