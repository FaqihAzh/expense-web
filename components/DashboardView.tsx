import React from 'react';
import { Transaction } from '../types';
import { calculateTotals, formatCurrency } from '../utils';
import DailyTransactionList from './DailyTransactionList';
import AnalyticsView from './AnalyticsView';
import { Wallet, ArrowUpRight, ArrowDownRight, CreditCard, PieChart } from 'lucide-react';

interface Props {
  transactions: Transaction[];
  onDelete: (id: string) => void;
  onEdit: (tx: Transaction) => void;
}

const DashboardView: React.FC<Props> = ({ transactions, onDelete, onEdit }) => {
  const { income, expense, balance } = calculateTotals(transactions);

  return (
    <div className="space-y-10">
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm relative overflow-hidden group hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-500">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-500">
             <CreditCard size={100} className="text-indigo-600" />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center">
                   <Wallet size={16} />
                </div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Net Balance</p>
            </div>
            <h3 className="text-3xl font-black tracking-tight text-slate-900">
               {formatCurrency(balance)}
            </h3>
            <div className="mt-6 flex items-center gap-2">
               <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 rounded-full" style={{ width: '65%' }}></div>
               </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl hover:shadow-emerald-500/5 transition-all duration-500">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center">
               <ArrowUpRight size={16} />
            </div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Income</p>
          </div>
          <h3 className="text-3xl font-black tracking-tight text-emerald-600">
             {formatCurrency(income)}
          </h3>
          <p className="text-xs font-bold text-slate-400 mt-3 flex items-center gap-1">
             <span className="text-emerald-500">+12%</span> vs last month
          </p>
        </div>

        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl hover:shadow-rose-500/5 transition-all duration-500">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-rose-50 text-rose-600 rounded-lg flex items-center justify-center">
               <ArrowDownRight size={16} />
            </div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Spent</p>
          </div>
          <h3 className="text-3xl font-black tracking-tight text-slate-900">
             {formatCurrency(expense)}
          </h3>
          <p className="text-xs font-bold text-slate-400 mt-3 flex items-center gap-1">
             <span className="text-rose-500">-5%</span> from last week
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
           <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
               <div className="px-8 py-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/20">
                   <div className="flex items-center gap-3">
                       <PieChart size={20} className="text-indigo-500" />
                       <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Spending Distribution</h3>
                   </div>
               </div>
               <div className="p-8">
                  <AnalyticsView transactions={transactions} view="MONTHLY" />
               </div>
           </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-8">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden h-full">
                <div className="px-6 py-5 border-b border-slate-50 flex items-center justify-between bg-slate-50/20">
                    <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest">Recent Activity</h3>
                </div>
                <div className="p-4 h-[500px] overflow-y-auto no-scrollbar">
                    <DailyTransactionList 
                        transactions={transactions.slice(0, 10)} 
                        onDelete={onDelete} 
                        onEdit={onEdit} 
                    />
                </div>
            </div>
        </div>
      </div>

    </div>
  );
};

export default DashboardView;