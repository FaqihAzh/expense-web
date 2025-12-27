import { 
  Utensils, 
  ShoppingBag, 
  Car, 
  Home, 
  Film, 
  HeartPulse, 
  GraduationCap, 
  Plane, 
  Zap, 
  Gift, 
  Briefcase, 
  MoreHorizontal,
  Wallet,
  TrendingUp
} from 'lucide-react';
import { Category } from './types';

export const CATEGORIES: Category[] = [
  { id: 'food', name: 'Food', icon: Utensils, colorClass: 'bg-orange-100 text-orange-600' },
  { id: 'shopping', name: 'Shopping', icon: ShoppingBag, colorClass: 'bg-blue-100 text-blue-600' },
  { id: 'transport', name: 'Transport', icon: Car, colorClass: 'bg-indigo-100 text-indigo-600' },
  { id: 'home', name: 'Home', icon: Home, colorClass: 'bg-purple-100 text-purple-600' },
  { id: 'entertainment', name: 'Fun', icon: Film, colorClass: 'bg-pink-100 text-pink-600' },
  { id: 'health', name: 'Health', icon: HeartPulse, colorClass: 'bg-red-100 text-red-600' },
  { id: 'education', name: 'Education', icon: GraduationCap, colorClass: 'bg-yellow-100 text-yellow-600' },
  { id: 'travel', name: 'Travel', icon: Plane, colorClass: 'bg-sky-100 text-sky-600' },
  { id: 'utilities', name: 'Bills', icon: Zap, colorClass: 'bg-amber-100 text-amber-600' },
  { id: 'gift', name: 'Gifts', icon: Gift, colorClass: 'bg-rose-100 text-rose-600' },
  { id: 'salary', name: 'Salary', icon: Wallet, colorClass: 'bg-emerald-100 text-emerald-600' },
  { id: 'investment', name: 'Invest', icon: TrendingUp, colorClass: 'bg-green-100 text-green-600' },
  { id: 'work', name: 'Work', icon: Briefcase, colorClass: 'bg-slate-100 text-slate-600' },
  { id: 'other', name: 'Other', icon: MoreHorizontal, colorClass: 'bg-gray-100 text-gray-600' },
];

export const INCOME_CATEGORY_IDS = ['salary', 'investment', 'gift', 'other'];

export const INITIAL_TRANSACTIONS = []; // Start empty or seed if needed
