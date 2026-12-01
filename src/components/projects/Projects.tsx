import { HiArrowRight } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import { featuredProjects } from '../../data/projects';
import SectionTitle from '../sectionTitle/SectionTitle';
import ProjectCard from './ProjectCard';
import './Project.css';

export default function Projects() {
  return (
    <section className="project-section">
      <SectionTitle>My Projects</SectionTitle>
      {featuredProjects.map((project) => (
        <ProjectCard key={project.name} {...project} />
      ))}

      <div className="view-all-projects right-side">
        <Link
          to="/projects"
          className="view-all-btn"
          aria-label="More Projects"
        >
          <span>More Projects</span>
          <HiArrowRight className="arrow-icon" />
        </Link>
      </div>
    </section>
  );
}
