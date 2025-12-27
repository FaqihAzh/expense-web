import React, { useState } from 'react';
import { Transaction, PeriodFilter } from '../types';
import { getCategoryById, formatCurrency, formatDateTable, filterTransactionsByPeriod } from '../utils';
import { Trash2, Edit3, Filter, ChevronLeft, ChevronRight, Inbox } from 'lucide-react';

interface Props {
  transactions: Transaction[];
  onDelete: (id: string) => void;
  onEdit: (tx: Transaction) => void;
}

const TransactionTable: React.FC<Props> = ({ transactions, onDelete, onEdit }) => {
  const [filter, setFilter] = useState<PeriodFilter>('ALL');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const filteredData = filterTransactionsByPeriod(transactions, filter);
  const sortedData = [...filteredData].sort((a, b) => b.createdAt - a.createdAt);
  
  const totalPages = Math.ceil(sortedData.length / pageSize);
  const paginatedData = sortedData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const filters: { label: string; value: PeriodFilter }[] = [
    { label: 'All Time', value: 'ALL' },
    { label: 'Today', value: 'DAILY' },
    { label: 'This Week', value: 'WEEKLY' },
    { label: 'This Month', value: 'MONTHLY' },
  ];

  const handleFilterChange = (val: PeriodFilter) => {
    setFilter(val);
    setCurrentPage(1);
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
      {/* Filters Bar */}
      <div className="px-8 py-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
                <Filter size={18} />
            </div>
            <h3 className="text-sm font-bold text-slate-900">Activity Filter</h3>
        </div>
        
        <div className="flex p-1 bg-slate-100/50 rounded-2xl border border-slate-200/50">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => handleFilterChange(f.value)}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                filter === f.value 
                  ? 'bg-white text-indigo-600 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        {sortedData.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-slate-300">
            <Inbox size={48} className="mb-4 opacity-20" />
            <p className="text-sm font-bold">No history found for this period.</p>
          </div>
        ) : (
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-[2px] bg-slate-50/30">
                <th className="px-8 py-4">Date</th>
                <th className="px-8 py-4">Category</th>
                <th className="px-8 py-4 hidden lg:table-cell">Note</th>
                <th className="px-8 py-4 text-right">Amount</th>
                <th className="px-8 py-4 text-center w-32">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {paginatedData.map((tx) => {
                const category = getCategoryById(tx.categoryId);
                return (
                  <tr key={tx.id} className="group hover:bg-slate-50/50 transition-all">
                    <td className="px-8 py-5 whitespace-nowrap text-xs font-bold text-slate-400">
                      {formatDateTable(tx.date)}
                    </td>
                    <td className="px-8 py-5 whitespace-nowrap">
                      <div className="flex items-center gap-4">
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center shadow-sm ${category.colorClass}`}>
                          <category.icon size={16} />
                        </div>
                        <span className="text-sm font-bold text-slate-900">{category.name}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-xs font-medium text-slate-400 hidden lg:table-cell italic truncate max-w-xs">
                      {tx.note || '—'}
                    </td>
                    <td className="px-8 py-5 whitespace-nowrap text-right">
                      <span className={`text-sm font-black tabular-nums ${tx.type === 'INCOME' ? 'text-emerald-600' : 'text-slate-900'}`}>
                        {tx.type === 'INCOME' ? '+' : '-'} {formatCurrency(tx.amount)}
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex items-center justify-center gap-2">
                        <button 
                          onClick={() => onEdit(tx)}
                          className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
                          title="Edit"
                        >
                          <Edit3 size={16} />
                        </button>
                        <button 
                          onClick={() => {
                             if(confirm('Permanently delete this record?')) onDelete(tx.id);
                          }}
                          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
      
      {/* Pagination */}
      <div className="px-8 py-6 border-t border-slate-50 flex items-center justify-between bg-slate-50/10">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
          Showing {paginatedData.length} of {sortedData.length}
        </p>
        <div className="flex items-center gap-3">
            <button 
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(p => p - 1)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 disabled:opacity-30 hover:bg-white hover:border-slate-300 transition-all"
            >
                <ChevronLeft size={16} />
                <span>Prev</span>
            </button>
            <div className="flex gap-1">
                {[...Array(totalPages)].map((_, i) => (
                    <div key={i} className={`w-1.5 h-1.5 rounded-full transition-all ${currentPage === i + 1 ? 'w-4 bg-indigo-500' : 'bg-slate-200'}`} />
                ))}
            </div>
            <button 
                disabled={currentPage === totalPages || totalPages === 0}
                onClick={() => setCurrentPage(p => p + 1)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 disabled:opacity-30 hover:bg-white hover:border-slate-300 transition-all"
            >
                <span>Next</span>
                <ChevronRight size={16} />
            </button>
        </div>
      </div>
    </div>
  );
};

export default TransactionTable;