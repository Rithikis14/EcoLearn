import { useState, useEffect } from 'react';
import { Trophy, Medal } from 'lucide-react';
import { Layout } from '../components/ui/Layout';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { useAuth } from '../context/AuthContext';
import { usePoints } from '../context/PointsContext';

interface LeaderboardUser {
  id: number | string;
  username: string;
  points: number;
}

const initialUsers: LeaderboardUser[] = [
  { id: 1, username: 'Alice', points: 250 },
  { id: 2, username: 'Bob', points: 180 },
  { id: 3, username: 'Charlie', points: 300 },
  { id: 4, username: 'David', points: 120 },
  { id: 5, username: 'Eva', points: 200 },
];

export function Leaderboard() {
  const { user } = useAuth();
  const { totalPoints } = usePoints();
  const [users, setUsers] = useState<LeaderboardUser[]>(initialUsers);

  useEffect(() => {
    const interval = setInterval(() => {
      setUsers((prev) =>
        prev.map((entry) =>
          Math.random() > 0.7
            ? { ...entry, points: entry.points + Math.floor(Math.random() * 25) }
            : entry
        )
      );
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const combinedUsers = user
    ? [
        ...users,
        { id: 'current-user', username: `${user.name} (You)`, points: totalPoints },
      ]
    : users;

  const sortedUsers = [...combinedUsers].sort((a, b) => b.points - a.points);

  return (
    <Layout className="py-10 sm:py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <Badge tone="amber" className="mb-3">
            <Trophy className="h-3.5 w-3.5" />
            Community Standings
          </Badge>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-eco-ink">
            EcoLearn Leaderboard
          </h1>
          <p className="mt-2 text-eco-ink-muted">
            Top learners ranked by sustainability points earned across courses and games.
          </p>
        </div>

        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-eco-border">
              <thead className="bg-eco-muted/70">
                <tr>
                  <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-eco-ink-muted">
                    Rank
                  </th>
                  <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-eco-ink-muted">
                    Learner
                  </th>
                  <th className="px-6 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-eco-ink-muted">
                    Points
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-eco-border bg-eco-surface">
                {sortedUsers.map((entry, index) => {
                  const isCurrent = entry.id === 'current-user';
                  return (
                    <tr
                      key={entry.id}
                      className={`transition-colors ${
                        isCurrent
                          ? 'bg-eco-forest-soft/50'
                          : index === 0
                          ? 'bg-amber-50/60'
                          : 'hover:bg-eco-canvas/60'
                      }`}
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-eco-ink">
                        <span className="inline-flex items-center gap-1.5">
                          {index < 3 && (
                            <Medal
                              className={`h-4 w-4 ${
                                index === 0
                                  ? 'text-amber-500'
                                  : index === 1
                                  ? 'text-slate-400'
                                  : 'text-amber-700'
                              }`}
                            />
                          )}
                          #{index + 1}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-eco-ink">
                        {entry.username}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-right text-eco-forest-dark tabular-nums">
                        {entry.points.toLocaleString()} pts
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </Layout>
  );
}
