import { LucideIcon } from 'lucide-react';

export type TransactionType = 'EXPENSE' | 'INCOME';

export interface Category {
  id: string;
  name: string;
  icon: LucideIcon;
  colorClass: string; // Tailwind bg/text classes
}

export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  categoryId: string;
  date: string; // ISO Date String YYYY-MM-DD
  note?: string;
  createdAt: number; // Timestamp for sorting
}

export type ViewType = 'DASHBOARD' | 'TRANSACTIONS';

export type PeriodFilter = 'ALL' | 'DAILY' | 'WEEKLY' | 'MONTHLY';

export interface GroupedTransactions {
  date: string;
  transactions: Transaction[];
  dailyTotal: number;
}
