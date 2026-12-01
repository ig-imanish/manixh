import { useEffect } from 'react';
import Footer from '../components/footer/Footer';
import AllProjects from '../components/projects/AllProjects';

export default function ProjectsLayout() {
  useEffect(() => {
    window.scrollTo(0, 0); // Scroll to top on route change
  }, []);
  return (
    <div style={{ marginTop: '30px' }}>
      <AllProjects />
      <Footer />
    </div>
  );
}
