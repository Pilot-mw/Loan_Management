export type UserRole = 'SUPER_ADMIN' | 'BRANCH_MANAGER' | 'LOAN_OFFICER' | 'ACCOUNTANT' | 'COLLECTOR' | 'CUSTOMER';

export type LoanStatus = 'PENDING' | 'REVIEW' | 'VERIFICATION' | 'APPROVED' | 'REJECTED' | 'DISBURSED' | 'ACTIVE' | 'CLOSED' | 'WRITTEN_OFF';

export type PaymentStatus = 'PENDING' | 'COMPLETED' | 'FAILED' | 'REFUNDED';

export type PaymentMethod = 'AIRTEL_MONEY' | 'TNM_MPAMBA' | 'BANK_TRANSFER' | 'CASH';

export interface User {
  id: string;
  email: string;
  phone?: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  isActive: boolean;
  branchId?: string;
  branch?: Branch;
  lastLoginAt?: string;
  createdAt: string;
}

export interface Branch {
  id: string;
  branchCode: string;
  branchName: string;
  branchType?: string;
  region?: string;
  address?: string;
  phone?: string;
  email?: string;
  managerId?: string;
  manager?: { firstName: string; lastName: string };
  operatingHours?: string;
  services?: string;
  status: string;
  _count?: { users: number; customers: number };
}

export interface Customer {
  id: string;
  customerNo: string;
  firstName: string;
  lastName: string;
  email?: string;
  phone: string;
  dateOfBirth?: string;
  gender?: string;
  nationalId: string;
  nationality?: string;
  maritalStatus?: string;
  employmentStatus?: string;
  employer?: string;
  businessName?: string;
  annualIncome?: number;
  creditScore?: number;
  isKycVerified: boolean;
  isBlacklisted: boolean;
  branchId?: string;
  branch?: Branch;
  createdBy?: { firstName: string; lastName: string };
  addresses?: CustomerAddress[];
  documents?: CustomerDocument[];
  guarantors?: Guarantor[];
  loans?: Loan[];
  createdAt: string;
}

export interface CustomerAddress {
  id: string;
  type: string;
  address: string;
  city?: string;
  district?: string;
  region?: string;
  isPrimary: boolean;
}

export interface CustomerDocument {
  id: string;
  type: string;
  fileName: string;
  isVerified: boolean;
  createdAt: string;
}

export interface Guarantor {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email?: string;
  nationalId: string;
  relationship: string;
  isVerified: boolean;
}

export interface LoanProduct {
  id: string;
  name: string;
  code: string;
  description?: string;
  minAmount: number;
  maxAmount: number;
  interestRate: number;
  processingFee: number;
  penaltyRate: number;
  minDuration: number;
  maxDuration: number;
  isActive: boolean;
}

export interface LoanApplication {
  id: string;
  applicationNo: string;
  customerId: string;
  customer: Customer;
  productId: string;
  product: LoanProduct;
  amount: number;
  duration: number;
  purpose?: string;
  status: LoanStatus;
  assignedTo?: { firstName: string; lastName: string };
  submittedAt: string;
}

export interface Loan {
  id: string;
  loanNo: string;
  applicationId: string;
  customerId: string;
  customer: Customer;
  amount: number;
  interestRate: number;
  duration: number;
  totalPayable: number;
  monthlyPayment: number;
  status: LoanStatus;
  paidAmount: number;
  balance: number;
  isOverdue: boolean;
  overdueDays: number;
  schedules?: LoanSchedule[];
  payments?: Payment[];
  createdAt: string;
}

export interface LoanSchedule {
  id: string;
  installment: number;
  dueDate: string;
  amount: number;
  principal: number;
  interest: number;
  balance: number;
  isPaid: boolean;
  paidAt?: string;
}

export interface Payment {
  id: string;
  paymentNo: string;
  loanId: string;
  loan: Loan;
  amount: number;
  principal: number;
  interest: number;
  method: PaymentMethod;
  reference?: string;
  status: PaymentStatus;
  receivedBy: { firstName: string; lastName: string };
  receivedAt: string;
}

export interface DashboardStats {
  totalCustomers: number;
  totalLoans: number;
  activeLoans: number;
  overdueLoans: number;
  totalPayments: number;
  pendingApplications: number;
  recoveryRate: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  isRead: boolean;
  sentAt: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  user: { firstName: string; lastName: string; email: string };
  action: string;
  entity: string;
  entityId?: string;
  details?: any;
  ip?: string;
  createdAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  total?: number;
  page?: number;
  totalPages?: number;
}

export interface LoginResponse {
  success: boolean;
  accessToken: string;
  refreshToken: string;
  user: User;
}
