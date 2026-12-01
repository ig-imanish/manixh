import { useTrackEvent } from 'betterumami-react';
import { socialLinks } from '../../data/socialLinks';
import './ContactMe.css';

export default function ContactMe() {
  const track = useTrackEvent();

  return (
    <section className="contact-me-section">
      <div className="contact-me-card">
        <h3 className="contact-me-title">Let's Connect</h3>
        <p className="contact-me-description">
          Feel free to reach out through any of these platforms
        </p>
        <div className="contact-links">
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link-btn"
              onClick={() =>
                track('social-click', {
                  platform: link.name.toLowerCase(),
                  source: 'contact-me',
                })
              }
            >
              <span className="contact-link-icon">{link.icon}</span>
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
