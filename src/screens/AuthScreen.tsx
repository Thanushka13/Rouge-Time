import { useState } from 'react';
import { ArrowLeft, Loader2, Lock, Mail, User } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

interface AuthScreenProps {
  onBack: () => void;
}

export default function AuthScreen({ onBack }: AuthScreenProps) {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const switchMode = (next: 'signin' | 'signup') => {
    setMode(next);
    setError(null);
    setNotice(null);
  };

  const submit = async () => {
    setError(null);
    setNotice(null);

    if (!email.trim() || !password) {
      setError('Please enter your email and a password.');
      return;
    }
    if (mode === 'signup' && !name.trim()) {
      setError('Please tell us your name.');
      return;
    }
    if (password.length < 6) {
      setError('Your password must be at least 6 characters.');
      return;
    }

    setBusy(true);
    const failure =
      mode === 'signin'
        ? await signIn(email.trim(), password)
        : await signUp(email.trim(), password, name.trim());
    setBusy(false);

    if (failure) {
      setError(failure);
    } else if (mode === 'signup') {
      setNotice('Account created! You are now signed in.');
    }
  };

  return (
    <div className="flex min-h-full flex-col px-6 pb-10 pt-6">
      <button
        onClick={onBack}
        aria-label="Go back"
        className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100 text-neutral-950 transition-transform active:scale-90"
      >
        <ArrowLeft size={17} />
      </button>

      <div className="mt-8">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-600 text-white">
          <Lock size={20} />
        </span>
        <h1 className="mt-5 text-2xl font-semibold tracking-tight text-neutral-950">
          {mode === 'signin' ? 'Welcome back' : 'Create your account'}
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-neutral-500">
          {mode === 'signin'
            ? 'Sign in to see your orders and saved addresses.'
            : 'Save your shipping details and keep your order history in one place.'}
        </p>
      </div>

      <div className="mt-8 space-y-3">
        {mode === 'signup' && (
          <label className="relative block">
            <User size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              autoComplete="name"
              className="w-full rounded-2xl border border-neutral-200 bg-white py-3.5 pl-11 pr-4 text-sm text-neutral-950 outline-none placeholder:text-neutral-400 focus:border-red-600"
            />
          </label>
        )}
        <label className="relative block">
          <Mail size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            type="email"
            autoComplete="email"
            className="w-full rounded-2xl border border-neutral-200 bg-white py-3.5 pl-11 pr-4 text-sm text-neutral-950 outline-none placeholder:text-neutral-400 focus:border-red-600"
          />
        </label>
        <label className="relative block">
          <Lock size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={mode === 'signup' ? 'Password (6+ characters)' : 'Password'}
            type="password"
            autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
            className="w-full rounded-2xl border border-neutral-200 bg-white py-3.5 pl-11 pr-4 text-sm text-neutral-950 outline-none placeholder:text-neutral-400 focus:border-red-600"
          />
        </label>
      </div>

      {error && <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      {notice && (
        <p className="mt-4 rounded-xl bg-green-50 px-4 py-3 text-sm text-green-700">{notice}</p>
      )}

      <button
        onClick={submit}
        disabled={busy}
        className="mt-6 flex items-center justify-center gap-2 rounded-full bg-red-600 py-4 text-sm font-semibold text-white transition-colors hover:bg-red-700 disabled:opacity-60"
      >
        {busy && <Loader2 size={16} className="animate-spin" />}
        {mode === 'signin' ? 'Sign in' : 'Create account'}
      </button>

      <p className="mt-6 text-center text-sm text-neutral-500">
        {mode === 'signin' ? (
          <>
            New to RougeTime?{' '}
            <button onClick={() => switchMode('signup')} className="font-semibold text-red-700">
              Create an account
            </button>
          </>
        ) : (
          <>
            Already have an account?{' '}
            <button onClick={() => switchMode('signin')} className="font-semibold text-red-700">
              Sign in
            </button>
          </>
        )}
      </p>

      <p className="mt-auto pt-10 text-center text-xs leading-relaxed text-neutral-400">
        You can also check out as a guest — an account simply keeps your
        addresses and orders handy.
      </p>
    </div>
  );
}
