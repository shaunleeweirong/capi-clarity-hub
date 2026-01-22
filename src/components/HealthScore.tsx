'use client';

interface HealthScoreProps {
  score: number;
  matchRate: number;
  accountName: string;
  status: 'Healthy' | 'Critical';
}

export default function HealthScore({ score, matchRate, accountName, status }: HealthScoreProps) {
  // Calculate level (1-10) based on score
  const level = Math.max(1, Math.ceil(score / 10));

  // Determine color based on match rate (40% threshold)
  const isHealthy = matchRate > 40;
  const scoreColor = isHealthy ? 'text-[var(--success-green)]' : matchRate > 25 ? 'text-[var(--warning-yellow)]' : 'text-[var(--critical-red)]';
  const ringStroke = isHealthy ? 'var(--success-green)' : matchRate > 25 ? 'var(--warning-yellow)' : 'var(--critical-red)';
  const bgRingStroke = isHealthy ? 'var(--success-green-light)' : matchRate > 25 ? 'var(--warning-yellow-light)' : 'var(--critical-red-light)';

  // Calculate stroke dash for circular progress
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="bg-white rounded-lg p-4 border border-[var(--border-color)]">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-semibold text-[var(--foreground)]">{accountName}</h2>
          <p className="text-sm text-[var(--text-secondary)]">Signal Health Score</p>
        </div>
        <span className={`px-2 py-1 rounded text-xs font-semibold ${
          status === 'Healthy'
            ? 'bg-[var(--success-green-light)] text-[var(--success-green)]'
            : 'bg-[var(--critical-red-light)] text-[var(--critical-red)]'
        }`}>
          {status}
        </span>
      </div>

      <div className="flex items-center gap-8">
        {/* Circular Progress */}
        <div className="relative">
          <svg className="w-32 h-32 -rotate-90" viewBox="0 0 100 100">
            {/* Background ring */}
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              strokeWidth="8"
              style={{ stroke: bgRingStroke }}
            />
            {/* Progress ring */}
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              strokeWidth="8"
              strokeLinecap="round"
              style={{
                stroke: ringStroke,
                strokeDasharray: circumference,
                strokeDashoffset: strokeDashoffset,
                transition: 'stroke-dashoffset 0.5s ease-in-out',
              }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-3xl font-bold ${scoreColor}`}>{score}</span>
            <span className="text-xs text-[var(--text-muted)]">/ 100</span>
          </div>
        </div>

        {/* Level & Stats */}
        <div className="flex-1 space-y-4">
          {/* Level Badge */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-[var(--linkedin-blue)] flex items-center justify-center">
              <span className="text-white font-bold text-lg">{level}</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-[var(--foreground)]">Level {level}</p>
              <p className="text-xs text-[var(--text-secondary)]">{level < 10 ? `${(level) * 10 - score} pts to Level ${level + 1}` : 'Max Level!'}</p>
            </div>
          </div>

          {/* Match Rate */}
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-[var(--text-secondary)]">Global Match Rate</span>
              <span className={`font-semibold ${isHealthy ? 'text-[var(--success-green)]' : 'text-[var(--critical-red)]'}`}>
                {matchRate.toFixed(1)}%
              </span>
            </div>
            <div className="w-full bg-[var(--border-color)] rounded h-2">
              <div
                className="h-2 rounded transition-all duration-500"
                style={{
                  width: `${Math.min(matchRate, 100)}%`,
                  backgroundColor: isHealthy ? 'var(--success-green)' : matchRate > 25 ? 'var(--warning-yellow)' : 'var(--critical-red)'
                }}
              />
            </div>
            <p className="text-xs text-[var(--text-muted)] mt-1">Target: 40%+</p>
          </div>
        </div>
      </div>
    </div>
  );
}
