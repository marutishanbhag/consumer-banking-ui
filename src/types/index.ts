// User types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'customer' | 'admin' | 'support';
  customerType?: 'retail' | 'business';
  phoneNumber?: string;
  createdAt: string;
}

// Account types
export interface Account {
  id: string;
  accountNumber: string;
  accountType: 'checking' | 'savings' | 'credit' | 'loan';
  balance: number;
  currency: string;
  status: 'active' | 'suspended' | 'closed';
  openedDate: string;
}

// Transaction types
export interface Transaction {
  id: string;
  accountId: string;
  type: 'debit' | 'credit';
  amount: number;
  currency: string;
  description: string;
  date: string;
  status: 'pending' | 'completed' | 'failed';
  category?: string;
}

// Card types
export interface Card {
  id: string;
  cardNumber: string; // masked
  cardType: 'debit' | 'credit';
  expiryDate: string;
  status: 'active' | 'frozen' | 'blocked';
  limit?: number;
}

// Loan types
export interface Loan {
  id: string;
  loanType: 'personal' | 'home' | 'auto' | 'business';
  amount: number;
  interestRate: number;
  term: number; // months
  emiAmount: number;
  outstandingBalance: number;
  nextPaymentDate: string;
  status: 'active' | 'closed';
}

// Notification types
export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'transaction' | 'alert' | 'info' | 'security';
  read: boolean;
  createdAt: string;
}

// Beneficiary types
export interface Beneficiary {
  id: string;
  name: string;
  accountNumber: string;
  bankName: string;
  ifscCode: string;
  status: 'verified' | 'pending';
}

// Auth types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken: string;
}
