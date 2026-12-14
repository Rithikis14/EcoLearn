import React, { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button';

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(email, password);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to sign in');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div
          role="alert"
          className="p-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl"
        >
          {error}
        </div>
      )}
      <div>
        <label htmlFor="login-email" className="block text-sm font-medium text-eco-ink mb-1.5">
          Email address
        </label>
        <input
          id="login-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="block w-full rounded-xl border border-eco-border bg-eco-canvas/40 px-3.5 py-2.5 text-sm text-eco-ink placeholder:text-eco-ink-muted/60 focus:border-eco-forest focus:bg-white focus:outline-none focus:ring-2 focus:ring-eco-forest/20 transition-colors"
        />
      </div>
      <div>
        <label htmlFor="login-password" className="block text-sm font-medium text-eco-ink mb-1.5">
          Password
        </label>
        <input
          id="login-password"
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          className="block w-full rounded-xl border border-eco-border bg-eco-canvas/40 px-3.5 py-2.5 text-sm text-eco-ink placeholder:text-eco-ink-muted/60 focus:border-eco-forest focus:bg-white focus:outline-none focus:ring-2 focus:ring-eco-forest/20 transition-colors"
        />
      </div>
      <Button type="submit" disabled={submitting} className="w-full" size="md">
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Signing in...
          </>
        ) : (
          'Sign In'
        )}
      </Button>
    </form>
  );
}
