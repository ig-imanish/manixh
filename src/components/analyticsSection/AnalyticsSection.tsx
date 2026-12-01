import AnalyticsDashboard from '../analytics/AnalyticsDashboard';
import SectionTitle from '../sectionTitle/SectionTitle';

export default function AnalyticsSection() {
  return (
    <section className="project-section">
      <SectionTitle>/analytics</SectionTitle>

      <AnalyticsDashboard />
    </section>
  );
}
