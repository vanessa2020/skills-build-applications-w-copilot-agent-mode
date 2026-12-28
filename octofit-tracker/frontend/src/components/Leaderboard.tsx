import { CapabilityCard } from './CapabilityCard.js';

type LeaderboardEntry = { teamName: string; totalPoints: number; rank: number };

export default function Leaderboard() {
  return (
    <CapabilityCard<LeaderboardEntry>
      title="Leaderboard"
      description="Compare team point totals."
      endpoint="/api/leaderboard"
      dataKey="leaderboard"
      emptyMessage="No leaderboard rankings yet."
      renderItem={(entry) => (
        <li className="list-group-item" key={entry.rank}>
          {entry.rank}. {entry.teamName} - {entry.totalPoints} points
        </li>
      )}
    />
  );
}
