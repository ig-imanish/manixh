import type { IconType } from 'react-icons';
import { useTrackEvent } from 'betterumami-react';
import { FaGithub, FaInfoCircle } from 'react-icons/fa';
import { HiExternalLink } from 'react-icons/hi';
import { LuConstruction } from 'react-icons/lu';
import { RiGitRepositoryPrivateLine } from 'react-icons/ri';
import './Project.css';

interface ProjectCardProps {
  banner: string;
  name: string;
  desc: string;
  tech: string[];
  github: string;
  live?: string;
  demoWarning?: boolean;
  isUnderDevelopment?: boolean;
  isPrivate?: boolean;
  sponsor?: {
    icon: IconType;
  };
  stats?: string;
}

export default function ProjectCard({
  banner,
  name,
  desc,
  tech,
  github,
  live,
  demoWarning,
  isUnderDevelopment,
  isPrivate,
  sponsor,
  stats,
}: ProjectCardProps) {
  const track = useTrackEvent();

  return (
    <div className="project-card">
      <div className="banner">
        <img src={banner} alt={name} loading="lazy" decoding="async" />
        {stats && (
          <div className="stats-badge">
            <span className="stats-text">{stats}</span>
          </div>
        )}
        {sponsor && (
          <div className="sponsor-badge">
            <span className="sponsor-text">Sponsored By</span>
            {sponsor.icon && <sponsor.icon className="sponsor-icon" />}
          </div>
        )}
      </div>
      <div className="project-details">
        <div className="project-header-row">
          <div className="project-name">
            {name}
            {demoWarning && (
              <div className="demo-warning-container yellow">
                <FaInfoCircle className="demo-warning-icon" />
                <div className="demo-warning-tooltip">
                  <p>Live demo might not work properly</p>
                  <p>Check GitHub for code and setup instructions</p>
                </div>
              </div>
            )}
            {isUnderDevelopment && (
              <div className="demo-warning-container green">
                <LuConstruction className="demo-warning-icon" />
                <div className="demo-warning-tooltip">
                  <p>Functionality might not work properly</p>
                  <p>
                    Currently Building This Project, So its Under Development
                  </p>
                </div>
              </div>
            )}
            {isPrivate && (
              <div className="demo-warning-container green">
                <RiGitRepositoryPrivateLine className="demo-warning-icon" />
                <div className="demo-warning-tooltip">
                  <p>This is a private Project</p>
                  <p>Github Repo/ Code is not available for this project</p>
                </div>
              </div>
            )}
          </div>
          <div className="project-link-icons">
            {live && (
              <a
                className="project-pill"
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  track('project-live-click', { project: name })
                }
              >
                <HiExternalLink />
                Live
              </a>
            )}
            <a
              className="project-pill"
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                track('project-github-click', { project: name })
              }
            >
              <FaGithub />
              GitHub
            </a>
          </div>
        </div>
        <div className="project-desc">{desc}</div>
        <span className="project-tech-label">Technologies Used:</span>
        <div className="project-tech">
          {tech.map((t, idx) => (
            <span key={idx}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
