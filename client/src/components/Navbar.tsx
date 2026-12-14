import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Leaf, LogOut, User, Award, Trophy, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { usePoints } from '../context/PointsContext';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/courses', label: 'Courses' },
  { to: '/challenges', label: 'Challenges' },
  { to: '/games', label: 'Games' },
  { to: '/redeem', label: 'Redeem' },
];

export function Navbar() {
  const { user, logout } = useAuth();
  const { totalPoints } = usePoints();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <header className="sticky top-0 z-50 border-b border-eco-border/80 bg-eco-surface/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-eco-forest rounded-lg"
          >
            <div className="w-9 h-9 rounded-xl bg-eco-forest flex items-center justify-center text-white shadow-sm group-hover:bg-eco-forest-dark transition-colors">
              <Leaf className="h-5 w-5" />
            </div>
            <span className="font-display text-xl font-bold tracking-tight text-eco-ink">
              EcoLearn
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = isActive(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${
                    active
                      ? 'text-eco-forest-dark bg-eco-forest-soft/70'
                      : 'text-eco-ink-muted hover:text-eco-ink hover:bg-eco-muted/70'
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-x-2 -bottom-[13px] h-0.5 bg-eco-forest rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {user && (
              <div
                className="flex items-center gap-1.5 bg-eco-amber-soft border border-amber-500/20 px-3 py-1.5 rounded-full"
                aria-live="polite"
                aria-label={`Total points ${totalPoints}`}
                title={`Total points: ${totalPoints}`}
              >
                <Award className="h-4 w-4 text-eco-amber" />
                <span className="text-xs sm:text-sm font-semibold text-amber-900 tabular-nums">
                  {totalPoints.toLocaleString()} pts
                </span>
              </div>
            )}

            <Link
              to="/leader"
              aria-label="Leaderboard"
              title="Leaderboard"
              className={`p-2 rounded-lg transition-colors ${
                isActive('/leader')
                  ? 'bg-eco-forest-soft text-eco-forest-dark'
                  : 'text-eco-ink-muted hover:text-eco-ink hover:bg-eco-muted'
              }`}
            >
              <Trophy className="h-5 w-5" />
            </Link>

            <Link
              to="/profile"
              aria-label="Profile"
              title="Profile"
              className={`p-2 rounded-lg transition-colors ${
                isActive('/profile')
                  ? 'bg-eco-forest-soft text-eco-forest-dark'
                  : 'text-eco-ink-muted hover:text-eco-ink hover:bg-eco-muted'
              }`}
            >
              <User className="h-5 w-5" />
            </Link>

            <button
              onClick={logout}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-eco-ink-muted hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </button>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 rounded-lg text-eco-ink-muted hover:text-eco-ink hover:bg-eco-muted transition-colors"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-eco-border bg-eco-surface overflow-hidden"
          >
            <nav className="px-4 py-3 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive(link.to)
                      ? 'bg-eco-forest-soft text-eco-forest-dark'
                      : 'text-eco-ink-muted hover:bg-eco-muted hover:text-eco-ink'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <button
                onClick={() => {
                  setMobileOpen(false);
                  logout();
                }}
                className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium text-red-700 hover:bg-red-50 transition-colors"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
