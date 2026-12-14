import React, { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button';

export function RegisterForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { register } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await register(name, email, password);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create account');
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
        <label htmlFor="register-name" className="block text-sm font-medium text-eco-ink mb-1.5">
          Full name
        </label>
        <input
          id="register-name"
          type="text"
          required
          minLength={2}
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ada Lovelace"
          className="block w-full rounded-xl border border-eco-border bg-eco-canvas/40 px-3.5 py-2.5 text-sm text-eco-ink placeholder:text-eco-ink-muted/60 focus:border-eco-forest focus:bg-white focus:outline-none focus:ring-2 focus:ring-eco-forest/20 transition-colors"
        />
      </div>
      <div>
        <label htmlFor="register-email" className="block text-sm font-medium text-eco-ink mb-1.5">
          Email address
        </label>
        <input
          id="register-email"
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
        <label htmlFor="register-password" className="block text-sm font-medium text-eco-ink mb-1.5">
          Password
        </label>
        <input
          id="register-password"
          type="password"
          required
          minLength={6}
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Minimum 6 characters"
          className="block w-full rounded-xl border border-eco-border bg-eco-canvas/40 px-3.5 py-2.5 text-sm text-eco-ink placeholder:text-eco-ink-muted/60 focus:border-eco-forest focus:bg-white focus:outline-none focus:ring-2 focus:ring-eco-forest/20 transition-colors"
        />
      </div>
      <Button type="submit" disabled={submitting} className="w-full" size="md">
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Creating account...
          </>
        ) : (
          'Create Account'
        )}
      </Button>
    </form>
  );
}
