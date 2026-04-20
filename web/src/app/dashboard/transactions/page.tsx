'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/axios';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Plus, ArrowDownRight, ArrowUpRight, ArrowLeftRight, Trash2 } from 'lucide-react';
import { format } from 'date-fns';

const transactionSchema = z.object({
  accountId: z.string().uuid("Please select an account"),
  categoryId: z.string().uuid("Please select a category").optional().or(z.literal('')),
  amount: z.number().min(0.01, "Amount must be positive"),
  type: z.enum(['INCOME', 'EXPENSE', 'RECEIVABLE', 'PAYABLE']),
  description: z.string().optional(),
  date: z.string().optional()
});
type TransactionForm = z.infer<typeof transactionSchema>;

export default function TransactionsPage() {
  const queryClient = useQueryClient();
  const [isAdding, setIsAdding] = useState(false);

  // Data Fetching
  const { data: accounts } = useQuery({ queryKey: ['accounts'], queryFn: async () => (await apiClient.get('/accounts')).data });
  const { data: categories } = useQuery({ queryKey: ['categories'], queryFn: async () => (await apiClient.get('/categories')).data });
  const { data: txData, isLoading } = useQuery({ 
    queryKey: ['transactions'], 
    queryFn: async () => (await apiClient.get('/transactions')).data 
  });

  const transactions = txData?.data || [];

  // Form
  const { register, handleSubmit, reset, formState: { errors } } = useForm<TransactionForm>({
    resolver: zodResolver(transactionSchema),
    defaultValues: { type: 'EXPENSE', date: new Date().toISOString().substring(0, 10) }
  });

  const createMutation = useMutation({
    mutationFn: async (data: TransactionForm) => {
      // transform empty category string to undefined
      const payload = { ...data, categoryId: data.categoryId || undefined };
      return (await apiClient.post('/transactions', payload)).data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
      queryClient.invalidateQueries({ queryKey: ['accounts'] }); // balance updated
      setIsAdding(false);
      reset();
    }
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => (await apiClient.delete(`/transactions/${id}`)).data,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
      queryClient.invalidateQueries({ queryKey: ['accounts'] });
    }
  });

  const getIcon = (type: string) => {
    switch (type) {
      case 'INCOME': return <ArrowUpRight className="text-secondary" size={18} />;
      case 'EXPENSE': return <ArrowDownRight className="text-red-500" size={18} />;
      default: return <ArrowLeftRight className="text-primary" size={18} />;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
      <div className="flex justify-between items-end">
        <div className="space-y-1">
          <h1 className="font-manrope text-2xl font-bold text-foreground">Transactions</h1>
          <p className="text-sm text-foreground-muted">View and manage your financial ledgers</p>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center gap-2 bg-secondary hover:bg-emerald-600 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-all shadow-md shadow-emerald-500/20"
        >
          <Plus size={18} />
          New Transaction
        </button>
      </div>

      {isAdding && (
        <div className="bg-card p-6 rounded-2xl shadow-ambient mb-6 border border-surface">
          <h2 className="font-manrope text-lg font-bold mb-4">Record Transaction</h2>
          <form onSubmit={handleSubmit((data) => createMutation.mutate(data))} className="grid grid-cols-1 md:grid-cols-3 gap-5">
            
            <div className="flex flex-col gap-1.5 md:col-span-1">
              <label className="text-xs font-semibold text-foreground-muted uppercase tracking-wider">Type</label>
              <select {...register('type')} className="bg-surface px-4 py-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20">
                <option value="EXPENSE">Expense</option>
                <option value="INCOME">Income</option>
                <option value="RECEIVABLE">Receivable</option>
                <option value="PAYABLE">Payable</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5 md:col-span-1">
              <label className="text-xs font-semibold text-foreground-muted uppercase tracking-wider">Amount</label>
              <input type="number" step="0.01" {...register('amount', { valueAsNumber: true })} className="bg-surface px-4 py-2.5 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20" placeholder="0.00" />
              {errors.amount && <span className="text-red-500 text-xs">{errors.amount.message}</span>}
            </div>

            <div className="flex flex-col gap-1.5 md:col-span-1">
              <label className="text-xs font-semibold text-foreground-muted uppercase tracking-wider">Date</label>
              <input type="date" {...register('date')} className="bg-surface px-4 py-2.5 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20" />
            </div>

            <div className="flex flex-col gap-1.5 md:col-span-1">
              <label className="text-xs font-semibold text-foreground-muted uppercase tracking-wider">Account</label>
              <select {...register('accountId')} className="bg-surface px-4 py-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20">
                <option value="">Select Account</option>
                {accounts?.map((acc: any) => (
                  <option key={acc.id} value={acc.id}>{acc.name} (${Number(acc.balance).toFixed(2)})</option>
                ))}
              </select>
              {errors.accountId && <span className="text-red-500 text-xs">{errors.accountId.message}</span>}
            </div>

            <div className="flex flex-col gap-1.5 md:col-span-1">
              <label className="text-xs font-semibold text-foreground-muted uppercase tracking-wider">Category (Optional)</label>
              <select {...register('categoryId')} className="bg-surface px-4 py-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20">
                <option value="">No Category</option>
                {categories?.map((cat: any) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5 md:col-span-1">
              <label className="text-xs font-semibold text-foreground-muted uppercase tracking-wider">Description</label>
              <input type="text" {...register('description')} className="bg-surface px-4 py-2.5 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20" placeholder="e.g. Groceries" />
            </div>

            <div className="md:col-span-3 flex justify-end gap-3 mt-2">
               <button type="button" onClick={() => setIsAdding(false)} className="px-5 py-2.5 text-sm font-medium text-foreground-muted hover:bg-surface rounded-xl transition-all">Cancel</button>
               <button type="submit" disabled={createMutation.isPending} className="bg-primary hover:bg-primary-dim text-white px-8 py-2.5 rounded-xl text-sm font-medium transition-all shadow-md shadow-primary/20 disabled:opacity-50">
                 {createMutation.isPending ? 'Saving...' : 'Save Transaction'}
               </button>
            </div>
          </form>
        </div>
      )}

      {/* Ledger */}
      <div className="bg-card rounded-2xl shadow-ambient overflow-hidden border border-surface">
        {isLoading ? (
          <div className="p-8 text-center text-sm text-foreground-muted">Loading transactions...</div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-surface bg-background/50">
                <th className="px-6 py-4 text-xs font-semibold text-foreground-muted uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-xs font-semibold text-foreground-muted uppercase tracking-wider">Description</th>
                <th className="px-6 py-4 text-xs font-semibold text-foreground-muted uppercase tracking-wider">Account</th>
                <th className="px-6 py-4 text-xs font-semibold text-foreground-muted uppercase tracking-wider text-right">Amount</th>
                <th className="px-6 py-4 text-xs font-semibold text-foreground-muted uppercase tracking-wider w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface/50">
              {transactions.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-foreground-muted text-sm">
                    No transactions found.
                  </td>
                </tr>
              ) : (
                transactions.map((tx: any) => (
                  <tr key={tx.id} className="hover:bg-surface/30 transition-colors group">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                      {format(new Date(tx.date), 'MMM dd, yyyy')}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <div className="font-medium text-foreground">{tx.description || tx.type}</div>
                      {tx.category && <div className="text-xs text-foreground-muted mt-0.5">{tx.category.name}</div>}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground-muted">
                      {tx.account?.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-right">
                       <div className="flex items-center justify-end gap-2">
                          <span className={tx.type === 'INCOME' ? 'text-secondary' : 'text-foreground'}>
                             {tx.type === 'INCOME' ? '+' : '-'}${Number(tx.amount).toFixed(2)}
                          </span>
                          {getIcon(tx.type)}
                       </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                       <button 
                         onClick={() => deleteMutation.mutate(tx.id)}
                         className="p-2 text-foreground-muted hover:text-red-500 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-all rounded-lg"
                         title="Delete Transaction"
                       >
                         <Trash2 size={16} />
                       </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>

    </div>
  );
}
