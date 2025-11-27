'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase/client';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';

export default function SignUpPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    userName: '',
    fullName: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      setLoading(false);
      return;
    }

    try {
      // Sign up with Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
      });

      if (authError) {
        setError(authError.message);
        setLoading(false);
        return;
      }

      if (authData.user) {
        // Create profile in profiles table
        const { error: profileError } = await (supabase.from('profiles') as any)
          .insert({
            id: authData.user.id,
            user_name: formData.userName,
            full_name: formData.fullName || null,
          });

        if (profileError) {
          console.error('Error creating profile:', profileError);
          // Don't fail the signup if profile creation fails - user can update later
        }

        // Redirect to dashboard
        router.push('/dashboard');
        router.refresh();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred during sign up');
    } finally {
      setLoading(false);
    }
  };

  const handleSignUpWithGoogle = async () => {
    try {
      setError(null);
      setLoading(true);
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: typeof window !== 'undefined' ? `${window.location.origin}/dashboard` : undefined,
        },
      });
      if (error) {
        setError(error.message);
        setLoading(false);
      }
      // Successful call will redirect to Google
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to start Google sign-up');
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-amber-50 via-orange-100 to-rose-100 flex items-center justify-center px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-600 to-rose-600 shadow ring-2 ring-white/40">
              <span className="text-2xl font-bold text-white">R</span>
            </div>
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-700 to-rose-700">RecipeShare</span>
          </Link>
          <h1 className="text-3xl font-semibold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-orange-600 via-rose-600 to-red-600">Create your account</h1>
          <p className="mt-2 text-sm text-gray-600">Join our community of home cooks</p>
        </div>
        <Card className="backdrop-blur-md bg-white/60 border-white/40 shadow-xl">
          <CardHeader className="pb-0">
            <CardTitle className="text-lg font-medium text-gray-800">Sign Up</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            {/* OAuth first */}
            <div className="space-y-3 mb-6">
              <Button type="button" onClick={handleSignUpWithGoogle} disabled={loading} variant="outline" className="w-full h-11 bg-white/70 backdrop-blur hover:bg-white">
                <span className="mr-2 inline-flex h-4 w-4 items-center justify-center">🟠</span>
                Continue with Google
              </Button>
              <div className="relative text-center">
                <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-t border-orange-200" aria-hidden="true" />
                <span className="relative bg-white/70 px-3 text-[10px] text-gray-500">or sign up with email</span>
              </div>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="rounded-lg bg-red-50 border border-red-200 p-4">
                  <p className="text-sm text-red-800">{error}</p>
                </div>
              )}
              <div className="space-y-2">
                <label htmlFor="userName" className="block text-xs font-semibold tracking-wide uppercase text-orange-700">Username *</label>
                <Input id="userName" name="userName" type="text" required value={formData.userName} onChange={handleChange} placeholder="Choose a username" />
              </div>
              <div className="space-y-2">
                <label htmlFor="fullName" className="block text-xs font-semibold tracking-wide uppercase text-orange-700">Full Name</label>
                <Input id="fullName" name="fullName" type="text" value={formData.fullName} onChange={handleChange} placeholder="Your full name (optional)" />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="block text-xs font-semibold tracking-wide uppercase text-orange-700">Email *</label>
                <Input id="email" name="email" type="email" required value={formData.email} onChange={handleChange} placeholder="you@email.com" />
              </div>
              <div className="space-y-2">
                <label htmlFor="password" className="block text-xs font-semibold tracking-wide uppercase text-orange-700">Password *</label>
                <Input id="password" name="password" type="password" required value={formData.password} onChange={handleChange} placeholder="At least 6 characters" minLength={6} />
              </div>
              <div className="space-y-2">
                <label htmlFor="confirmPassword" className="block text-xs font-semibold tracking-wide uppercase text-orange-700">Confirm Password *</label>
                <Input id="confirmPassword" name="confirmPassword" type="password" required value={formData.confirmPassword} onChange={handleChange} placeholder="Confirm your password" minLength={6} />
              </div>
              <Button type="submit" disabled={loading} className="w-full h-11 bg-gradient-to-r from-orange-600 to-rose-600 hover:from-orange-500 hover:to-rose-500 disabled:opacity-50">
                {loading ? 'Creating account...' : 'Sign Up'}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="pt-4 flex justify-center">
            <p className="text-xs text-gray-600">
              Already have an account?{' '}
              <Link href="/auth/signin" className="font-semibold text-orange-700 hover:text-orange-600">Sign in</Link>
            </p>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
}

