'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Link from 'next/link';
import { useMutation } from '@tanstack/react-query';
import { apiClient } from '@/lib/axios';

const signupSchema = z.object({
  firstName: z.string().min(2, { message: 'First name is required' }),
  lastName: z.string().min(2, { message: 'Last name is required' }),
  email: z.string().email({ message: 'Valid email is required' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
});

type SignupForm = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const router = useRouter();
  const [errorMsg, setErrorMsg] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupForm>({
    resolver: zodResolver(signupSchema),
  });

  const signupMutation = useMutation({
    mutationFn: async (data: SignupForm) => {
      const response = await apiClient.post('/auth/signup', data);
      return response.data;
    },
    onSuccess: (data) => {
      localStorage.setItem('token', data.access_token);
      router.push('/dashboard');
    },
    onError: (err: any) => {
      const message = err.response?.data?.message || 'Failed to create account. Please try again.';
      setErrorMsg(Array.isArray(message) ? message[0] : message);
    },
  });

  const onSubmit = (data: SignupForm) => {
    setErrorMsg('');
    signupMutation.mutate(data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 py-12">
      <div className="w-full max-w-[480px] bg-card rounded-2xl shadow-ambient p-10 flex flex-col gap-6 animate-in fade-in zoom-in-95 duration-500">
        <div className="text-center space-y-2">
          <h1 className="font-manrope text-2xl font-bold text-foreground tracking-tight">Create an account</h1>
          <p className="text-sm text-foreground-muted">Join Ledgerly to start tracking your finances</p>
        </div>

        {errorMsg && (
          <div className="bg-red-50 text-red-600 text-sm p-3 rounded-xl text-center">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground tracking-tight">First Name</label>
              <input
                type="text"
                {...register('firstName')}
                className="w-full bg-surface px-4 py-3 rounded-xl text-foreground text-sm outline-none transition-all duration-300 focus:bg-white focus:ring-2 focus:ring-primary/20 placeholder:text-foreground-muted/50"
                placeholder="Jane"
              />
              {errors.firstName && <span className="text-red-500 text-xs">{errors.firstName.message}</span>}
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground tracking-tight">Last Name</label>
              <input
                type="text"
                {...register('lastName')}
                className="w-full bg-surface px-4 py-3 rounded-xl text-foreground text-sm outline-none transition-all duration-300 focus:bg-white focus:ring-2 focus:ring-primary/20 placeholder:text-foreground-muted/50"
                placeholder="Doe"
              />
              {errors.lastName && <span className="text-red-500 text-xs">{errors.lastName.message}</span>}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground tracking-tight">Email Address</label>
            <input
              type="email"
              {...register('email')}
              className="w-full bg-surface px-4 py-3 rounded-xl text-foreground text-sm outline-none transition-all duration-300 focus:bg-white focus:ring-2 focus:ring-primary/20 placeholder:text-foreground-muted/50"
              placeholder="you@domain.com"
            />
            {errors.email && <span className="text-red-500 text-xs">{errors.email.message}</span>}
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground tracking-tight">Password</label>
            <input
              type="password"
              {...register('password')}
              className="w-full bg-surface px-4 py-3 rounded-xl text-foreground text-sm outline-none transition-all duration-300 focus:bg-white focus:ring-2 focus:ring-primary/20 placeholder:text-foreground-muted/50"
              placeholder="••••••••"
            />
            {errors.password && <span className="text-red-500 text-xs">{errors.password.message}</span>}
          </div>

          <button
            type="submit"
            disabled={signupMutation.isPending}
            className="w-full bg-primary hover:bg-primary-dim text-white py-3 rounded-xl text-sm font-medium transition-all duration-300 mt-2 shadow-lg shadow-primary/20 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {signupMutation.isPending ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <div className="text-center mt-2">
          <span className="text-sm text-foreground-muted">Already have an account? </span>
          <Link href="/login" className="text-sm text-primary font-medium hover:text-foreground transition-colors">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
