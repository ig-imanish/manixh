import { Analytics } from '@vercel/analytics/react';
import React, { Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ClickSpark from './components/ClickSpark';
import Loading from './components/loading/Loading';
import Navbar from './components/navbar/Navbar';
import './App.css';

const Home = React.lazy(() => import('./pages/home/Home'));
const ProjectsLayout = React.lazy(() => import('./pages/ProjectsLayout'));
const BlogsLayout = React.lazy(() => import('./pages/blogs/BlogLayout'));
const HowToPlanAProject = React.lazy(
  () => import('./pages/blogs/HowToPlanAProject'),
);
const UsesLayout = React.lazy(() => import('./pages/uses/UsesLayout'));
const ResumeLayout = React.lazy(() => import('./pages/resume/ResumeLayout'));
const AnalyticsLayout = React.lazy(
  () => import('./pages/analytics/AnalyticsLayout'),
);
const SupportLayout = React.lazy(() => import('./pages/support/SupportLayout'));
const PageNotFound = React.lazy(() => import('./pages/notFound/PageNotFound'));

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <ClickSpark
        sparkColor="#ffffffff"
        sparkSize={12}
        sparkRadius={20}
        sparkCount={12}
        duration={500}
        easing="ease-out"
        extraScale={1.2}
      >
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/projects" element={<ProjectsLayout />} />
            <Route path="/blogs" element={<BlogsLayout />} />
            <Route
              path="/blogs/how-to-plan-a-project"
              element={<HowToPlanAProject />}
            />
            <Route path="/uses" element={<UsesLayout />} />
            <Route path="/resume" element={<ResumeLayout />} />
            <Route path="/analytics" element={<AnalyticsLayout />} />
            <Route path="/support" element={<SupportLayout />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </Suspense>
        <Analytics />
      </ClickSpark>
    </BrowserRouter>
  );
}

export default App;
