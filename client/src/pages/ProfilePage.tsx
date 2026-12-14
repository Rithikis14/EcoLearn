import React, { useState } from 'react';
import { User as UserIcon, Award, Upload, BookOpen, Target, TrendingUp } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';
import { Layout } from '../components/ui/Layout';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { useAuth } from '../context/AuthContext';
import { usePoints } from '../context/PointsContext';

const progressData = [
  { month: 'Jan', completed: 2, target: 5 },
  { month: 'Feb', completed: 4, target: 5 },
  { month: 'Mar', completed: 3, target: 5 },
  { month: 'Apr', completed: 5, target: 5 },
  { month: 'May', completed: 6, target: 6 },
  { month: 'Jun', completed: 4, target: 6 },
];

const pointsData = [
  { week: 'Week 1', points: 45 },
  { week: 'Week 2', points: 65 },
  { week: 'Week 3', points: 30 },
  { week: 'Week 4', points: 80 },
  { week: 'Week 5', points: 95 },
  { week: 'Week 6', points: 55 },
];

const achievements = [
  { emoji: '🌟', title: 'First Step', subtitle: 'Completed first course', unlocked: true },
  { emoji: '♻️', title: 'Eco Warrior', subtitle: '5 challenges completed', unlocked: true },
  { emoji: '📚', title: 'Bookworm', subtitle: 'Read 20 articles', unlocked: true },
  { emoji: '🏆', title: 'Champion', subtitle: 'Complete all courses', unlocked: false },
];

export function ProfilePage() {
  const { user } = useAuth();
  const { totalPoints } = usePoints();
  const [profileImage, setProfileImage] = useState<string | null>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  if (!user) return null;

  const avatarSrc = profileImage || user.avatar;
  const displayPoints = totalPoints || user.points || 0;
  const memberSince = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString()
    : 'Recently joined';

  return (
    <Layout className="py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="p-6">
              <div className="text-center mb-6">
                <div className="relative inline-block">
                  {avatarSrc ? (
                    <img
                      src={avatarSrc}
                      alt={user.name}
                      className="w-24 h-24 rounded-full object-cover mx-auto border-2 border-eco-border"
                    />
                  ) : (
                    <div className="w-24 h-24 bg-eco-muted rounded-full flex items-center justify-center mx-auto border border-eco-border">
                      <UserIcon className="h-10 w-10 text-eco-ink-muted" />
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="profile-upload"
                  />
                  <label
                    htmlFor="profile-upload"
                    title="Upload profile photo"
                    className="absolute bottom-0 right-0 bg-eco-forest text-white rounded-full w-8 h-8 flex items-center justify-center cursor-pointer hover:bg-eco-forest-dark transition-colors shadow-sm"
                  >
                    <Upload className="h-4 w-4" />
                  </label>
                </div>

                <h1 className="font-display text-2xl font-bold text-eco-ink mt-4">
                  {user.name}
                </h1>
                <p className="text-sm text-eco-ink-muted">{user.email}</p>
              </div>

              <div className="border-t border-eco-border pt-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-eco-ink-muted">Total Eco-Points</span>
                  <Badge tone="amber">
                    <Award className="h-3.5 w-3.5" />
                    {displayPoints.toLocaleString()} pts
                  </Badge>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-eco-ink-muted">Member since</span>
                  <span className="font-medium text-eco-ink">{memberSince}</span>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="font-display text-lg font-bold text-eco-ink mb-4">Quick Stats</h2>
              <div className="space-y-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-eco-ink-muted">
                    <BookOpen className="h-4 w-4 text-eco-teal" />
                    Articles Read
                  </span>
                  <span className="font-semibold text-eco-ink tabular-nums">24</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-eco-ink-muted">
                    <Target className="h-4 w-4 text-eco-forest" />
                    Challenges Completed
                  </span>
                  <span className="font-semibold text-eco-ink tabular-nums">8</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-eco-ink-muted">
                    <TrendingUp className="h-4 w-4 text-eco-amber" />
                    Current Streak
                  </span>
                  <span className="font-semibold text-eco-ink tabular-nums">5 days</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6">
              <h2 className="font-display text-xl font-bold text-eco-ink mb-1">
                Learning Progress
              </h2>
              <p className="text-sm text-eco-ink-muted mb-6">
                Monthly completed modules compared against your target
              </p>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={progressData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8DF" />
                    <XAxis dataKey="month" stroke="#475B51" fontSize={12} />
                    <YAxis stroke="#475B51" fontSize={12} />
                    <Tooltip />
                    <Bar dataKey="completed" fill="#1B7A4E" name="Completed" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="target" fill="#E2E8DF" name="Target" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="font-display text-xl font-bold text-eco-ink mb-1">
                Points History
              </h2>
              <p className="text-sm text-eco-ink-muted mb-6">
                Weekly points earned from challenges and course modules
              </p>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={pointsData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8DF" />
                    <XAxis dataKey="week" stroke="#475B51" fontSize={12} />
                    <YAxis stroke="#475B51" fontSize={12} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="points"
                      stroke="#D97706"
                      strokeWidth={3}
                      dot={{ r: 5, fill: '#D97706' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="font-display text-xl font-bold text-eco-ink mb-5">
                Achievements
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {achievements.map((item) => (
                  <div
                    key={item.title}
                    className={`text-center p-4 rounded-xl border ${
                      item.unlocked
                        ? 'bg-eco-forest-soft/50 border-eco-forest/20'
                        : 'bg-eco-muted/60 border-eco-border opacity-60'
                    }`}
                  >
                    <div className="text-3xl mb-2">{item.emoji}</div>
                    <h3 className="font-display text-sm font-bold text-eco-ink">
                      {item.title}
                    </h3>
                    <p className="text-xs text-eco-ink-muted mt-1">{item.subtitle}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
