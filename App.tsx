import React, { useState, useEffect } from 'react';
import { Plus, LayoutDashboard, Table2, Wallet, Menu, X, CreditCard } from 'lucide-react';
import DashboardView from './components/DashboardView';
import TransactionTable from './components/TransactionTable';
import TransactionInputModal from './components/TransactionInputModal';
import { Transaction, TransactionType, ViewType } from './types';

const generateId = () => Math.random().toString(36).substr(2, 9);

const App: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('transactions');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [view, setView] = useState<ViewType>('DASHBOARD');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (amount: number, type: TransactionType, categoryId: string, date: string, note: string) => {
    const newTx: Transaction = {
      id: generateId(),
      amount,
      type,
      categoryId,
      date,
      note,
      createdAt: Date.now()
    };
    setTransactions(prev => [newTx, ...prev]);
  };

  const updateTransaction = (id: string, amount: number, type: TransactionType, categoryId: string, date: string, note: string) => {
    setTransactions(prev => prev.map(t => 
      t.id === id ? { ...t, amount, type, categoryId, date, note } : t
    ));
    setEditingTransaction(null);
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const handleEditClick = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTransaction(null);
  };

  const NavItem = ({ id, label, icon: Icon }: { id: ViewType, label: string, icon: any }) => (
    <button
      onClick={() => {
        setView(id);
        setIsSidebarOpen(false);
      }}
      className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-300 text-sm font-semibold ${
        view === id 
        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
        : 'text-slate-500 hover:bg-white hover:text-indigo-600 hover:shadow-sm'
      }`}
    >
      <Icon size={18} />
      <span>{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen bg-slate-50/50 text-slate-900 font-sans overflow-hidden">
      
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 z-30 flex items-center justify-between px-6">
         <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
                <Wallet className="text-white" size={18} />
            </div>
            <span className="font-bold text-lg tracking-tight">SpendLite</span>
         </div>
         <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
            <Menu size={24} />
         </button>
      </div>

      {/* Sidebar Navigation */}
      {isSidebarOpen && (
        <div 
            className="fixed inset-0 bg-slate-900/20 z-40 md:hidden backdrop-blur-sm"
            onClick={() => setIsSidebarOpen(false)}
        />
      )}
      
      <aside className={`
        fixed md:static inset-y-0 left-0 z-50 w-72 bg-slate-50 border-r border-slate-200 flex flex-col transition-transform duration-500 ease-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="h-20 flex items-center px-8">
            <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center mr-3 shadow-lg shadow-indigo-100">
                <Wallet className="text-white" size={20} />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">SpendLite</h1>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-2">
            <NavItem id="DASHBOARD" label="Dashboard" icon={LayoutDashboard} />
            <NavItem id="TRANSACTIONS" label="Transactions" icon={Table2} />
        </nav>

        <div className="p-6">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold border border-indigo-100">
                    JD
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold truncate text-slate-900">John Doe</p>
                    <p className="text-[10px] text-indigo-500 font-bold uppercase tracking-wider">Premium Member</p>
                </div>
            </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto relative h-full pt-20 md:pt-0">
         <div className="max-w-6xl mx-auto p-6 md:p-12">
            
            <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-12">
                <div>
                    <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
                        {view === 'DASHBOARD' ? 'Welcome Back!' : 'Activity History'}
                    </h2>
                    <p className="text-slate-500 font-medium mt-1">
                        {view === 'DASHBOARD' ? 'Here is what is happening with your money.' : 'A detailed look at your past spending.'}
                    </p>
                </div>
                
                <button 
                    onClick={() => {
                        setEditingTransaction(null);
                        setIsModalOpen(true);
                    }}
                    className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl font-bold shadow-xl shadow-indigo-200 transition-all hover:-translate-y-1 active:scale-95 w-full sm:w-auto"
                >
                    <Plus size={20} strokeWidth={3} />
                    <span>Add Transaction</span>
                </button>
            </header>

            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                {view === 'DASHBOARD' ? (
                    <DashboardView 
                        transactions={transactions} 
                        onDelete={deleteTransaction} 
                        onEdit={handleEditClick}
                    />
                ) : (
                    <TransactionTable 
                        transactions={transactions} 
                        onDelete={deleteTransaction} 
                        onEdit={handleEditClick}
                    />
                )}
            </div>
         </div>
      </main>

      <TransactionInputModal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        onSave={(amount, type, categoryId, date, note) => {
            if (editingTransaction) {
                updateTransaction(editingTransaction.id, amount, type, categoryId, date, note);
            } else {
                addTransaction(amount, type, categoryId, date, note);
            }
        }}
        initialTransaction={editingTransaction}
      />

    </div>
  );
};

export default App;