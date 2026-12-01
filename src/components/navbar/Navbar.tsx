import { NavLink } from 'react-router-dom';
import { useTrackEvent } from 'betterumami-react';
import Tooltip from '../tooltip/Tooltip';

import './Navbar.css';

export default function Navbar() {
  const track = useTrackEvent();

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <nav className="navbar-links">
          {[
            { to: '/', label: 'Home', end: true },
            { to: '/projects', label: 'Projects' },
            { to: '/resume', label: 'Resume' },
            { to: '/analytics', label: 'Analytics' },
            { to: '/support', label: 'Support' },
          ].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() =>
                track('nav-link-click', {
                  destination: item.to,
                  label: item.label,
                })
              }
              className={({ isActive }) =>
                isActive ? 'navbar-link navbar-link-active' : 'navbar-link'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Tooltip text="Give A Star Please" position="bottom">
          <a
            href="https://github.com/ig-imanish/manixh02-v3"
            target="_blank"
            rel="noopener noreferrer"
            className="navbar-star"
            aria-label="Star this portfolio on GitHub"
            onClick={() =>
              track('github-star-click', { source: 'navbar' })
            }
          >
            <img src="/images/star.png" alt="" className="navbar-star-icon" />
            <span>Open-source</span>
          </a>
        </Tooltip>
      </div>
    </header>
  );
}
