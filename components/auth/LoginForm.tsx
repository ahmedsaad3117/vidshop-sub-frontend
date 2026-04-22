'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      router.push('/dashboard');
    } catch (e: any) {
      const message = e?.response?.data?.message;
      setError(Array.isArray(message) ? message.join(', ') : message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="mx-auto w-full max-w-md">
      <h1 className="mb-1 text-2xl font-semibold text-slate-900">Welcome Back</h1>
      <p className="mb-6 text-sm text-slate-500">Sign in to continue to your dashboard.</p>
      <form className="space-y-4" onSubmit={onSubmit}>
        {error ? <Alert type="error" message={error} /> : null}
        <Input label="Email" name="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <Input label="Password" name="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        <Button type="submit" className="w-full" isLoading={loading}>
          Log In
        </Button>
      </form>
      <p className="mt-4 text-sm text-slate-600">
        Don't have an account? <Link href="/signup" className="text-blue-600">Sign up</Link>
      </p>
    </Card>
  );
}
