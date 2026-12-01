import { useEffect, useRef, useState } from 'react';
import { useTrackEvent } from 'betterumami-react';
import { HiArrowLeft, HiDownload } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import Footer from '../../components/footer/Footer';
import SectionTitle from '../../components/sectionTitle/SectionTitle';
import './ResumeLayout.css';

const RESUME_URL = '/resume/resume.pdf';
const MOBILE_QUERY = '(max-width: 700px)';
const VIEWER_TOOLBAR_HEIGHT = 44;
const LETTER_RATIO = 612 / 792;

type PdfMetrics = {
  pageCount: number;
  aspectRatio: number;
};

function parsePdfMetrics(buffer: ArrayBuffer): PdfMetrics {
  const text = new TextDecoder('latin1').decode(buffer);
  const pageMatches = text.match(/\/Type\s*\/Page[^s]/g);
  const mediaBox = text.match(
    /\/MediaBox\s*\[\s*0\s+0\s+([\d.]+)\s+([\d.]+)\s*\]/,
  );
  return {
    pageCount: pageMatches ? Math.max(1, pageMatches.length) : 1,
    aspectRatio: mediaBox
      ? Number(mediaBox[1]) / Number(mediaBox[2])
      : LETTER_RATIO,
  };
}

function ResumeViewer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let metrics: PdfMetrics = { pageCount: 1, aspectRatio: LETTER_RATIO };

    const applyHeight = () => {
      if (cancelled) return;
      setHeight(
        (container.clientWidth / metrics.aspectRatio) * metrics.pageCount +
          VIEWER_TOOLBAR_HEIGHT,
      );
    };

    const observer = new ResizeObserver(applyHeight);
    observer.observe(container);
    applyHeight();

    fetch(RESUME_URL)
      .then((res) => res.arrayBuffer())
      .then((buffer) => {
        if (cancelled) return;
        metrics = parsePdfMetrics(buffer);
        applyHeight();
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  return (
    <div className="resume-viewer" ref={containerRef}>
      <iframe
        src={RESUME_URL}
        title="Resume PDF"
        className="resume-iframe"
        style={height !== null ? { height } : undefined}
      />
    </div>
  );
}

export default function ResumeLayout() {
  const track = useTrackEvent();
  const [isMobile, setIsMobile] = useState(
    () =>
      typeof window !== 'undefined' && window.matchMedia(MOBILE_QUERY).matches,
  );

  useEffect(() => {
    window.scrollTo(0, 0);
    track('resume-view');
  }, [track]);

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const handle = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener('change', handle);
    return () => mq.removeEventListener('change', handle);
  }, []);

  return (
    <div className="resume-layout">
      <div className="resume-container standard-container">
        <SectionTitle>/resume</SectionTitle>
        <p className="resume-description">
          My resume — view it inline below or download a copy.
        </p>

        <div className="resume-actions">
          <a
            href={RESUME_URL}
            download
            className="resume-download-btn"
            aria-label="Download resume PDF"
            onClick={() => track('resume-download', { source: 'desktop' })}
          >
            <HiDownload className="resume-download-icon" />
            <span>Download PDF</span>
          </a>
        </div>

        {isMobile ? (
          <div className="resume-mobile-fallback">
            <p className="resume-mobile-note">
              Inline PDF preview isn't reliable on smaller screens, so I&apos;ve
              swapped it for a direct link. Open or download the PDF below.
            </p>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="resume-mobile-btn"
              onClick={() => track('resume-download', { source: 'mobile' })}
            >
              View / Download PDF
            </a>
          </div>
        ) : (
          <ResumeViewer />
        )}

        <div className="resume-nav">
          <Link to="/" className="resume-nav-btn" aria-label="back to home">
            <HiArrowLeft className="arrow-icon" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}
