'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/axios';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Building2, Wallet, CreditCard, Landmark, Plus } from 'lucide-react';

const accountSchema = z.object({
  name: z.string().min(2, "Account name is required"),
  type: z.enum(['CASH', 'BANK', 'CREDIT', 'INVESTMENT']),
  initialBalance: z.number().optional().default(0),
});
type AccountForm = z.infer<typeof accountSchema>;

export default function AccountsPage() {
  const queryClient = useQueryClient();
  const [isAdding, setIsAdding] = useState(false);

  // Fetch Accounts
  const { data: accounts, isLoading } = useQuery({
    queryKey: ['accounts'],
    queryFn: async () => {
      const res = await apiClient.get('/accounts');
      return res.data;
    }
  });

  // Form Setup
  const { register, handleSubmit, reset, formState: { errors } } = useForm<AccountForm>({
    resolver: zodResolver(accountSchema),
  });

  // Create Mutation
  const createMutation = useMutation({
    mutationFn: async (data: AccountForm) => {
      const res = await apiClient.post('/accounts', data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['accounts'] });
      setIsAdding(false);
      reset();
    }
  });

  const getIcon = (type: string) => {
    switch (type) {
      case 'BANK': return <Building2 size={20} className="text-blue-500" />;
      case 'CASH': return <Wallet size={20} className="text-secondary" />;
      case 'CREDIT': return <CreditCard size={20} className="text-purple-500" />;
      case 'INVESTMENT': return <Landmark size={20} className="text-orange-500" />;
      default: return <Wallet size={20} />;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
      <div className="flex justify-between items-end">
        <div className="space-y-1">
          <h1 className="font-manrope text-2xl font-bold text-foreground">Accounts</h1>
          <p className="text-sm text-foreground-muted">Manage your wallets and bank accounts</p>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center gap-2 bg-primary hover:bg-primary-dim text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-all shadow-md shadow-primary/20"
        >
          <Plus size={18} />
          Add Account
        </button>
      </div>

      {isAdding && (
         <div className="bg-card p-6 rounded-2xl shadow-ambient mb-6">
            <h2 className="font-manrope text-lg font-bold mb-4">Create New Account</h2>
            <form onSubmit={handleSubmit((data) => createMutation.mutate(data))} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
               <div className="flex flex-col gap-1.5 md:col-span-1">
                  <label className="text-xs font-semibold text-foreground-muted uppercase tracking-wider">Account Name</label>
                  <input type="text" {...register('name')} className="bg-surface px-4 py-2.5 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20" placeholder="Main Checking" />
                  {errors.name && <span className="text-red-500 text-xs">{errors.name.message}</span>}
               </div>

               <div className="flex flex-col gap-1.5 md:col-span-1">
                  <label className="text-xs font-semibold text-foreground-muted uppercase tracking-wider">Type</label>
                  <select {...register('type')} className="bg-surface px-4 py-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer appearance-none">
                     <option value="BANK">Bank</option>
                     <option value="CASH">Cash</option>
                     <option value="CREDIT">Credit Card</option>
                     <option value="INVESTMENT">Investment</option>
                  </select>
               </div>

               <div className="flex flex-col gap-1.5 md:col-span-1">
                  <label className="text-xs font-semibold text-foreground-muted uppercase tracking-wider">Initial Balance</label>
                  <input type="number" step="0.01" {...register('initialBalance', { valueAsNumber: true })} className="bg-surface px-4 py-2.5 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20" placeholder="0.00" />
               </div>

               <div className="md:col-span-1 flex items-end h-[68px]">
                 <button type="submit" disabled={createMutation.isPending} className="w-full bg-secondary hover:bg-emerald-600 text-white py-2.5 rounded-xl text-sm font-medium transition-all disabled:opacity-50">
                    {createMutation.isPending ? 'Saving...' : 'Save Account'}
                 </button>
               </div>
            </form>
         </div>
      )}

      {isLoading ? (
        <div className="text-sm text-foreground-muted">Loading accounts...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {accounts?.map((acc: any) => (
            <div key={acc.id} className="bg-card p-6 rounded-2xl shadow-ambient flex flex-col gap-4 border border-transparent hover:border-surface transition-all">
               <div className="flex items-center justify-between">
                 <div className="flex items-center gap-3">
                   <div className="p-2.5 rounded-xl bg-surface">
                     {getIcon(acc.type)}
                   </div>
                   <div>
                     <h3 className="font-semibold text-foreground">{acc.name}</h3>
                     <span className="text-xs font-medium text-foreground-muted uppercase tracking-wider">{acc.type}</span>
                   </div>
                 </div>
               </div>
               
               <div className="mt-2">
                  <div className="text-sm text-foreground-muted mb-1">Current Balance</div>
                  <div className="text-2xl font-manrope font-bold text-foreground">
                    ${Number(acc.balance).toFixed(2)}
                  </div>
               </div>
            </div>
          ))}

          {accounts?.length === 0 && !isAdding && (
            <div className="col-span-3 text-center py-12 text-foreground-muted">
               <p>No accounts created yet. Click "Add Account" to get started.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
