import { useEffect } from 'react';
import { HiArrowLeft, HiArrowRight, HiExternalLink } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import Footer from '../../components/footer/Footer';
import SectionTitle from '../../components/sectionTitle/SectionTitle';
import { usesData } from '../../data/uses';
import './UsesLayout.css';

export default function UsesLayout() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="uses-layout">
      <div className="uses-container standard-container">
        <SectionTitle>/uses</SectionTitle>
        <p className="uses-description">
          Tools, software, and gear I use on a daily basis.
        </p>

        {usesData.map((category) => (
          <div key={category.category} className="uses-category">
            <h3 className="uses-category-title">{category.category}</h3>
            <div className="uses-list">
              {category.items.map((item) => (
                <div key={item.label} className="uses-item">
                  <span className="uses-item-label">{item.label}</span>
                  <span className="uses-item-sep">—</span>
                  <span className="uses-item-name">
                    {item.link ? (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {item.name}
                      </a>
                    ) : (
                      item.name
                    )}
                  </span>
                  {item.link && (
                    <HiExternalLink className="uses-item-link-icon" />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}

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
