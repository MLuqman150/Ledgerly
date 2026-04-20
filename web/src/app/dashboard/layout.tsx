'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, ReceiptText, Wallet, LogOut, Tags } from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Transactions', href: '/dashboard/transactions', icon: ReceiptText },
    { name: 'Accounts', href: '/dashboard/accounts', icon: Wallet },
    { name: 'Categories', href: '/dashboard/categories', icon: Tags },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar */}
      <aside className="w-64 border-r border-[#e0e6ed] bg-white hidden md:flex flex-col">
        <div className="p-6">
          <h1 className="font-manrope text-2xl font-black tracking-tight text-primary">Ledgerly</h1>
        </div>
        
        <nav className="flex-1 px-4 space-y-1 mt-4">
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
            const exactActive = item.href === '/dashboard' ? pathname === '/dashboard' : isActive;
            const Icon = item.icon;
            
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                  exactActive
                    ? 'bg-primary text-white shadow-md shadow-primary/20'
                    : 'text-foreground-muted hover:bg-surface hover:text-primary'
                }`}
              >
                <Icon size={18} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 mt-auto">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-sm font-medium text-foreground-muted hover:bg-red-50 hover:text-red-500 transition-all duration-300"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-background overflow-hidden relative">
        {/* Header */}
        <header className="h-20 border-b border-[#e0e6ed] bg-white/50 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-20">
             <div className="font-medium text-foreground tracking-tight">Overview</div>
        </header>

        {/* Dynamic Pages */}
        <div className="flex-1 overflow-y-auto w-full">
          <div className="p-8 max-w-6xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
