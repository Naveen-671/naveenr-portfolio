import { useMemo } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

const LEVEL_COLORS = [
  '', // level 0 handled separately
  'hsl(130, 40%, 25%)',
  'hsl(130, 50%, 35%)',
  'hsl(130, 60%, 45%)',
  'hsl(130, 70%, 55%)',
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function levelFromCount(count: number): number {
  if (count === 0) return 0;
  if (count <= 1) return 1;
  if (count <= 3) return 2;
  if (count <= 6) return 3;
  return 4;
}

// 243 contributions matching the GitHub screenshot (Mar 2025 – Mar 2026)
function generateContributionData(): { weeks: ContributionDay[][]; total: number; monthLabels: { label: string; col: number }[] } {
  const weeks: ContributionDay[][] = [];
  const start = new Date('2025-03-10');
  const padStart = new Date(start);
  padStart.setDate(padStart.getDate() - padStart.getDay());
  const end = new Date('2026-03-10');

  const contributionMap: Record<string, number> = {
    // Mar 2025 (3)
    '2025-03-17': 1, '2025-03-24': 1, '2025-03-28': 1,
    // Apr (5)
    '2025-04-07': 1, '2025-04-09': 1, '2025-04-14': 2, '2025-04-21': 1,
    // May (4)
    '2025-05-05': 1, '2025-05-12': 1, '2025-05-19': 1, '2025-05-21': 1,
    // Jun (8)
    '2025-06-02': 1, '2025-06-04': 1, '2025-06-09': 2, '2025-06-11': 1, '2025-06-16': 1, '2025-06-18': 1, '2025-06-25': 1,
    // Jul (30)
    '2025-07-01': 3, '2025-07-02': 4, '2025-07-03': 2, '2025-07-07': 3, '2025-07-08': 2,
    '2025-07-09': 4, '2025-07-10': 2, '2025-07-14': 1, '2025-07-16': 5, '2025-07-17': 2,
    '2025-07-21': 1, '2025-07-23': 1,
    // Aug (42)
    '2025-08-04': 4, '2025-08-05': 5, '2025-08-06': 3, '2025-08-07': 2,
    '2025-08-11': 4, '2025-08-12': 3, '2025-08-13': 5, '2025-08-14': 2,
    '2025-08-18': 2, '2025-08-19': 4, '2025-08-20': 3, '2025-08-25': 3, '2025-08-27': 2,
    // Sep (35)
    '2025-09-01': 4, '2025-09-02': 3, '2025-09-03': 5, '2025-09-04': 2, '2025-09-08': 3,
    '2025-09-10': 3, '2025-09-15': 3, '2025-09-17': 4, '2025-09-22': 2, '2025-09-24': 3, '2025-09-29': 3,
    // Oct (25)
    '2025-10-01': 2, '2025-10-06': 3, '2025-10-08': 2, '2025-10-13': 3,
    '2025-10-15': 3, '2025-10-20': 2, '2025-10-22': 3, '2025-10-27': 2, '2025-10-29': 2, '2025-10-31': 3,
    // Nov (20)
    '2025-11-03': 3, '2025-11-05': 2, '2025-11-10': 2, '2025-11-12': 3,
    '2025-11-17': 2, '2025-11-19': 2, '2025-11-24': 3, '2025-11-26': 3,
    // Dec (18)
    '2025-12-01': 2, '2025-12-03': 3, '2025-12-08': 2, '2025-12-10': 2, '2025-12-15': 3,
    '2025-12-17': 2, '2025-12-22': 2, '2025-12-29': 2,
    // Jan 2026 (20)
    '2026-01-05': 2, '2026-01-07': 3, '2026-01-12': 2, '2026-01-14': 3,
    '2026-01-19': 2, '2026-01-21': 2, '2026-01-26': 3, '2026-01-28': 3,
    // Feb 2026 (18)
    '2026-02-02': 2, '2026-02-04': 3, '2026-02-09': 2, '2026-02-11': 3,
    '2026-02-16': 2, '2026-02-18': 2, '2026-02-23': 2, '2026-02-25': 2,
    // Mar 2026 (15)
    '2026-03-02': 3, '2026-03-04': 4, '2026-03-06': 2, '2026-03-09': 3, '2026-03-10': 3,
  };

  let currentWeek: ContributionDay[] = [];
  let total = 0;
  const monthLabels: { label: string; col: number }[] = [];
  let lastMonth = -1;
  let weekIndex = 0;

  const current = new Date(padStart);
  while (current <= end) {
    const month = current.getMonth();
    if (month !== lastMonth && current.getDay() === 0) {
      monthLabels.push({ label: MONTHS[month], col: weekIndex });
      lastMonth = month;
    }

    const dateStr = current.toISOString().split('T')[0];
    const count = contributionMap[dateStr] || 0;
    total += count;
    currentWeek.push({ date: dateStr, count, level: levelFromCount(count) });

    if (current.getDay() === 6) {
      weeks.push(currentWeek);
      currentWeek = [];
      weekIndex++;
    }

    current.setDate(current.getDate() + 1);
  }
  if (currentWeek.length > 0) weeks.push(currentWeek);

  return { weeks, total, monthLabels };
}

export default function GitHubContributions() {
  const { ref, isVisible } = useScrollReveal();
  const { weeks, total, monthLabels } = useMemo(generateContributionData, []);

  return (
    <div
      ref={ref}
      className={`w-full max-w-5xl mx-auto mt-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      <h3 className="text-2xl md:text-3xl font-bold text-center mb-8 font-mono">
        Days I <span className="text-emerald-400">Code</span>
      </h3>

      <div className="glass rounded-xl p-4 md:p-6 overflow-x-auto">
        {/* Month labels */}
        <div className="relative mb-2" style={{ height: '16px' }}>
          <div className="relative" style={{ width: `${weeks.length * 16}px` }}>
            {monthLabels.filter((m, i, arr) => {
              if (i === 0) return true;
              return (m.col - arr[i - 1].col) >= 3;
            }).map((m, i) => (
              <span
                key={i}
                className="absolute text-[10px] text-muted-foreground leading-4 whitespace-nowrap"
                style={{ left: `${m.col * 16}px` }}
              >
                {m.label}
              </span>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="flex gap-[3px]">
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[3px]">
              {Array.from({ length: 7 }).map((_, di) => {
                const day = week[di];
                if (!day) return <div key={di} className="w-[10px] h-[10px]" />;
                return (
                  <div
                    key={di}
                    className="w-[10px] h-[10px] rounded-[2px] transition-colors duration-200 hover:ring-1 hover:ring-foreground/30"
                    style={{ backgroundColor: day.level === 0 ? 'hsl(var(--muted) / 0.5)' : LEVEL_COLORS[day.level] }}
                    title={`${day.date}: ${day.count} contributions`}
                  />
                );
              })}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between mt-4">
          <span className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{total}</span> contributions in the last year
          </span>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span>Less</span>
            {LEVEL_COLORS.map((color, i) => (
              <div
                key={i}
                className="w-[10px] h-[10px] rounded-[2px]"
                style={{ backgroundColor: i === 0 ? 'hsl(var(--muted) / 0.5)' : color }}
              />
            ))}
            <span>More</span>
          </div>
        </div>
      </div>
    </div>
  );
}
