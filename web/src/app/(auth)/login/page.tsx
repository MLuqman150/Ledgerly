'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Link from 'next/link';
import { useMutation } from '@tanstack/react-query';
import { apiClient } from '@/lib/axios';

const loginSchema = z.object({
  email: z.string().email({ message: 'Valid email is required' }),
  password: z.string().min(6, { message: 'Password is required' }),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const [errorMsg, setErrorMsg] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const loginMutation = useMutation({
    mutationFn: async (data: LoginForm) => {
      const response = await apiClient.post('/auth/login', data);
      return response.data;
    },
    onSuccess: (data) => {
      localStorage.setItem('token', data.access_token);
      router.push('/dashboard');
    },
    onError: () => {
      setErrorMsg('Invalid email or password. Please try again.');
    },
  });

  const onSubmit = (data: LoginForm) => {
    setErrorMsg('');
    loginMutation.mutate(data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-[420px] bg-card rounded-2xl shadow-ambient p-10 flex flex-col gap-6 animate-in fade-in zoom-in-95 duration-500">
        <div className="text-center space-y-2">
          <h1 className="font-manrope text-2xl font-bold text-foreground tracking-tight">Welcome back</h1>
          <p className="text-sm text-foreground-muted">Enter your credentials to access Ledgerly</p>
        </div>

        {errorMsg && (
          <div className="bg-red-50 text-red-600 text-sm p-3 rounded-xl text-center">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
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
            disabled={loginMutation.isPending}
            className="w-full bg-primary hover:bg-primary-dim text-white py-3 rounded-xl text-sm font-medium transition-all duration-300 mt-2 shadow-lg shadow-primary/20 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loginMutation.isPending ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>

        <div className="text-center mt-2">
          <span className="text-sm text-foreground-muted">New to Ledgerly? </span>
          <Link href="/signup" className="text-sm text-primary font-medium hover:text-foreground transition-colors">
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
}
