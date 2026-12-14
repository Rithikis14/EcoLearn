import { Link } from 'react-router-dom';
import { BookOpen, Play, Award, Users, ArrowRight, Sparkles, Flame, Zap } from 'lucide-react';
import { Layout } from '../components/ui/Layout';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { StaggerContainer, StaggerItem } from '../components/ui/PageTransition';

const courses = [
  {
    title: 'Climate Science & Action',
    description:
      'Understand greenhouse dynamics, tipping points, and practical decarbonization pathways.',
    icon: Flame,
    tone: 'amber' as const,
    accentBg: 'bg-eco-amber-soft text-eco-amber',
    articles: 12,
    videos: 8,
  },
  {
    title: 'Circular Waste Systems',
    description:
      'Master waste sorting, composting, and zero-waste design for campuses and households.',
    icon: Sparkles,
    tone: 'emerald' as const,
    accentBg: 'bg-eco-forest-soft text-eco-forest',
    articles: 10,
    videos: 6,
  },
  {
    title: 'Clean & Renewable Energy',
    description:
      'Explore solar, wind, storage grids, and how clean energy transforms modern infrastructure.',
    icon: Zap,
    tone: 'teal' as const,
    accentBg: 'bg-eco-teal-soft text-eco-teal',
    articles: 15,
    videos: 10,
  },
];

const stats = [
  { label: 'Active Learners', value: '5,000+', icon: Users, tone: 'text-eco-forest' },
  { label: 'Course Modules', value: '37', icon: BookOpen, tone: 'text-eco-teal' },
  { label: 'Video Hours', value: '24', icon: Play, tone: 'text-eco-amber' },
];

export function HomePage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-eco-ink text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(27,122,78,0.35),_transparent_55%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative z-10">
          <div className="max-w-3xl">
            <Badge tone="emerald" className="mb-6 bg-white/10 text-emerald-200 border-white/15">
              <Sparkles className="h-3.5 w-3.5" />
              Gamified Sustainability Platform
            </Badge>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6">
              Learn the science. <br className="hidden sm:block" />
              <span className="text-emerald-300">Build daily climate habits.</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/80 mb-8 max-w-2xl leading-relaxed">
              Dive into structured environmental courses, complete daily eco-challenges, and
              test your instincts in interactive sustainability games.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-eco-forest hover:bg-eco-forest-dark text-white font-semibold shadow-sm transition-colors"
              >
                <BookOpen className="h-5 w-5" />
                Start Learning
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/challenges"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold border border-white/15 transition-colors"
              >
                <Award className="h-5 w-5 text-amber-300" />
                Daily Challenges
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="border-b border-eco-border bg-eco-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-eco-canvas/70 border border-eco-border"
                >
                  <div className="w-12 h-12 rounded-xl bg-white border border-eco-border flex items-center justify-center shrink-0 shadow-sm">
                    <Icon className={`h-6 w-6 ${stat.tone}`} />
                  </div>
                  <div>
                    <div className="font-display text-2xl sm:text-3xl font-bold text-eco-ink tabular-nums">
                      {stat.value}
                    </div>
                    <div className="text-sm text-eco-ink-muted">{stat.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <Badge tone="neutral" className="mb-3">
                Curriculum
              </Badge>
              <h2 className="font-display text-3xl font-bold text-eco-ink">
                Featured Learning Tracks
              </h2>
              <p className="mt-2 text-eco-ink-muted max-w-2xl">
                Curated modules blending research-backed articles with concise video lessons.
              </p>
            </div>
            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-eco-forest hover:text-eco-forest-dark transition-colors"
            >
              View all courses
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {courses.map((course) => {
              const Icon = course.icon;
              return (
                <StaggerItem key={course.title}>
                  <Card hoverable className="p-6 h-full flex flex-col">
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center ${course.accentBg}`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <Badge tone={course.tone}>
                        {course.articles + course.videos} lessons
                      </Badge>
                    </div>

                    <h3 className="font-display text-xl font-bold text-eco-ink mb-2">
                      {course.title}
                    </h3>
                    <p className="text-sm text-eco-ink-muted leading-relaxed mb-6 flex-1">
                      {course.description}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t border-eco-border text-xs text-eco-ink-muted mb-4">
                      <span className="inline-flex items-center gap-1.5">
                        <BookOpen className="h-3.5 w-3.5" />
                        {course.articles} articles
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Play className="h-3.5 w-3.5" />
                        {course.videos} videos
                      </span>
                    </div>

                    <Link
                      to="/courses"
                      className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-eco-muted hover:bg-eco-forest hover:text-white text-eco-ink font-semibold text-sm transition-colors"
                    >
                      Explore Track
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Card>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>
    </Layout>
  );
}
