import { Leaf, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-eco-ink text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-eco-forest flex items-center justify-center">
                <Leaf className="h-4 w-4 text-white" />
              </div>
              <span className="font-display text-lg font-bold tracking-tight">EcoLearn</span>
            </div>
            <p className="text-sm text-white/70 max-w-sm leading-relaxed">
              Empowering learners and institutions with interactive environmental education
              to build measurable, sustainable habits.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white/90 mb-3">
              Explore
            </h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <Link to="/courses" className="hover:text-white transition-colors">
                  Courses
                </Link>
              </li>
              <li>
                <Link to="/challenges" className="hover:text-white transition-colors">
                  Daily Challenges
                </Link>
              </li>
              <li>
                <Link to="/games" className="hover:text-white transition-colors">
                  Interactive Games
                </Link>
              </li>
              <li>
                <Link to="/redeem" className="hover:text-white transition-colors">
                  Rewards Store
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white/90 mb-3">
              Contact
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>info@ecolearn.edu</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>+91 75500-12345</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>VIT, Kelambakkam, Chennai-100</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-white/55">
          <p>© {new Date().getFullYear()} EcoLearn. All rights reserved.</p>
          <p>Built for sustainable environmental literacy.</p>
        </div>
      </div>
    </footer>
  );
}
