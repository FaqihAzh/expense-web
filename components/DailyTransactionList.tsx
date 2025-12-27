import React from 'react';
import { Transaction } from '../types';
import { groupTransactionsByDate, formatDateHeader, getCategoryById, formatCurrency } from '../utils';
import { Trash2, Edit2 } from 'lucide-react';

interface Props {
  transactions: Transaction[];
  onDelete: (id: string) => void;
  onEdit?: (tx: Transaction) => void;
}

const DailyTransactionList: React.FC<Props> = ({ transactions, onDelete, onEdit }) => {
  const grouped = groupTransactionsByDate(transactions);

  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-slate-400">
        <p className="text-xs font-medium">No activity yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {grouped.map((group) => (
        <div key={group.date} className="space-y-2">
          <div className="py-1 flex justify-between items-end border-b border-slate-200/50">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              {formatDateHeader(group.date)}
            </h3>
          </div>

          <div className="space-y-1.5">
            {group.transactions.map((tx) => {
              const category = getCategoryById(tx.categoryId);
              return (
                <div 
                  key={tx.id} 
                  className="group flex items-center bg-white p-2.5 rounded-lg border border-slate-100 transition-all hover:border-slate-300"
                >
                  <div className={`w-8 h-8 rounded-md flex items-center justify-center shrink-0 ${category.colorClass}`}>
                    <category.icon size={14} />
                  </div>

                  <div className="ml-3 flex-1 min-w-0">
                    <div className="flex justify-between items-center">
                        <p className="text-xs font-bold text-slate-900 truncate">
                          {category.name}
                        </p>
                        <p className={`text-xs font-bold tabular-nums ${tx.type === 'EXPENSE' ? 'text-slate-900' : 'text-emerald-600'}`}>
                            {tx.type === 'EXPENSE' ? '-' : '+'}{formatCurrency(tx.amount)}
                        </p>
                    </div>
                    
                    <div className="flex justify-between items-center mt-0.5">
                        <p className="text-[10px] text-slate-400 truncate pr-2 italic">
                          {tx.note || 'No description'}
                        </p>
                        
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            {onEdit && (
                                <button 
                                    onClick={() => onEdit(tx)}
                                    className="p-1 text-slate-300 hover:text-slate-900"
                                    title="Edit"
                                >
                                    <Edit2 size={12} />
                                </button>
                            )}
                            <button 
                                onClick={(e) => {
                                    e.stopPropagation();
                                    if(confirm('Delete?')) onDelete(tx.id);
                                }}
                                className="p-1 text-slate-300 hover:text-rose-500"
                                title="Delete"
                            >
                                <Trash2 size={12} />
                            </button>
                        </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default DailyTransactionList;
