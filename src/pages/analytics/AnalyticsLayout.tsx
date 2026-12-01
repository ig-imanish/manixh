import { useEffect, useRef } from 'react';
import { HiArrowLeft, HiRefresh } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import AnalyticsDashboard from '../../components/analytics/AnalyticsDashboard';
import Footer from '../../components/footer/Footer';
import SectionTitle from '../../components/sectionTitle/SectionTitle';
import './AnalyticsLayout.css';

export default function AnalyticsLayout() {
  const refetchRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="analytics-layout">
      <div className="analytics-container standard-container">
        <SectionTitle>/analytics</SectionTitle>
        <div className="analytics-description">
          Real traffic data straight from Vercel Web Analytics.
        </div>

        <AnalyticsDashboard
          onRefetch={(refetch) => (refetchRef.current = refetch)}
        />

        <div className="view-all-projects analytics-actions">
          <Link to="/" className="view-all-btn" aria-label="Back to home">
            <HiArrowLeft className="arrow-icon" />
            <span>Back to Home</span>
          </Link>
          <button
            type="button"
            className="view-all-btn analytics-refresh"
            onClick={() => refetchRef.current?.()}
            aria-label="Refresh analytics"
          >
            <HiRefresh className="arrow-icon" />
            <span>Refresh</span>
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
}
