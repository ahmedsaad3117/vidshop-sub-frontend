'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useMemo, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { CreditCard } from 'lucide-react';

export function SignupForm() {
  const [form, setForm] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    companyName: '',
    websiteUrl: '',
  });
  const [wantsPayment, setWantsPayment] = useState(false);
  const [selectedTier, setSelectedTier] = useState<'free' | 'starter' | 'pro' | 'enterprise'>('free');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const router = useRouter();

  const canSubmit = useMemo(() => {
    // More lenient URL validation - checks for domain pattern
    const hasValidDomain = /\w+\.\w+/.test(form.websiteUrl);
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
    
    return isValidEmail && 
           form.password.length >= 8 && 
           form.password === form.confirmPassword && 
           form.websiteUrl.trim().length > 0 &&
           hasValidDomain;
  }, [form]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');

    if (!canSubmit) {
      setError('Please fill all required fields: valid email, password (8+ chars), matching password confirmation, and website URL.');
      return;
    }

    setLoading(true);
    try {
      await signup({
        email: form.email,
        password: form.password,
        firstName: form.firstName || undefined,
        lastName: form.lastName || undefined,
        companyName: form.companyName || undefined,
        websiteUrl: form.websiteUrl,
      });
      
      // If user wants to add payment, navigate to payment page with selected tier
      if (wantsPayment && selectedTier !== 'free') {
        router.push(`/dashboard/subscription?upgrade=${selectedTier}`);
      } else {
        router.push('/dashboard');
      }
    } catch (e: any) {
      const message = e?.response?.data?.message;
      setError(Array.isArray(message) ? message.join(', ') : message || 'Could not create account');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="mx-auto w-full max-w-md">
      <h1 className="mb-1 text-2xl font-semibold text-slate-900">Create Your Account</h1>
      <p className="mb-6 text-sm text-slate-500">Start creating product videos in minutes.</p>
      <form className="space-y-4" onSubmit={onSubmit}>
        {error ? <Alert type="error" message={error} /> : null}
        <Input label="Email" name="email" type="email" required value={form.email} onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))} />
        
        <div>
          <Input label="Password" name="password" type="password" required value={form.password} onChange={(e) => setForm((s) => ({ ...s, password: e.target.value }))} />
          {form.password && form.password.length < 8 && (
            <p className="mt-1 text-xs text-amber-600">Password must be at least 8 characters</p>
          )}
        </div>
        
        <div>
          <Input label="Confirm Password" name="confirmPassword" type="password" required value={form.confirmPassword} onChange={(e) => setForm((s) => ({ ...s, confirmPassword: e.target.value }))} />
          {form.confirmPassword && form.password !== form.confirmPassword && (
            <p className="mt-1 text-xs text-red-600">Passwords do not match</p>
          )}
        </div>
        
        <Input label="First Name (optional)" name="firstName" value={form.firstName} onChange={(e) => setForm((s) => ({ ...s, firstName: e.target.value }))} />
        <Input label="Last Name (optional)" name="lastName" value={form.lastName} onChange={(e) => setForm((s) => ({ ...s, lastName: e.target.value }))} />
        <Input label="Company Name (optional)" name="companyName" value={form.companyName} onChange={(e) => setForm((s) => ({ ...s, companyName: e.target.value }))} />
        
        <div>
          <Input 
            label="Website URL" 
            name="websiteUrl" 
            type="text" 
            placeholder="example.com or https://example.com" 
            required 
            value={form.websiteUrl} 
            onChange={(e) => setForm((s) => ({ ...s, websiteUrl: e.target.value }))} 
          />
          {form.websiteUrl && !/\w+\.\w+/.test(form.websiteUrl) && (
            <p className="mt-1 text-xs text-amber-600">Please enter a valid domain (e.g., example.com)</p>
          )}
        </div>
        
        {/* Payment Option */}
        <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <label className="flex cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              checked={wantsPayment}
              onChange={(e) => setWantsPayment(e.target.checked)}
              className="h-5 w-5 rounded border-slate-300 text-brand-600 focus:ring-2 focus:ring-brand-500"
            />
            <div className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-brand-600" />
              <span className="font-medium text-slate-900">Add payment method & upgrade plan</span>
            </div>
          </label>
          
          {wantsPayment && (
            <div className="ml-8 space-y-2">
              <p className="text-sm text-slate-600 mb-3">Choose your plan:</p>
              <label className="flex cursor-pointer items-start gap-3 rounded-md border border-slate-200 bg-white p-3 hover:border-brand-400 hover:bg-brand-50 transition-colors">
                <input
                  type="radio"
                  name="tier"
                  value="starter"
                  checked={selectedTier === 'starter'}
                  onChange={(e) => setSelectedTier(e.target.value as any)}
                  className="mt-1 h-4 w-4 border-slate-300 text-brand-600 focus:ring-2 focus:ring-brand-500"
                />
                <div className="flex-1">
                  <div className="font-semibold text-slate-900">Starter - $19/month</div>
                  <div className="text-sm text-slate-600">20 videos/month • All templates</div>
                </div>
              </label>
              
              <label className="flex cursor-pointer items-start gap-3 rounded-md border-2 border-purple-500 bg-purple-50 p-3 hover:bg-purple-100 transition-colors">
                <input
                  type="radio"
                  name="tier"
                  value="pro"
                  checked={selectedTier === 'pro'}
                  onChange={(e) => setSelectedTier(e.target.value as any)}
                  className="mt-1 h-4 w-4 border-slate-300 text-brand-600 focus:ring-2 focus:ring-brand-500"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-900">Pro - $49/month</span>
                    <span className="rounded-full bg-purple-500 px-2 py-0.5 text-xs font-semibold text-white">Popular</span>
                  </div>
                  <div className="text-sm text-slate-600">100 videos/month • Custom prompts • Priority support</div>
                </div>
              </label>
              
              <label className="flex cursor-pointer items-start gap-3 rounded-md border border-slate-200 bg-white p-3 hover:border-brand-400 hover:bg-brand-50 transition-colors">
                <input
                  type="radio"
                  name="tier"
                  value="enterprise"
                  checked={selectedTier === 'enterprise'}
                  onChange={(e) => setSelectedTier(e.target.value as any)}
                  className="mt-1 h-4 w-4 border-slate-300 text-brand-600 focus:ring-2 focus:ring-brand-500"
                />
                <div className="flex-1">
                  <div className="font-semibold text-slate-900">Enterprise - $149/month</div>
                  <div className="text-sm text-slate-600">Unlimited videos • Priority processing • Dedicated support</div>
                </div>
              </label>
            </div>
          )}
        </div>
        
        <Button type="submit" className="w-full" isLoading={loading} disabled={!canSubmit}>
          {wantsPayment ? `Sign Up & Continue to Payment` : 'Sign Up Free'}
        </Button>
      </form>
      <p className="mt-4 text-sm text-slate-600">
        Already have an account? <Link href="/login" className="text-blue-600">Log in</Link>
      </p>
    </Card>
  );
}
