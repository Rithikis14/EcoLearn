import { Link } from 'react-router-dom';
import { Gamepad2, Puzzle, Leaf, ArrowRight, Sparkles } from 'lucide-react';
import { Layout } from '../components/ui/Layout';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { StaggerContainer, StaggerItem } from '../components/ui/PageTransition';

const games = [
  {
    title: 'Snake & Ladder: Energy Edition',
    description:
      'Classify resources as renewable or non-renewable to climb ladders and race to the finish.',
    icon: Gamepad2,
    tone: 'emerald' as const,
    iconStyle: 'bg-eco-forest-soft text-eco-forest',
    tag: 'Strategy',
    path: '/games/snake-ladder',
  },
  {
    title: 'Waste Sorting Challenge',
    description:
      'Sort everyday waste items into organic, recyclable, and hazardous bins against the clock.',
    icon: Puzzle,
    tone: 'teal' as const,
    iconStyle: 'bg-eco-teal-soft text-eco-teal',
    tag: 'Reflex & Recall',
    path: '/games/waste-sorting',
  },
  {
    title: 'Carbon Footprint Simulator',
    description:
      'Make daily lifestyle decisions and see how your choices shape your annual carbon footprint.',
    icon: Leaf,
    tone: 'amber' as const,
    iconStyle: 'bg-eco-amber-soft text-eco-amber',
    tag: 'Simulation',
    path: '/games/carbon-game',
  },
];

export function GamesPage() {
  return (
    <Layout>
      <section className="bg-eco-ink text-white py-14 sm:py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Badge tone="emerald" className="mb-4 bg-white/10 text-emerald-200 border-white/15">
            <Sparkles className="h-3.5 w-3.5" />
            Interactive Arcade
          </Badge>
          <h1 className="font-display text-3xl sm:text-5xl font-bold mb-4">
            Play. Learn. Earn Eco-Points.
          </h1>
          <p className="text-base sm:text-lg text-white/75 max-w-2xl">
            Reinforce sustainability concepts through fast-paced mini-games and simulations.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {games.map((game) => {
              const Icon = game.icon;
              return (
                <StaggerItem key={game.path}>
                  <Card hoverable className="p-6 h-full flex flex-col">
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center ${game.iconStyle}`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <Badge tone={game.tone}>{game.tag}</Badge>
                    </div>

                    <h2 className="font-display text-xl font-bold text-eco-ink mb-2">
                      {game.title}
                    </h2>
                    <p className="text-sm text-eco-ink-muted leading-relaxed mb-6 flex-1">
                      {game.description}
                    </p>

                    <Link
                      to={game.path}
                      className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-eco-forest hover:bg-eco-forest-dark text-white font-semibold text-sm transition-colors"
                    >
                      Play Now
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
