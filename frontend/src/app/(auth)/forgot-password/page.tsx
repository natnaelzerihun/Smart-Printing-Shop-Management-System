/**
 * Forgot password page.
 */

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { authApi } from '@/lib/auth-api';
import { useToast } from '@/providers/toast-provider';

const schema = z.object({ email: z.string().email('Invalid email address') });

export default function ForgotPasswordPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<{ email: string }>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: { email: string }) => {
    setLoading(true);
    try {
      await authApi.forgotPassword(data.email);
      setSent(true);
      toast({ title: 'Email sent', description: 'Check your inbox for reset instructions.', variant: 'success' });
    } catch {
      setSent(true);
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="text-center">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
          <Mail className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-2xl font-bold text-white mb-2">Check your email</h1>
        <p className="text-white/50 mb-8">If an account exists, we&apos;ve sent password reset instructions.</p>
        <Link href="/login"><Button variant="outline" className="border-white/20 text-white">Back to Sign In</Button></Link>
      </div>
    );
  }

  return (
    <div>
      <Link href="/login" className="inline-flex items-center gap-1 text-sm text-white/50 hover:text-white mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to sign in
      </Link>
      <h1 className="text-2xl font-bold text-white mb-2">Forgot password?</h1>
      <p className="text-white/50 mb-8">Enter your email and we&apos;ll send reset instructions.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <Label htmlFor="email" className="text-white/80 mb-2 block">Email</Label>
          <Input id="email" type="email" placeholder="owner@printflow.com" {...register('email')} error={errors.email?.message} />
        </div>
        <Button type="submit" className="w-full" loading={loading}>Send Reset Link</Button>
      </form>
    </div>
  );
}
