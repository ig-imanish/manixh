import React from 'react';
import { RiArrowDownSLine } from 'react-icons/ri';
import './Experience.css';
interface ExperienceCardProps {
  logo?: React.ReactNode;
  logoUrl?: string;
  company: string;
  links?: { url: string; icon: React.ReactNode }[];
  status?: string;
  role: string;
  dates: string;
  location?: string;
  description?: string[];
  isExpanded?: boolean;
  onToggle?: () => void;
}

export default function ExperienceCard({
  logo,
  logoUrl,
  company,
  links,
  status,
  role,
  dates,
  location,
  description,
  isExpanded,
  onToggle,
}: ExperienceCardProps) {
  const dotClass =
    status === 'past'
      ? 'exp-timeline-dot past'
      : status === 'future'
        ? 'exp-timeline-dot future'
        : 'exp-timeline-dot present';
  const hasDetails = description && description.length > 0;
  return (
    <div className="exp-timeline-item">
      <div className={dotClass} />
      <div className="exp-card">
        <div className="exp-header">
          <div className="exp-header-left">
            <div className="exp-logo">
              {logoUrl ? (
                <img
                  src={logoUrl}
                  alt={company + ' logo'}
                  className="exp-logo-img"
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                logo
              )}
            </div>
            <div className="exp-company-info">
              <div className="exp-company-row">
                <span className="exp-company-name">{company}</span>
                <div className="exp-company-icons">
                  {links &&
                    links.map((link, idx) => (
                      <a
                        key={idx}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="exp-company-link"
                      >
                        {link.icon}
                      </a>
                    ))}
                  {status && (
                    <span className={`exp-status-badge ${status}`}>
                      <span className={`exp-status-dot ${status}`}>●</span>{' '}
                      {status === 'past'
                        ? 'Done'
                        : status === 'future'
                          ? 'Upcoming'
                          : 'Active'}
                    </span>
                  )}
                </div>
              </div>
              <div className="exp-role-text">{role}</div>
            </div>
          </div>
          <div className="exp-header-right">
            <div className="exp-meta">
              <span>{dates}</span>
              {location && <span>{location}</span>}
            </div>
            {hasDetails && (
              <button
                className="exp-expand-btn"
                onClick={onToggle}
                aria-label="Toggle details"
              >
                <RiArrowDownSLine
                  className={`exp-expand-icon ${isExpanded ? 'open' : ''}`}
                />
              </button>
            )}
          </div>
        </div>
        {hasDetails && (
          <div className={`exp-details ${isExpanded ? 'expanded' : ''}`}>
            <ul className="exp-bullets">
              {description?.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
