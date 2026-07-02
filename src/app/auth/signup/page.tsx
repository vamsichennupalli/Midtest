'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { supabase } from '@/lib/supabase';

type Role = 'student' | 'instructor';

export default function SignupPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Role>('student');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    console.log('🔵 [Signup] handleSignup CALLED');
    alert('DEBUG: handleSignup is running!');
    setError(null);
    setLoading(true);

    try {
      console.log('🔵 [Signup] Attempting signUp with email:', email, '| password length:', password.length);

      console.log('Email being sent to Supabase:', email, 'Type:', typeof email, 'Length:', email.length);
      const { data, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName, role },
        },
      });

      console.log('🔵 [Signup] supabase.auth.signUp response — data:', data, '| error:', authError);

      if (authError) {
        console.error('🔴 [Signup] Auth error:', authError);
        alert(`DEBUG: Auth error — ${authError.message}`);
        setError(authError.message);
        setLoading(false);
        return;
      }

      if (data.user) {
        console.log('🔵 [Signup] User created, inserting profile for id:', data.user.id);
        const { error: profileError } = await supabase.from('profiles').insert({
          id: data.user.id,
          email,
          full_name: fullName,
        });

        console.log('🔵 [Signup] Profile insert error:', profileError);

        if (profileError && profileError.code !== '23505') {
          console.error('🔴 [Signup] Profile insert failed:', profileError);
          alert(`DEBUG: Profile insert failed — ${profileError.message}`);
          setError('Account created but profile setup failed. Please contact support.');
          setLoading(false);
          return;
        }
      } else {
        console.warn('🟡 [Signup] No user in response — data.user is null/undefined:', data);
        alert('DEBUG: signUp returned no user and no error. Check Supabase email confirmation settings.');
      }

      console.log('🟢 [Signup] Success — setting success state');
      setSuccess(true);
      setLoading(false);
    } catch (err) {
      console.error('🔴 [Signup] Unexpected exception:', err);
      alert(`DEBUG: Unexpected exception — ${err instanceof Error ? err.message : String(err)}`);
      setError('An unexpected error occurred. Check the console for details.');
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md text-center">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Account created!</h2>
          <p className="text-gray-500 text-sm mb-6">
            Check your email to confirm your address, then log in to start learning.
          </p>
          <Button variant="primary" size="lg" href="/auth/login">
            Go to Login
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600 to-accent-500 flex items-center justify-center">
              <span className="text-white font-bold">M</span>
            </div>
            <span className="text-2xl font-bold text-gray-900">
              Medhi<span className="text-primary-600">fy</span>
            </span>
          </Link>
          <h1 className="mt-6 text-2xl font-bold text-gray-900">Start your AI journey</h1>
          <p className="text-gray-500 mt-1 text-sm">Create your free account — no credit card needed</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          {/* Toggle */}
          <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
            <Link
              href="/auth/login"
              className="flex-1 py-2 text-sm font-semibold rounded-lg text-gray-500 text-center"
            >
              Log In
            </Link>
            <span className="flex-1 py-2 text-sm font-semibold rounded-lg bg-white text-gray-900 shadow-sm text-center">
              Sign Up
            </span>
          </div>

          {error && (
            <div className="mb-4 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Arjun Sharma"
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                minLength={6}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-transparent transition-all"
              />
            </div>

            {/* Role selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">I want to join as</label>
              <div className="grid grid-cols-2 gap-3">
                {(['student', 'instructor'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`flex flex-col items-center gap-1.5 py-3 px-4 rounded-xl border-2 text-sm font-semibold transition-all ${
                      role === r
                        ? 'border-primary-600 bg-primary-50 text-primary-700'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    <span className="text-lg">{r === 'student' ? '🎓' : '🏫'}</span>
                    <span className="capitalize">{r}</span>
                  </button>
                ))}
              </div>
            </div>

            <Button
              variant="primary"
              size="lg"
              fullWidth
              type="submit"
              disabled={loading}
              onClick={() => {
                console.log('Button clicked!');
                handleSignup({ preventDefault: () => {} } as unknown as React.FormEvent);
              }}
            >
              {loading ? 'Creating account…' : 'Create Free Account'}
            </Button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400">or continue with</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Social */}
          <div className="grid grid-cols-2 gap-3">
            {['🔵 Google', '⬛ GitHub'].map((social) => (
              <button
                key={social}
                type="button"
                className="flex items-center justify-center gap-2 border border-gray-200 rounded-xl py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                {social}
              </button>
            ))}
          </div>
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          By signing up, you agree to our{' '}
          <Link href="/terms" className="text-primary-600">Terms of Service</Link>
          {' '}and{' '}
          <Link href="/privacy" className="text-primary-600">Privacy Policy</Link>
        </p>
      </div>
    </div>
  );
}
