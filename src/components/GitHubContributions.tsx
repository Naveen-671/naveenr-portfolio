import { useState, useEffect, useMemo } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

interface ContributionWeek {
  contributionDays: { date: string; contributionCount: number; contributionLevel: string }[];
}

const LEVEL_COLORS = [
  'bg-muted/40',
  'hsl(0, 40%, 25%)',
  'hsl(0, 50%, 35%)',
  'hsl(0, 60%, 45%)',
  'hsl(0, 70%, 55%)',
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function levelFromCount(count: number): number {
  if (count === 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
}

function generateContributionData(): { weeks: ContributionDay[][]; total: number; monthLabels: { label: string; col: number }[] } {
  const weeks: ContributionDay[][] = [];
  const today = new Date();
  const oneYearAgo = new Date(today);
  oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
  
  // Start from the Sunday of the week containing oneYearAgo
  const start = new Date(oneYearAgo);
  start.setDate(start.getDate() - start.getDay());

  let currentWeek: ContributionDay[] = [];
  let total = 0;
  const monthLabels: { label: string; col: number }[] = [];
  let lastMonth = -1;
  let weekIndex = 0;

  const current = new Date(start);
  while (current <= today) {
    const month = current.getMonth();
    if (month !== lastMonth && current.getDay() === 0) {
      monthLabels.push({ label: MONTHS[month], col: weekIndex });
      lastMonth = month;
    }

    // Seed-based pseudo-random from date
    const dateStr = current.toISOString().split('T')[0];
    const seed = dateStr.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
    const dayOfWeek = current.getDay();
    const isWeekday = dayOfWeek > 0 && dayOfWeek < 6;
    
    // Generate realistic-looking contribution patterns
    let count = 0;
    const rand = Math.sin(seed * 9301 + 49297) * 0.5 + 0.5;
    const monthFactor = [0.3, 0.3, 0.4, 0.5, 0.4, 0.3, 0.7, 0.9, 0.8, 0.7, 0.6, 0.5][month];
    
    if (rand < monthFactor * (isWeekday ? 1 : 0.4)) {
      count = Math.floor(rand * 15 * monthFactor) + 1;
    }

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
      {/* Title */}
      <h3 className="text-2xl md:text-3xl font-bold text-center mb-8 font-mono">
        Days I <span className="text-destructive">Code</span>
      </h3>

      {/* Heatmap */}
      <div className="glass rounded-xl p-4 md:p-6 overflow-x-auto">
        {/* Month labels */}
        <div className="flex mb-2 ml-0">
          <div className="grid gap-[3px]" style={{ gridTemplateColumns: `repeat(${weeks.length}, 13px)` }}>
            {Array.from({ length: weeks.length }).map((_, i) => {
              const label = monthLabels.find(m => m.col === i);
              return (
                <span key={i} className="text-[10px] text-muted-foreground h-4 leading-4 truncate">
                  {label?.label || ''}
                </span>
              );
            })}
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
