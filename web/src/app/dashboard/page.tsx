'use client';

import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/axios';
import { ArrowUpRight, ArrowDownRight, Wallet2, ArrowLeftRight } from 'lucide-react';
import { format } from 'date-fns';
import SpendingDonut from '@/components/dashboard/SpendingDonut';
import TrendsChart from '@/components/dashboard/TrendsChart';

export default function DashboardOverview() {
  
  // Fetch Accounts
  const { data: accounts, isLoading: accountsLoading } = useQuery({
    queryKey: ['accounts'],
    queryFn: async () => (await apiClient.get('/accounts')).data
  });

  // Fetch Transactions
  const { data: txData, isLoading: txLoading } = useQuery({
    queryKey: ['transactions'],
    queryFn: async () => (await apiClient.get('/transactions')).data
  });

  const transactions = txData?.data || [];
  const recentTransactions = transactions.slice(0, 5); // Grab top 5 most recent

  // Compute Metrics
  const totalBalance = accounts?.reduce((sum: number, acc: any) => sum + Number(acc.balance), 0) || 0;
  
  const currentMonthIdx = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  let monthlyIncome = 0;
  let monthlyExpense = 0;

  transactions.forEach((tx: any) => {
    const d = new Date(tx.date);
    if (d.getMonth() === currentMonthIdx && d.getFullYear() === currentYear) {
      if (tx.type === 'INCOME') monthlyIncome += Number(tx.amount);
      if (tx.type === 'EXPENSE') monthlyExpense += Number(tx.amount);
    }
  });

  const getIcon = (type: string) => {
    switch (type) {
      case 'INCOME': return <ArrowUpRight className="text-secondary" size={18} />;
      case 'EXPENSE': return <ArrowDownRight className="text-red-500" size={18} />;
      default: return <ArrowLeftRight className="text-primary" size={18} />;
    }
  };

  // Fetch Analytics
  const { data: categoryData, isLoading: categoriesLoading } = useQuery({
    queryKey: ['analytics', 'categories'],
    queryFn: async () => (await apiClient.get('/analytics/spending-by-category')).data
  });

  const { data: trendData, isLoading: trendsLoading } = useQuery({
    queryKey: ['analytics', 'trends'],
    queryFn: async () => (await apiClient.get('/analytics/monthly-trends')).data
  });

  const isLoading = accountsLoading || txLoading || categoriesLoading || trendsLoading;

  return (
    <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500 pb-12">
      
      <div className="space-y-1">
        <h1 className="font-manrope text-3xl font-bold text-foreground">Welcome back</h1>
        <p className="text-sm text-foreground-muted">Here is what's happening with your finances today.</p>
      </div>

      {/* Value Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card p-6 rounded-2xl shadow-ambient flex flex-col gap-4">
          <div className="flex items-center gap-3 text-foreground-muted font-medium text-sm">
            <div className="p-2 rounded-lg bg-surface"><Wallet2 size={18} className="text-primary"/></div>
            Total Balance
          </div>
          <div className="text-3xl font-manrope font-bold text-foreground">
            {isLoading ? '...' : `$${totalBalance.toFixed(2)}`}
          </div>
        </div>

        <div className="bg-card p-6 rounded-2xl shadow-ambient flex flex-col gap-4">
          <div className="flex items-center gap-3 text-foreground-muted font-medium text-sm">
            <div className="p-2 rounded-lg bg-emerald-50"><ArrowUpRight size={18} className="text-secondary"/></div>
            Monthly Income
          </div>
          <div className="text-3xl font-manrope font-bold text-secondary">
             {isLoading ? '...' : `$${monthlyIncome.toFixed(2)}`}
          </div>
        </div>

        <div className="bg-card p-6 rounded-2xl shadow-ambient flex flex-col gap-4">
          <div className="flex items-center gap-3 text-foreground-muted font-medium text-sm">
            <div className="p-2 rounded-lg bg-red-50"><ArrowDownRight size={18} className="text-red-500"/></div>
            Monthly Expense
          </div>
          <div className="text-3xl font-manrope font-bold text-foreground">
            {isLoading ? '...' : `$${monthlyExpense.toFixed(2)}`}
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         <div className="bg-card p-6 rounded-2xl shadow-ambient border border-surface">
            <div className="flex justify-between items-center mb-6">
               <h2 className="font-manrope text-lg font-bold text-foreground">Income vs Expense</h2>
               <span className="text-[10px] font-bold uppercase tracking-widest text-foreground-muted bg-surface px-2 py-1 rounded">Last 6 Months</span>
            </div>
            {trendsLoading ? (
               <div className="h-[300px] flex items-center justify-center text-sm text-foreground-muted">Analyzing trends...</div>
            ) : (
               <TrendsChart data={trendData || []} />
            )}
         </div>

         <div className="bg-card p-6 rounded-2xl shadow-ambient border border-surface">
            <div className="flex justify-between items-center mb-6">
               <h2 className="font-manrope text-lg font-bold text-foreground">Spending breakdown</h2>
               <span className="text-[10px] font-bold uppercase tracking-widest text-foreground-muted bg-surface px-2 py-1 rounded">Current Month</span>
            </div>
            {categoriesLoading ? (
               <div className="h-[300px] flex items-center justify-center text-sm text-foreground-muted">Calculating distribution...</div>
            ) : (
               <SpendingDonut data={categoryData || []} />
            )}
         </div>
      </div>

      {/* Recent Transactions List */}
      <div className="bg-card rounded-2xl shadow-ambient p-6 min-h-[300px] border border-surface">
         <h2 className="font-manrope text-lg font-bold text-foreground mb-4">Recent Transactions</h2>
         
         {isLoading ? (
            <div className="flex justify-center items-center h-40 text-sm text-foreground-muted">Loading transactions...</div>
         ) : recentTransactions.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-48 gap-2 text-foreground-muted mt-5">
               <div className="h-12 w-12 rounded-full border-2 border-dashed border-surface flex items-center justify-center">
                 <span className="text-xl">📊</span>
               </div>
               <p className="text-sm">No recent transactions to populate.</p>
            </div>
         ) : (
            <div className="space-y-4 mt-6">
              {recentTransactions.map((tx: any) => (
                <div key={tx.id} className="flex items-center justify-between p-3 hover:bg-surface/30 rounded-xl transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl ${tx.type === 'INCOME' ? 'bg-emerald-50' : tx.type === 'EXPENSE' ? 'bg-red-50' : 'bg-surface'}`}>
                      {getIcon(tx.type)}
                    </div>
                    <div>
                      <div className="font-medium text-foreground text-sm">{tx.description || tx.type}</div>
                      <div className="text-xs text-foreground-muted mt-0.5">{tx.account?.name} • {format(new Date(tx.date), 'MMM dd, yyyy')}</div>
                    </div>
                  </div>
                  <div className={`font-semibold text-sm ${tx.type === 'INCOME' ? 'text-secondary' : 'text-foreground'}`}>
                    {tx.type === 'INCOME' ? '+' : '-'}${Number(tx.amount).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
         )}
      </div>

    </div>
  );
}
