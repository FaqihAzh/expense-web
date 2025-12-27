import React, { useState, useEffect, useRef } from 'react';
import { X, Check, Calendar, ChevronRight, Info } from 'lucide-react';
import { CATEGORIES } from '../constants';
import { Transaction, TransactionType } from '../types';
import { formatDateDisplay } from '../utils';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSave: (amount: number, type: TransactionType, categoryId: string, date: string, note: string) => void;
  initialTransaction?: Transaction | null;
}

const TransactionInputModal: React.FC<Props> = ({ isOpen, onClose, onSave, initialTransaction }) => {
  const [type, setType] = useState<TransactionType>('EXPENSE');
  const [amountStr, setAmountStr] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [date, setDate] = useState('');
  const [note, setNote] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const dateInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      if (initialTransaction) {
        setType(initialTransaction.type);
        setAmountStr(initialTransaction.amount.toString());
        setCategoryId(initialTransaction.categoryId);
        setDate(initialTransaction.date);
        setNote(initialTransaction.note || '');
      } else {
        setAmountStr('');
        setCategoryId('');
        setNote('');
        const today = new Date().toISOString().split('T')[0];
        setDate(today);
        setType('EXPENSE');
      }
      
      setTimeout(() => {
        inputRef.current?.focus();
      }, 300);
    }
  }, [isOpen, initialTransaction]);

  const handleSave = () => {
    const amount = parseFloat(amountStr.replace(/\D/g, ''));
    if (!amount || isNaN(amount)) return;
    const finalCategory = categoryId || (type === 'EXPENSE' ? 'food' : 'salary');
    onSave(amount, type, finalCategory, date, note);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-hidden">
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />

      <div className="relative w-full max-w-lg bg-white shadow-2xl rounded-3xl flex flex-col max-h-[95vh] overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-8 duration-300 pointer-events-auto border border-slate-100">
        
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-slate-50">
          <h3 className="text-lg font-bold text-slate-900">
            {initialTransaction ? 'Edit Transaction' : 'New Transaction'}
          </h3>
          <button 
            onClick={onClose} 
            className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar">
          {/* Amount Display */}
          <div className="px-8 py-12 bg-slate-50/50 border-b border-slate-100 text-center relative">
            <div className="flex p-1 bg-white shadow-sm border border-slate-100 rounded-2xl w-fit mx-auto mb-10">
                <button 
                onClick={() => setType('EXPENSE')}
                className={`px-8 py-2 rounded-xl text-xs font-bold transition-all ${
                    type === 'EXPENSE' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-slate-500 hover:text-slate-700'
                }`}
                >
                Expense
                </button>
                <button 
                onClick={() => setType('INCOME')}
                className={`px-8 py-2 rounded-xl text-xs font-bold transition-all ${
                    type === 'INCOME' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-100' : 'text-slate-500 hover:text-slate-700'
                }`}
                >
                Income
                </button>
            </div>

            <div className="flex items-center justify-center group">
              <span className={`text-2xl font-bold mr-3 transition-colors ${type === 'EXPENSE' ? 'text-rose-400' : 'text-emerald-400'}`}>Rp</span>
              <input
                ref={inputRef}
                type="text"
                inputMode="numeric"
                placeholder="0"
                value={amountStr ? new Intl.NumberFormat('id-ID').format(parseInt(amountStr)) : ''}
                onChange={(e) => {
                   const raw = e.target.value.replace(/\D/g, ''); 
                   setAmountStr(raw);
                }}
                className={`w-full max-w-[280px] text-center text-6xl font-black bg-transparent outline-none placeholder-slate-200 tabular-nums transition-colors ${type === 'EXPENSE' ? 'text-slate-900' : 'text-emerald-600'}`}
              />
            </div>
          </div>

          {/* Form Fields */}
          <div className="p-8 space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Date</label>
                <div className="relative group">
                  <button 
                    type="button"
                    onClick={() => dateInputRef.current?.showPicker()}
                    className="w-full flex items-center justify-between px-4 py-3 bg-white border border-slate-200 rounded-2xl group-hover:border-indigo-300 transition-all text-slate-700 shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <Calendar size={18} className="text-indigo-500" />
                      <span className="text-sm font-bold">{formatDateDisplay(date)}</span>
                    </div>
                    <ChevronRight size={16} className="text-slate-300 group-hover:text-indigo-300" />
                  </button>
                  <input 
                    ref={dateInputRef}
                    type="date" 
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Note</label>
                <div className="flex items-center gap-3 px-4 py-3 bg-white border border-slate-200 rounded-2xl focus-within:border-indigo-300 transition-all shadow-sm">
                  <Info size={18} className="text-indigo-500" />
                  <input 
                    type="text" 
                    placeholder="Lunch, subscription, etc."
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="flex-1 bg-transparent text-sm font-bold text-slate-700 outline-none placeholder-slate-300"
                  />
                </div>
              </div>
            </div>

            {/* Category Grid - Refined & Minimalist */}
            <div className="space-y-5">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Select Category</label>
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setCategoryId(cat.id)}
                    className={`group flex flex-col items-center justify-center p-3 rounded-2xl transition-all border ${
                      categoryId === cat.id 
                        ? 'bg-indigo-600 border-indigo-600 shadow-lg shadow-indigo-100 -translate-y-1' 
                        : 'bg-white border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/30'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-2 transition-all ${
                      categoryId === cat.id ? 'bg-white/20' : cat.colorClass
                    }`}>
                      <cat.icon size={20} className={categoryId === cat.id ? 'text-white' : ''} />
                    </div>
                    <span className={`text-[10px] font-bold truncate w-full text-center tracking-tight ${
                      categoryId === cat.id ? 'text-white' : 'text-slate-600 group-hover:text-indigo-600'
                    }`}>
                      {cat.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 border-t border-slate-50 flex gap-4 bg-slate-50/20">
            <button
                onClick={onClose}
                className="flex-1 py-4 rounded-2xl border border-slate-200 text-slate-600 font-bold text-sm hover:bg-white hover:border-slate-300 transition-all active:scale-95"
            >
                Cancel
            </button>
            <button
                onClick={handleSave}
                disabled={!amountStr}
                className={`flex-[2] py-4 rounded-2xl flex items-center justify-center text-white font-bold text-sm shadow-xl transition-all active:scale-95 ${
                !amountStr 
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                : type === 'EXPENSE' 
                  ? 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-100' 
                  : 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-100'
                }`}
            >
                <Check className="mr-2" size={20} strokeWidth={3} />
                <span>{initialTransaction ? 'Update Record' : 'Create Record'}</span>
            </button>
        </div>

      </div>
    </div>
  );
};

export default TransactionInputModal;