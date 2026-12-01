import { HiArrowLeft, HiArrowRight } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import { allProjects } from '../../data/projects';
import SectionTitle from '../sectionTitle/SectionTitle';
import ProjectCard from './ProjectCard';
import './Project.css';

export default function AllProjects() {
  return (
    <section className="project-section">
      <SectionTitle>My Projects</SectionTitle>
      {allProjects.map((project) => (
        <ProjectCard key={project.name} {...project} />
      ))}

      <div className="view-all-projects">
        <Link to="/" className="view-all-btn" aria-label="back to home">
          <HiArrowLeft className="arrow-icon" />
          <span>Back to Home</span>
        </Link>
        <Link to="/blogs" className="view-all-btn" aria-label="View Blogs">
          <span>View Blogs</span>
          <HiArrowRight className="arrow-icon" />
        </Link>
      </div>
    </section>
  );
}
