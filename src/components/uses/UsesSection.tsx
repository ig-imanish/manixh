import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi';
import SectionTitle from '../sectionTitle/SectionTitle';
import './UsesSection.css';

export default function UsesSection() {
  return (
    <section className="project-section">
      <SectionTitle>/uses</SectionTitle>

      <div className="uses-section-content">
        <span>
          Curious about my setup? Check out the tools, gear, and software I use
          daily.
        </span>
        <Link to="/uses" className="uses-section-link">
          <span>See my setup</span>
          <HiArrowRight className="arrow-icon" />
        </Link>
      </div>
    </section>
  );
}
