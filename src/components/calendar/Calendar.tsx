import { memo, useState } from 'react';
import type { Activity } from 'react-github-calendar';
import GitHubCalendar from 'react-github-calendar';
import './Calendar.css';

const selectLast12Months = (contributions: Activity[]): Activity[] => {
  const today = new Date();
  const oneYearAgo = new Date(today);
  oneYearAgo.setFullYear(today.getFullYear() - 1);

  return contributions.filter((activity: Activity) => {
    const date = new Date(activity.date);
    return date >= oneYearAgo && date <= today;
  });
};

const customTheme = {
  light: ['#383838', '#606060', '#8C8C8C', '#BABABA', '#EBEBEB'],
  dark: ['#383838', '#606060', '#8C8C8C', '#BABABA', '#EBEBEB'],
};

function Calendar() {
  const [tooltip, setTooltip] = useState<{
    x: number;
    y: number;
    content: string;
  } | null>(null);

  return (
    <div className="calendar-container">
      <GitHubCalendar
        username="ig-imanish"
        transformData={selectLast12Months}
        style={{ color: 'white' }}
        theme={customTheme}
        colorScheme="dark"
        errorMessage="Getting Some Issue While Fetching... visit github.com/ig-imanish"
        labels={{
          totalCount: 'This year, I achieved {{count}} contributions',
        }}
        renderBlock={(block, activity) => (
          <g
            className="contribution-block"
            onMouseEnter={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              setTooltip({
                x: rect.left + rect.width / 2,
                y: rect.top - 10,
                content: `${activity.count} contribution${activity.count !== 1 ? 's' : ''} on ${new Date(
                  activity.date,
                ).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}`,
              });
            }}
            onMouseLeave={() => setTooltip(null)}
          >
            {block}
          </g>
        )}
      />
      {tooltip && (
        <div
          style={{
            position: 'fixed',
            left: `${tooltip.x}px`,
            top: `${tooltip.y}px`,
            transform: 'translate(-50%, -100%)',
            backgroundColor: '#383838',
            color: '#fff',
            padding: '8px 12px',
            borderRadius: '6px',
            fontSize: '12px',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            zIndex: 1000,
            boxShadow: '0 2px 8px rgba(161, 161, 161, 0.3)',
          }}
        >
          {tooltip.content}
        </div>
      )}
    </div>
  );
}

export default memo(Calendar);
