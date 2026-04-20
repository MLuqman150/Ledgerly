'use client';

import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';

interface TrendData {
  month: string;
  income: number;
  expense: number;
}

export default function TrendsChart({ data }: { data: TrendData[] }) {
  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10B981" stopOpacity={0.1}/>
              <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#64748B" stopOpacity={0.1}/>
              <stop offset="95%" stopColor="#64748B" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <XAxis 
            dataKey="month" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fontSize: 11, fill: '#64748B', fontWeight: 500 }}
            dy={10}
          />
          <YAxis 
            hide 
          />
          <Tooltip 
             contentStyle={{ 
              backgroundColor: '#ffffff', 
              borderRadius: '12px', 
              border: 'none', 
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
              fontSize: '12px',
              fontFamily: 'Inter, sans-serif'
            }}
          />
          <Legend 
            verticalAlign="top" 
            align="right"
            height={36} 
            iconType="circle"
            formatter={(value) => <span className="text-xs font-medium text-foreground-muted capitalize">{value}</span>}
          />
          <Area 
            type="monotone" 
            dataKey="income" 
            stroke="#10B981" 
            fillOpacity={1} 
            fill="url(#colorIncome)" 
            strokeWidth={2}
          />
          <Area 
            type="monotone" 
            dataKey="expense" 
            stroke="#64748B" 
            fillOpacity={1} 
            fill="url(#colorExpense)" 
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
