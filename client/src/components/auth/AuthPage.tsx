import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf, Sparkles, ShieldCheck, Globe2 } from 'lucide-react';
import { GoogleLogin } from '@react-oauth/google';
import { useAuth } from '../../context/AuthContext';
import { env } from '../../config/env';
import { LoginForm } from './LoginForm';
import { RegisterForm } from './RegisterForm';

const highlights = [
  { icon: Sparkles, text: 'Interactive courses on climate, waste, and clean energy' },
  { icon: Globe2, text: 'Daily sustainability challenges with real impact tracking' },
  { icon: ShieldCheck, text: 'Gamified quizzes & rewards to build lasting habits' },
];

export function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [googleError, setGoogleError] = useState('');
  const { googleAuth } = useAuth();

  return (
    <div className="min-h-screen bg-eco-canvas flex flex-col lg:flex-row">
      {/* Left Brand Panel */}
      <div className="lg:w-5/12 bg-eco-ink text-white p-8 sm:p-12 lg:p-16 flex flex-col justify-between relative overflow-hidden">
        <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-eco-forest/30 blur-3xl pointer-events-none" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-eco-forest flex items-center justify-center shadow-sm">
              <Leaf className="h-5 w-5 text-white" />
            </div>
            <span className="font-display text-2xl font-bold tracking-tight">EcoLearn</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight mb-4">
            Environmental education, built for action.
          </h1>
          <p className="text-white/75 text-base leading-relaxed max-w-md">
            Master sustainability concepts through bite-sized lessons, interactive simulations,
            and daily challenges.
          </p>
        </div>

        <ul className="relative z-10 mt-10 space-y-4">
          {highlights.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-start gap-3 text-sm text-white/85">
              <div className="mt-0.5 p-1.5 rounded-lg bg-white/10 text-emerald-300 shrink-0">
                <Icon className="h-4 w-4" />
              </div>
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Right Auth Form Panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-md"
        >
          <div className="mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-eco-ink">
              {isLogin ? 'Welcome back' : 'Create your account'}
            </h2>
            <p className="mt-2 text-sm text-eco-ink-muted">
              {isLogin
                ? 'Sign in to continue your sustainability journey.'
                : 'Start learning and earning eco-points today.'}
            </p>
          </div>

          <div className="bg-eco-surface border border-eco-border rounded-2xl p-6 sm:p-8 shadow-card">
            <AnimatePresence mode="wait">
              <motion.div
                key={isLogin ? 'login' : 'register'}
                initial={{ opacity: 0, x: isLogin ? -8 : 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: isLogin ? 8 : -8 }}
                transition={{ duration: 0.18 }}
              >
                {isLogin ? <LoginForm /> : <RegisterForm />}
              </motion.div>
            </AnimatePresence>

            <div className="my-6 relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-eco-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase tracking-wider">
                <span className="px-3 bg-eco-surface text-eco-ink-muted">
                  Or continue with
                </span>
              </div>
            </div>

            {googleError && (
              <div
                role="alert"
                className="mb-4 p-3 text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl"
              >
                {googleError}
              </div>
            )}

            <div className="flex flex-col items-center gap-2">
              {env.googleClientId ? (
                <GoogleLogin
                  onSuccess={async (credentialResponse) => {
                    setGoogleError('');
                    if (credentialResponse.credential) {
                      try {
                        await googleAuth(credentialResponse.credential);
                      } catch (err) {
                        setGoogleError(
                          err instanceof Error ? err.message : 'Google Sign-In failed'
                        );
                      }
                    }
                  }}
                  onError={() => setGoogleError('Google Sign-In failed. Please try again.')}
                  shape="rectangular"
                  theme="outline"
                />
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    setGoogleError(
                      'Google Sign-In is not configured. Add VITE_GOOGLE_CLIENT_ID to client/.env and GOOGLE_CLIENT_ID to server/.env.'
                    )
                  }
                  className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl border border-eco-border bg-white hover:bg-eco-canvas text-sm font-medium text-eco-ink transition-colors"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                    />
                  </svg>
                  Continue with Google
                </button>
              )}
            </div>

            <div className="mt-6 pt-5 border-t border-eco-border text-center">
              <button
                type="button"
                onClick={() => {
                  setGoogleError('');
                  setIsLogin((prev) => !prev);
                }}
                className="text-sm font-semibold text-eco-forest hover:text-eco-forest-dark transition-colors"
              >
                {isLogin
                  ? "Don't have an account? Sign up"
                  : 'Already have an account? Sign in'}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
