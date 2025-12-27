import React from 'react';
import { Transaction, ViewType } from '../types';
import { filterTransactionsByPeriod, getAggregatedData, getCategoryById, formatCurrency, formatCompactCurrency } from '../utils';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface Props {
  transactions: Transaction[];
  view: ViewType;
}

const AnalyticsView: React.FC<Props> = ({ transactions, view }) => {
  const effectiveView = view === 'DAILY' ? 'MONTHLY' : view;
  const filteredTxs = filterTransactionsByPeriod(transactions, effectiveView as 'WEEKLY' | 'MONTHLY');
  const { data, totalExpense } = getAggregatedData(filteredTxs);

  if (filteredTxs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-slate-300">
        <p className="font-bold text-sm">No spendings detected for this period.</p>
      </div>
    );
  }

  const chartData = data.slice(0, 7).map(d => ({
    name: getCategoryById(d.categoryId).name,
    amount: d.amount
  }));

  return (
    <div className="w-full">
      <div className="h-64 w-full mb-10">
          <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
                  <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 10, fontWeight: 700, fill: '#94A3B8' }} 
                      dy={10}
                  />
                  <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 10, fontWeight: 700, fill: '#94A3B8' }} 
                      tickFormatter={(val) => formatCompactCurrency(val)}
                  />
                  <Tooltip 
                      cursor={{ fill: '#F8FAFC', radius: 10 }}
                      contentStyle={{ 
                        borderRadius: '20px', 
                        border: 'none', 
                        boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', 
                        padding: '16px',
                        background: '#FFF'
                      }}
                      formatter={(value: number) => [formatCurrency(value), '']}
                      labelStyle={{ fontWeight: 800, color: '#1E293B', marginBottom: '4px' }}
                      itemStyle={{ color: '#4F46E5', fontWeight: 700 }}
                  />
                  <Bar dataKey="amount" radius={[8, 8, 8, 8]} barSize={32}>
                      {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index === 0 ? '#4F46E5' : '#818CF8'} fillOpacity={1 - (index * 0.1)} />
                      ))}
                  </Bar>
              </BarChart>
          </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {data.slice(0, 6).map((item) => {
            const cat = getCategoryById(item.categoryId);
            return (
                <div key={item.categoryId} className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl shadow-sm hover:border-indigo-100 transition-all">
                    <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-sm ${cat.colorClass}`}>
                            <cat.icon size={18} />
                        </div>
                        <div className="min-w-0">
                            <p className="text-sm font-bold text-slate-900 truncate">{cat.name}</p>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.percentage.toFixed(0)}% of total</p>
                        </div>
                    </div>
                    <span className="text-sm font-black text-slate-900 tabular-nums">
                        {formatCompactCurrency(item.amount)}
                    </span>
                </div>
            )
        })}
      </div>
    </div>
  );
};

export default AnalyticsView;