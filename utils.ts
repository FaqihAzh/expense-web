import { Transaction, GroupedTransactions, Category, PeriodFilter } from './types';
import { CATEGORIES } from './constants';
import { format, parseISO, isToday, isYesterday, startOfWeek, endOfWeek, startOfMonth, endOfMonth, isWithinInterval } from 'date-fns';

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatCompactCurrency = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'decimal',
    notation: 'compact',
    compactDisplay: 'short',
    maximumFractionDigits: 1
  }).format(amount);
};

export const getCategoryById = (id: string): Category => {
  return CATEGORIES.find(c => c.id === id) || CATEGORIES[CATEGORIES.length - 1]; // Fallback to Other
};

export const groupTransactionsByDate = (transactions: Transaction[]): GroupedTransactions[] => {
  const groups: { [key: string]: Transaction[] } = {};

  transactions.forEach(t => {
    if (!groups[t.date]) {
      groups[t.date] = [];
    }
    groups[t.date].push(t);
  });

  // Sort dates descending
  const sortedDates = Object.keys(groups).sort((a, b) => new Date(b).getTime() - new Date(a).getTime());

  return sortedDates.map(date => {
    const txs = groups[date].sort((a, b) => b.createdAt - a.createdAt);
    const dailyTotal = txs.reduce((sum, t) => {
      return t.type === 'INCOME' ? sum + t.amount : sum - t.amount;
    }, 0);

    return {
      date,
      transactions: txs,
      dailyTotal
    };
  });
};

export const formatDateHeader = (dateString: string): string => {
  const date = parseISO(dateString);
  if (isToday(date)) return 'Today';
  if (isYesterday(date)) return 'Yesterday';
  return format(date, 'MMM d, yyyy');
};

export const formatDateTable = (dateString: string): string => {
  return format(parseISO(dateString), 'dd MMM yyyy');
};

export const formatDateDisplay = (dateString: string): string => {
  if (!dateString) return '';
  return format(parseISO(dateString), 'MMM dd, yyyy');
};

export const filterTransactionsByPeriod = (transactions: Transaction[], period: PeriodFilter | 'WEEKLY' | 'MONTHLY') => {
  if (period === 'ALL') return transactions;

  const now = new Date();
  let start: Date, end: Date;

  if (period === 'DAILY') {
    start = new Date();
    start.setHours(0,0,0,0);
    end = new Date();
    end.setHours(23,59,59,999);
  } else if (period === 'WEEKLY') {
    start = startOfWeek(now, { weekStartsOn: 1 });
    end = endOfWeek(now, { weekStartsOn: 1 });
  } else {
    // MONTHLY
    start = startOfMonth(now);
    end = endOfMonth(now);
  }

  return transactions.filter(t => isWithinInterval(parseISO(t.date), { start, end }));
};

export const getAggregatedData = (transactions: Transaction[]) => {
  const map: { [key: string]: number } = {};
  let totalExpense = 0;

  transactions.forEach(t => {
    if (t.type === 'EXPENSE') {
      map[t.categoryId] = (map[t.categoryId] || 0) + t.amount;
      totalExpense += t.amount;
    }
  });

  const data = Object.keys(map).map(catId => ({
    categoryId: catId,
    amount: map[catId],
    percentage: totalExpense > 0 ? (map[catId] / totalExpense) * 100 : 0
  })).sort((a, b) => b.amount - a.amount);

  return { data, totalExpense };
};

export const calculateTotals = (transactions: Transaction[]) => {
  let income = 0;
  let expense = 0;

  transactions.forEach(t => {
    if (t.type === 'INCOME') income += t.amount;
    else expense += t.amount;
  });

  return {
    income,
    expense,
    balance: income - expense
  };
};
