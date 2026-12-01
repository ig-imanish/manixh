import { lazy, Suspense, useState } from 'react';
import { RiShareBoxFill } from 'react-icons/ri';
import SectionTitle from '../sectionTitle/SectionTitle';
import ExperienceCard from './ExperienceCard';
import './Experience.css';

const Calendar = lazy(() => import('../calendar/Calendar'));

const mxCorpLinks = [
  {
    url: 'https://mxcorp.in/?ref=manishx.in',
    icon: <RiShareBoxFill />,
  },
];

const jabszLinks = [
  {
    url: 'https://www.jabszgamingstudios.com/',
    icon: <RiShareBoxFill />,
  },
];

export default function Experience() {
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);

  return (
    <div>
      <section className="experience-section">
        <SectionTitle>Work Experience</SectionTitle>
        <div className="exp-timeline-container">
          <div className="exp-timeline-line" />
          <ExperienceCard
            company="mx corp."
            role="Developer"
            dates="Dec 2025 - Now"
            status="present"
            logoUrl="https://avatars.githubusercontent.com/u/250987841?s=200&v=4"
            links={mxCorpLinks}
            description={[
              'Products owned by mx corp. - Ossium, mx-icons, Repolyze ...more.',
              'Achieved 1200+ Users on our Products',
              'Sharing journey on X (@Manixh02) with 5,500+ followers',
            ]}
            isExpanded={expandedIdx === 1}
            onToggle={() => setExpandedIdx(expandedIdx === 1 ? null : 1)}
          />
          <ExperienceCard
            company="JabszGaming"
            role="Full Stack Dev Intern"
            dates="May 2025 - Sep 2025"
            status="past"
            logoUrl="/images/misc/jabsz.png"
            links={jabszLinks}
            description={[
              'Built a Project where users can solve Coding Problems',
              'Compete with other users and shine on the leaderboard',
              'Collaborated with the team remotely',
            ]}
            isExpanded={expandedIdx === 3}
            onToggle={() => setExpandedIdx(expandedIdx === 3 ? null : 3)}
          />
        </div>
        <Suspense fallback={null}>
          <Calendar />
        </Suspense>
      </section>
    </div>
  );
}
