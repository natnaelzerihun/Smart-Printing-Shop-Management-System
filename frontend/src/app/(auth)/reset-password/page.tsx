/**
 * Reset password page — accepts token from email link.
 */

'use client';

import { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { authApi } from '@/lib/auth-api';
import { useToast } from '@/providers/toast-provider';

const schema = z.object({
  password: z.string().min(8).regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, { message: 'Passwords do not match', path: ['confirmPassword'] });

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token') || '';
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<{ password: string; confirmPassword: string }>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: { password: string }) => {
    if (!token) {
      toast({ title: 'Invalid link', description: 'Reset token is missing.', variant: 'destructive' });
      return;
    }
    setLoading(true);
    try {
      await authApi.resetPassword(token, data.password);
      toast({ title: 'Password reset!', description: 'You can now sign in with your new password.', variant: 'success' });
      router.push('/login');
    } catch {
      toast({ title: 'Error', description: 'Invalid or expired reset link.', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-2">Reset password</h1>
      <p className="text-white/50 mb-8">Enter your new password below.</p>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <Label htmlFor="password" className="text-white/80 mb-2 block">New Password</Label>
          <Input id="password" type="password" {...register('password')} error={errors.password?.message} />
        </div>
        <div>
          <Label htmlFor="confirmPassword" className="text-white/80 mb-2 block">Confirm Password</Label>
          <Input id="confirmPassword" type="password" {...register('confirmPassword')} error={errors.confirmPassword?.message} />
        </div>
        <Button type="submit" className="w-full" loading={loading}>Reset Password</Button>
      </form>
      <p className="mt-6 text-center text-sm text-white/50">
        <Link href="/login" className="text-primary hover:underline">Back to sign in</Link>
      </p>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="text-white/50">Loading...</div>}>
      <ResetPasswordForm />
    </Suspense>
  );
}
