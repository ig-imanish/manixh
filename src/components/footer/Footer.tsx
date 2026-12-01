import { useEffect, useState } from 'react';
import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

function getIndiaTime(): string {
  const now = new Date();
  const india = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(now);
  return `${india} IST`;
}

export default function Footer() {
  const [indiaTime, setIndiaTime] = useState<string>(() => getIndiaTime());

  useEffect(() => {
    const interval = setInterval(() => setIndiaTime(getIndiaTime()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-quote">
          "Nothing Is Perfect – But You Can Make It Better."
        </div>
        <div className="footer-info">
          <div className="footer-made">Designed & Made with ❤️</div>
          <div className="footer-bottom">
            <span className="footer-copyright">
              {CURRENT_YEAR}. All rights reserved
            </span>
            <span className="footer-visitors">{indiaTime}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
