export const mockBranches = [
  { id: 'br-001', branchCode: 'HO-001', branchName: 'Capital Finance Head Office', branchType: 'Head Office', region: 'Central', address: 'City Centre, Lilongwe', phone: '+265 991 234 567', email: 'headoffice@capitalfinance.mw', operatingHours: 'Mon–Fri: 08:00–17:00', services: 'Loans, Collections, Customer Service, Accounting', status: 'active', _count: { users: 5, customers: 120 } },
  { id: 'br-002', branchCode: 'LLW-101', branchName: 'Capital Finance Lilongwe Branch', branchType: 'Regional Branch', region: 'Central', address: 'Lilongwe', phone: '+265 888 111 101', email: 'lilongwe@capitalfinance.mw', status: 'active', _count: { users: 3, customers: 85 } },
  { id: 'br-003', branchCode: 'BTY-201', branchName: 'Capital Finance Blantyre Branch', branchType: 'Regional Branch', region: 'Southern', address: 'Blantyre', phone: '+265 888 222 201', email: 'blantyre@capitalfinance.mw', status: 'active', _count: { users: 2, customers: 54 } },
  { id: 'br-004', branchCode: 'MZU-301', branchName: 'Capital Finance Mzuzu Branch', branchType: 'Regional Branch', region: 'Northern', address: 'Mzuzu', phone: '+265 888 333 301', email: 'mzuzu@capitalfinance.mw', status: 'active', _count: { users: 2, customers: 54 } },
  { id: 'br-005', branchCode: 'ZMB-401', branchName: 'Capital Finance Zomba Branch', branchType: 'Regional Branch', region: 'Eastern', address: 'Zomba', phone: '+265 888 444 401', email: 'zomba@capitalfinance.mw', status: 'active', _count: { users: 1, customers: 12 } },
];

export const mockUsers = [
  { id: 'usr-001', firstName: 'Dev', lastName: 'Admin', email: 'admin@loanmanagement.com', role: 'SUPER_ADMIN', isActive: true, branch: mockBranches[0], lastLoginAt: '2026-05-06T08:30:00Z', createdAt: '2025-01-15T00:00:00Z' },
  { id: 'usr-002', firstName: 'John', lastName: 'Banda', email: 'john.banda@loanmanagement.com', role: 'BRANCH_MANAGER', isActive: true, branch: mockBranches[1], lastLoginAt: '2026-05-06T07:45:00Z', createdAt: '2025-02-20T00:00:00Z' },
  { id: 'usr-003', firstName: 'Mary', lastName: 'Phiri', email: 'mary.phiri@loanmanagement.com', role: 'LOAN_OFFICER', isActive: true, branch: mockBranches[0], lastLoginAt: '2026-05-05T16:20:00Z', createdAt: '2025-03-10T00:00:00Z' },
  { id: 'usr-004', firstName: 'Blessings', lastName: 'Kumwenda', email: 'blessings.k@loanmanagement.com', role: 'LOAN_OFFICER', isActive: true, branch: mockBranches[1], lastLoginAt: '2026-05-06T09:00:00Z', createdAt: '2025-03-15T00:00:00Z' },
  { id: 'usr-005', firstName: 'Grace', lastName: 'Mwale', email: 'grace.mwale@loanmanagement.com', role: 'ACCOUNTANT', isActive: true, branch: mockBranches[0], lastLoginAt: '2026-05-04T11:30:00Z', createdAt: '2025-04-01T00:00:00Z' },
  { id: 'usr-006', firstName: 'Chifundo', lastName: 'Nkhoma', email: 'chifundo.n@loanmanagement.com', role: 'COLLECTOR', isActive: true, branch: mockBranches[2], lastLoginAt: '2026-05-06T06:15:00Z', createdAt: '2025-04-20T00:00:00Z' },
  { id: 'usr-007', firstName: 'Tiwonge', lastName: 'Kanyenda', email: 'tiwonge.k@loanmanagement.com', role: 'COLLECTOR', isActive: false, branch: mockBranches[1], lastLoginAt: '2026-02-28T10:00:00Z', createdAt: '2025-05-05T00:00:00Z' },
];

export const mockCustomers = [
  { id: 'cus-001', customerNo: 'CUS-00001', firstName: 'James', lastName: 'Mkandawire', email: 'james.mkandawire@gmail.com', phone: '+265888123456', nationalId: 'MW-123456-78', gender: 'Male', maritalStatus: 'Married', employmentStatus: 'Employed', employer: 'Malawi Telecom', annualIncome: 4800000, creditScore: 720, isKycVerified: true, isBlacklisted: false, branchId: 'br-001', branch: mockBranches[0], createdAt: '2025-06-01T00:00:00Z' },
  { id: 'cus-002', customerNo: 'CUS-00002', firstName: 'Esther', lastName: 'Chilanga', email: 'esther.c@gmail.com', phone: '+265999456789', nationalId: 'MW-234567-89', gender: 'Female', maritalStatus: 'Single', employmentStatus: 'Self-Employed', employer: 'Chilanga Traders', annualIncome: 3600000, creditScore: 650, isKycVerified: true, isBlacklisted: false, branchId: 'br-001', branch: mockBranches[0], createdAt: '2025-06-15T00:00:00Z' },
  { id: 'cus-003', customerNo: 'CUS-00003', firstName: 'Peter', lastName: 'Banda', email: 'peter.banda@yahoo.com', phone: '+265881234567', nationalId: 'MW-345678-90', gender: 'Male', maritalStatus: 'Married', employmentStatus: 'Employed', employer: 'Ministry of Health', annualIncome: 6000000, creditScore: 780, isKycVerified: true, isBlacklisted: false, branchId: 'br-002', branch: mockBranches[1], createdAt: '2025-07-01T00:00:00Z' },
  { id: 'cus-004', customerNo: 'CUS-00004', firstName: 'Rose', lastName: 'Kachali', email: 'rose.kachali@outlook.com', phone: '+265998765432', nationalId: 'MW-456789-01', gender: 'Female', maritalStatus: 'Divorced', employmentStatus: 'Business Owner', employer: 'Rose Boutique', annualIncome: 2400000, creditScore: 580, isKycVerified: false, isBlacklisted: false, branchId: 'br-002', branch: mockBranches[1], createdAt: '2025-07-20T00:00:00Z' },
  { id: 'cus-005', customerNo: 'CUS-00005', firstName: 'David', lastName: 'Nyirenda', email: 'david.nyirenda@gmail.com', phone: '+265884567890', nationalId: 'MW-567890-12', gender: 'Male', maritalStatus: 'Single', employmentStatus: 'Employed', employer: 'Econet Malawi', annualIncome: 5400000, creditScore: 700, isKycVerified: true, isBlacklisted: false, branchId: 'br-003', branch: mockBranches[2], createdAt: '2025-08-05T00:00:00Z' },
  { id: 'cus-006', customerNo: 'CUS-00006', firstName: 'Martha', lastName: 'Gondwe', email: 'martha.g@yahoo.com', phone: '+265997654321', nationalId: 'MW-678901-23', gender: 'Female', maritalStatus: 'Married', employmentStatus: 'Self-Employed', employer: 'Gondwe Farms', annualIncome: 1800000, creditScore: 520, isKycVerified: false, isBlacklisted: true, branchId: 'br-001', branch: mockBranches[0], createdAt: '2025-08-18T00:00:00Z' },
  { id: 'cus-007', customerNo: 'CUS-00007', firstName: 'Charles', lastName: 'Mhango', email: 'charles.mhango@gmail.com', phone: '+265885432109', nationalId: 'MW-789012-34', gender: 'Male', maritalStatus: 'Married', employmentStatus: 'Employed', employer: 'NBS Bank', annualIncome: 7200000, creditScore: 810, isKycVerified: true, isBlacklisted: false, branchId: 'br-001', branch: mockBranches[0], createdAt: '2025-09-01T00:00:00Z' },
  { id: 'cus-008', customerNo: 'CUS-00008', firstName: 'Loveness', lastName: 'Phiri', email: 'loveness.phiri@gmail.com', phone: '+265996543210', nationalId: 'MW-890123-45', gender: 'Female', maritalStatus: 'Widowed', employmentStatus: 'Self-Employed', employer: 'Loveness Bakery', annualIncome: 1200000, creditScore: 460, isKycVerified: false, isBlacklisted: false, branchId: 'br-003', branch: mockBranches[2], createdAt: '2025-09-15T00:00:00Z' },
  { id: 'cus-009', customerNo: 'CUS-00009', firstName: 'Isaac', lastName: 'Kamwendo', email: 'isaac.k@gmail.com', phone: '+265883210987', nationalId: 'MW-901234-56', gender: 'Male', maritalStatus: 'Single', employmentStatus: 'Unemployed', employer: '', annualIncome: 0, creditScore: 380, isKycVerified: true, isBlacklisted: false, branchId: 'br-002', branch: mockBranches[1], createdAt: '2025-10-01T00:00:00Z' },
  { id: 'cus-010', customerNo: 'CUS-00010', firstName: 'Agnes', lastName: 'Khonje', email: 'agnes.khonje@outlook.com', phone: '+265995432109', nationalId: 'MW-012345-67', gender: 'Female', maritalStatus: 'Married', employmentStatus: 'Employed', employer: 'Ministry of Education', annualIncome: 4200000, creditScore: 690, isKycVerified: true, isBlacklisted: false, branchId: 'br-001', branch: mockBranches[0], createdAt: '2025-10-20T00:00:00Z' },
];

export const mockLoanProducts = [
  { id: 'prod-001', name: 'Personal Loan', code: 'PL', description: 'General purpose personal loans for salaried individuals', minAmount: 50000, maxAmount: 5000000, interestRate: 18, processingFee: 2.5, penaltyRate: 5, minDuration: 3, maxDuration: 24, isActive: true },
  { id: 'prod-002', name: 'Business Loan', code: 'BL', description: 'Loans for small and medium business enterprises', minAmount: 200000, maxAmount: 20000000, interestRate: 22, processingFee: 3, penaltyRate: 5, minDuration: 6, maxDuration: 36, isActive: true },
  { id: 'prod-003', name: 'Agriculture Loan', code: 'AG', description: 'Seasonal farming and agricultural equipment financing', minAmount: 100000, maxAmount: 10000000, interestRate: 15, processingFee: 2, penaltyRate: 4, minDuration: 3, maxDuration: 12, isActive: true },
  { id: 'prod-004', name: 'Emergency Loan', code: 'EL', description: 'Quick emergency loans with minimal documentation', minAmount: 20000, maxAmount: 500000, interestRate: 25, processingFee: 3.5, penaltyRate: 7, minDuration: 1, maxDuration: 6, isActive: true },
  { id: 'prod-005', name: 'Education Loan', code: 'ED', description: 'Tuition and education-related expense financing', minAmount: 100000, maxAmount: 8000000, interestRate: 12, processingFee: 1.5, penaltyRate: 4, minDuration: 6, maxDuration: 48, isActive: false },
];

export const mockApplications = [
  { id: 'app-001', applicationNo: 'APP-00001', customer: mockCustomers[0], product: mockLoanProducts[0], amount: 500000, duration: 12, purpose: 'Home renovation', status: 'APPROVED', assignedTo: mockUsers[2], submittedAt: '2026-04-01T09:30:00Z' },
  { id: 'app-002', applicationNo: 'APP-00002', customer: mockCustomers[2], product: mockLoanProducts[1], amount: 2000000, duration: 24, purpose: 'Business expansion', status: 'PENDING', assignedTo: mockUsers[3], submittedAt: '2026-04-28T14:00:00Z' },
  { id: 'app-003', applicationNo: 'APP-00003', customer: mockCustomers[4], product: mockLoanProducts[0], amount: 300000, duration: 6, purpose: 'Car repairs', status: 'REVIEW', assignedTo: mockUsers[2], submittedAt: '2026-05-01T11:15:00Z' },
  { id: 'app-004', applicationNo: 'APP-00004', customer: mockCustomers[7], product: mockLoanProducts[3], amount: 100000, duration: 3, purpose: 'Medical emergency', status: 'VERIFICATION', assignedTo: mockUsers[3], submittedAt: '2026-05-03T16:45:00Z' },
  { id: 'app-005', applicationNo: 'APP-00005', customer: mockCustomers[1], product: mockLoanProducts[2], amount: 800000, duration: 9, purpose: 'Farming inputs', status: 'PENDING', assignedTo: null, submittedAt: '2026-05-05T08:00:00Z' },
  { id: 'app-006', applicationNo: 'APP-00006', customer: mockCustomers[9], product: mockLoanProducts[0], amount: 350000, duration: 12, purpose: 'Debt consolidation', status: 'REJECTED', assignedTo: mockUsers[2], submittedAt: '2026-04-15T10:30:00Z' },
];

export const mockLoans = [
  { id: 'loan-001', loanNo: 'LOAN-00001', customer: mockCustomers[0], amount: 500000, interestRate: 18, duration: 12, totalPayable: 549000, monthlyPayment: 45750, balance: 182500, paidAmount: 317000, status: 'ACTIVE', isOverdue: false, overdueDays: 0, createdAt: '2026-01-15T00:00:00Z' },
  { id: 'loan-002', loanNo: 'LOAN-00002', customer: mockCustomers[2], amount: 1500000, interestRate: 22, duration: 18, totalPayable: 1747500, monthlyPayment: 97083, balance: 970830, paidAmount: 776670, status: 'ACTIVE', isOverdue: true, overdueDays: 12, createdAt: '2025-11-01T00:00:00Z' },
  { id: 'loan-003', loanNo: 'LOAN-00003', customer: mockCustomers[4], amount: 200000, interestRate: 18, duration: 6, totalPayable: 218000, monthlyPayment: 36333, balance: 0, paidAmount: 218000, status: 'CLOSED', isOverdue: false, overdueDays: 0, createdAt: '2025-08-01T00:00:00Z' },
  { id: 'loan-004', loanNo: 'LOAN-00004', customer: mockCustomers[7], amount: 100000, interestRate: 25, duration: 3, totalPayable: 107500, monthlyPayment: 35833, balance: 35833, paidAmount: 71667, status: 'ACTIVE', isOverdue: false, overdueDays: 0, createdAt: '2026-03-01T00:00:00Z' },
  { id: 'loan-005', loanNo: 'LOAN-00005', customer: mockCustomers[5], amount: 300000, interestRate: 22, duration: 12, totalPayable: 366000, monthlyPayment: 30500, balance: 213500, paidAmount: 152500, status: 'ACTIVE', isOverdue: true, overdueDays: 34, createdAt: '2025-12-15T00:00:00Z' },
  { id: 'loan-006', loanNo: 'LOAN-00006', customer: mockCustomers[9], amount: 400000, interestRate: 18, duration: 12, totalPayable: 439200, monthlyPayment: 36600, balance: 439200, paidAmount: 0, status: 'DISBURSED', isOverdue: false, overdueDays: 0, createdAt: '2026-05-01T00:00:00Z' },
  { id: 'loan-007', loanNo: 'LOAN-00007', customer: mockCustomers[6], amount: 3000000, interestRate: 15, duration: 24, totalPayable: 3600000, monthlyPayment: 150000, balance: 3000000, paidAmount: 0, status: 'APPROVED', isOverdue: false, overdueDays: 0, createdAt: '2026-05-05T00:00:00Z' },
];

export const mockPayments = [
  { id: 'pay-001', paymentNo: 'PAY-00001', loan: mockLoans[0], amount: 45750, principal: 38000, interest: 7750, method: 'AIRTEL_MONEY', reference: 'AM-987654321', status: 'COMPLETED', receivedBy: mockUsers[2], receivedAt: '2026-02-15T10:30:00Z' },
  { id: 'pay-002', paymentNo: 'PAY-00002', loan: mockLoans[0], amount: 45750, principal: 39000, interest: 6750, method: 'TNM_MPAMBA', reference: 'TN-123456789', status: 'COMPLETED', receivedBy: mockUsers[2], receivedAt: '2026-03-15T09:45:00Z' },
  { id: 'pay-003', paymentNo: 'PAY-00003', loan: mockLoans[0], amount: 45750, principal: 40000, interest: 5750, method: 'AIRTEL_MONEY', reference: 'AM-987654322', status: 'COMPLETED', receivedBy: mockUsers[2], receivedAt: '2026-04-15T11:00:00Z' },
  { id: 'pay-004', paymentNo: 'PAY-00004', loan: mockLoans[1], amount: 97083, principal: 82000, interest: 15083, method: 'BANK_TRANSFER', reference: 'BT-5544332211', status: 'COMPLETED', receivedBy: mockUsers[3], receivedAt: '2025-12-01T14:00:00Z' },
  { id: 'pay-005', paymentNo: 'PAY-00005', loan: mockLoans[1], amount: 97083, principal: 84000, interest: 13083, method: 'AIRTEL_MONEY', reference: 'AM-987654323', status: 'COMPLETED', receivedBy: mockUsers[3], receivedAt: '2026-01-02T08:30:00Z' },
  { id: 'pay-006', paymentNo: 'PAY-00006', loan: mockLoans[1], amount: 97083, principal: 86000, interest: 11083, method: 'BANK_TRANSFER', reference: 'BT-5544332212', status: 'COMPLETED', receivedBy: mockUsers[3], receivedAt: '2026-02-01T10:15:00Z' },
  { id: 'pay-007', paymentNo: 'PAY-00007', loan: mockLoans[1], amount: 97083, principal: 88000, interest: 9083, method: 'TNM_MPAMBA', reference: 'TN-123456790', status: 'COMPLETED', receivedBy: mockUsers[3], receivedAt: '2026-03-03T09:00:00Z' },
  { id: 'pay-008', paymentNo: 'PAY-00008', loan: mockLoans[1], amount: 97083, principal: 90000, interest: 7083, method: 'AIRTEL_MONEY', reference: 'AM-987654324', status: 'COMPLETED', receivedBy: mockUsers[3], receivedAt: '2026-04-02T12:30:00Z' },
  { id: 'pay-009', paymentNo: 'PAY-00009', loan: mockLoans[1], amount: 0, principal: 0, interest: 0, method: 'BANK_TRANSFER', reference: '', status: 'PENDING', receivedBy: mockUsers[3], receivedAt: '2026-05-06T00:00:00Z' },
  { id: 'pay-010', paymentNo: 'PAY-00010', loan: mockLoans[3], amount: 35833, principal: 31000, interest: 4833, method: 'CASH', reference: 'CS-001', status: 'COMPLETED', receivedBy: mockUsers[2], receivedAt: '2026-04-01T15:45:00Z' },
  { id: 'pay-011', paymentNo: 'PAY-00011', loan: mockLoans[3], amount: 35834, principal: 32000, interest: 3834, method: 'AIRTEL_MONEY', reference: 'AM-987654325', status: 'COMPLETED', receivedBy: mockUsers[2], receivedAt: '2026-05-01T10:00:00Z' },
  { id: 'pay-012', paymentNo: 'PAY-00012', loan: mockLoans[4], amount: 30500, principal: 25000, interest: 5500, method: 'TNM_MPAMBA', reference: 'TN-123456791', status: 'COMPLETED', receivedBy: mockUsers[5], receivedAt: '2026-01-15T11:30:00Z' },
  { id: 'pay-013', paymentNo: 'PAY-00013', loan: mockLoans[4], amount: 30500, principal: 26000, interest: 4500, method: 'TNM_MPAMBA', reference: 'TN-123456792', status: 'COMPLETED', receivedBy: mockUsers[5], receivedAt: '2026-02-15T09:15:00Z' },
  { id: 'pay-014', paymentNo: 'PAY-00014', loan: mockLoans[4], amount: 30500, principal: 27000, interest: 3500, method: 'CASH', reference: 'CS-002', status: 'COMPLETED', receivedBy: mockUsers[5], receivedAt: '2026-03-17T14:00:00Z' },
  { id: 'pay-015', paymentNo: 'PAY-00015', loan: mockLoans[4], amount: 30500, principal: 28000, interest: 2500, method: 'AIRTEL_MONEY', reference: 'AM-987654326', status: 'COMPLETED', receivedBy: mockUsers[5], receivedAt: '2026-04-14T10:45:00Z' },
];

export const mockCollections = [
  { id: 'col-001', customer: mockCustomers[5], loan: mockLoans[4], amountDue: 91500, daysOverdue: 34, assignedTo: mockUsers[5], status: 'IN_PROGRESS' },
  { id: 'col-002', customer: mockCustomers[2], loan: mockLoans[1], amountDue: 291249, daysOverdue: 12, assignedTo: null, status: 'PENDING' },
];

export const mockOverdueLoans = [
  mockLoans[4],
  mockLoans[1],
];

export const mockNotifications = [
  { id: 'not-001', title: 'New Application', message: 'Charles Mhango has submitted a new loan application for MWK 3,000,000', isRead: false, sentAt: '2026-05-06T09:00:00Z' },
  { id: 'not-002', title: 'Payment Received', message: 'Payment of MWK 45,750 received from James Mkandawire', isRead: false, sentAt: '2026-05-05T14:30:00Z' },
  { id: 'not-003', title: 'Loan Disbursed', message: 'Loan LOAN-00006 for Agnes Khonje has been disbursed', isRead: false, sentAt: '2026-05-04T11:00:00Z' },
  { id: 'not-004', title: 'Overdue Alert', message: 'Loan LOAN-00005 (Martha Gondwe) is 34 days overdue', isRead: true, sentAt: '2026-05-03T08:15:00Z' },
  { id: 'not-005', title: 'KYC Verification', message: 'KYC documents for Rose Kachali are pending review', isRead: true, sentAt: '2026-05-02T16:45:00Z' },
  { id: 'not-006', title: 'Application Approved', message: 'Loan application APP-00001 for James Mkandawire has been approved', isRead: true, sentAt: '2026-04-30T10:30:00Z' },
];

export const mockAuditLogs = [
  { id: 'aud-001', user: mockUsers[0], action: 'LOGIN', entity: 'Auth', details: null, ip: '192.168.1.100', createdAt: '2026-05-06T08:30:00Z' },
  { id: 'aud-002', user: mockUsers[2], action: 'CREATE', entity: 'Customer', details: { customerNo: 'CUS-00011' }, ip: '192.168.1.101', createdAt: '2026-05-06T09:15:00Z' },
  { id: 'aud-003', user: mockUsers[3], action: 'UPDATE', entity: 'Application', details: { status: 'APPROVED', applicationNo: 'APP-00001' }, ip: '192.168.1.102', createdAt: '2026-05-06T09:30:00Z' },
  { id: 'aud-004', user: mockUsers[2], action: 'CREATE', entity: 'Loan', details: { loanNo: 'LOAN-00007' }, ip: '192.168.1.101', createdAt: '2026-05-05T14:00:00Z' },
  { id: 'aud-005', user: mockUsers[4], action: 'UPDATE', entity: 'Payment', details: { status: 'COMPLETED', paymentNo: 'PAY-00014' }, ip: '192.168.1.103', createdAt: '2026-05-05T11:45:00Z' },
  { id: 'aud-006', user: mockUsers[0], action: 'UPDATE', entity: 'User', details: { userId: 'usr-007', isActive: false }, ip: '192.168.1.100', createdAt: '2026-05-04T16:20:00Z' },
  { id: 'aud-007', user: mockUsers[3], action: 'CREATE', entity: 'Application', details: { applicationNo: 'APP-00005' }, ip: '192.168.1.102', createdAt: '2026-05-04T10:00:00Z' },
  { id: 'aud-008', user: mockUsers[5], action: 'UPDATE', entity: 'Collection', details: { status: 'IN_PROGRESS', collectionId: 'col-001' }, ip: '192.168.1.104', createdAt: '2026-05-03T09:30:00Z' },
];

export const mockDashboard = {
  stats: {
    totalCustomers: 10,
    activeLoans: 4,
    totalPayments: 1420916,
    recoveryRate: 68.5,
    overdueLoans: 2,
    pendingApplications: 2,
  },
  recentLoans: mockLoans.slice(0, 4),
  recentPayments: mockPayments.slice(0, 4),
};

export const mockPortfolio = {
  totalPortfolio: 5593533,
  activeLoans: 4,
  totalCustomers: 10,
};

export const mockCollectionsReport = {
  totalCollected: 1420916,
  outstanding: 3242033,
  overdue: 382749,
  recoveryRate: 68.5,
};

export const mockBranchPerformance = [
  { branch: 'Capital Finance Head Office', loans: 4, disbursed: 4000000 },
  { branch: 'Capital Finance Lilongwe Branch', loans: 2, disbursed: 1800000 },
  { branch: 'Capital Finance Blantyre Branch', loans: 3, disbursed: 3200000 },
  { branch: 'Capital Finance Mzuzu Branch', loans: 1, disbursed: 1100000 },
];

export type MockEndpoint = string;

type MockHandler = (params?: any) => { data: any; total?: number };

export const mockHandlers: Record<string, MockHandler> = {
  '/auth/login': () => ({ data: { accessToken: 'mock-token', refreshToken: 'mock-refresh', user: mockUsers[0], success: true } }),
  '/auth/me': () => ({ data: { data: mockUsers[0], success: true } }),
  '/auth/logout': () => ({ data: { success: true } }),
  '/auth/refresh': () => ({ data: { accessToken: 'mock-token', refreshToken: 'mock-refresh', success: true } }),

  '/users': (params) => {
    let result = [...mockUsers];
    if (params?.search) {
      const s = params.search.toLowerCase();
      result = result.filter(u => u.firstName.toLowerCase().includes(s) || u.lastName.toLowerCase().includes(s) || u.email.toLowerCase().includes(s));
    }
    return { data: { data: result, total: result.length, success: true } };
  },

  '/customers': (params) => {
    let result = [...mockCustomers];
    if (params?.search) {
      const s = params.search.toLowerCase();
      result = result.filter(c => c.firstName.toLowerCase().includes(s) || c.lastName.toLowerCase().includes(s) || c.phone.includes(s) || c.nationalId.toLowerCase().includes(s));
    }
    const page = params?.page || 1;
    const limit = params?.limit || 10;
    const start = (page - 1) * limit;
    return { data: { data: result.slice(start, start + limit), total: result.length, success: true } };
  },

  '/branches': () => ({ data: { data: mockBranches, success: true } }),

  '/loans/products': () => ({ data: { data: mockLoanProducts, success: true } }),

  '/loans/applications': (params) => {
    let result = [...mockApplications];
    if (params?.search) {
      const s = params.search.toLowerCase();
      result = result.filter(a => a.applicationNo.toLowerCase().includes(s) || a.customer?.firstName?.toLowerCase().includes(s) || a.customer?.lastName?.toLowerCase().includes(s));
    }
    const page = params?.page || 1;
    const limit = params?.limit || 10;
    const start = (page - 1) * limit;
    return { data: { data: result.slice(start, start + limit), total: result.length, success: true } };
  },

  '/loans': (params) => {
    let result = [...mockLoans];
    if (params?.search) {
      const s = params.search.toLowerCase();
      result = result.filter(l => l.loanNo.toLowerCase().includes(s) || l.customer?.firstName?.toLowerCase().includes(s) || l.customer?.lastName?.toLowerCase().includes(s));
    }
    const page = params?.page || 1;
    const limit = params?.limit || 10;
    const start = (page - 1) * limit;
    return { data: { data: result.slice(start, start + limit), total: result.length, success: true } };
  },

  '/payments': (params) => {
    let result = [...mockPayments];
    if (params?.search) {
      const s = params.search.toLowerCase();
      result = result.filter(p => p.paymentNo.toLowerCase().includes(s) || p.loan?.loanNo?.toLowerCase().includes(s));
    }
    const page = params?.page || 1;
    const limit = params?.limit || 10;
    const start = (page - 1) * limit;
    return { data: { data: result.slice(start, start + limit), total: result.length, success: true } };
  },
  '/payments/summary': () => ({ data: { data: { totalCollected: 1420916, totalTransactions: mockPayments.length }, success: true } }),

  '/reports/dashboard': () => ({ data: { data: mockDashboard, success: true } }),
  '/reports/portfolio': () => ({ data: { data: mockPortfolio, success: true } }),
  '/reports/collections': () => ({ data: { data: mockCollectionsReport, success: true } }),
  '/reports/branch-performance': () => ({ data: { data: mockBranchPerformance, success: true } }),
  '/reports/customer-growth': () => ({ data: { data: { labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], values: [10, 12, 15, 18, 22, 25] }, success: true } }),
  '/reports/monthly-disbursement': () => ({ data: { data: { labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], values: [2000000, 3500000, 2800000, 4200000, 3100000, 5000000] }, success: true } }),

  '/collections': () => ({ data: { data: mockCollections, success: true } }),
  '/collections/overdue': (params) => {
    let result = [...mockOverdueLoans];
    if (params?.search) {
      const s = params.search.toLowerCase();
      result = result.filter(l => l.loanNo.toLowerCase().includes(s) || l.customer?.firstName?.toLowerCase().includes(s));
    }
    return { data: { data: result, success: true } };
  },

  '/notifications': () => ({ data: { data: mockNotifications, success: true } }),
  '/notifications/unread-count': () => ({ data: { data: { count: mockNotifications.filter(n => !n.isRead).length }, success: true } }),

  '/audit': (params) => {
    let result = [...mockAuditLogs];
    if (params?.search) {
      const s = params.search.toLowerCase();
      result = result.filter(l => l.action.toLowerCase().includes(s) || l.entity.toLowerCase().includes(s) || l.user?.firstName?.toLowerCase().includes(s));
    }
    const page = params?.page || 1;
    const limit = params?.limit || 20;
    const start = (page - 1) * limit;
    return { data: { data: result.slice(start, start + limit), total: result.length, success: true } };
  },
  '/audit/stats': () => ({ data: { data: { totalLogs: mockAuditLogs.length, uniqueUsers: 6 }, success: true } }),
};

export function getMockResponse(url: string, params?: any): { data: any } | null {
  let path = url;
  // Extract relative path from absolute URL (e.g. http://localhost:4000/api/branches -> /branches)
  try { path = new URL(url).pathname; } catch {}
  // Strip /api prefix if present
  path = path.replace(/^\/api/, '');
  for (const [pattern, handler] of Object.entries(mockHandlers)) {
    if (path === pattern) {
      return handler(params);
    }
  }
  console.warn(`[Mock] No handler for: ${path}`);
  return { data: { data: [], total: 0, success: true } };
}
