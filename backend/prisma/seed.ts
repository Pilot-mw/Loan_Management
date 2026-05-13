import 'dotenv/config';
import { PrismaClient, UserRole, LoanStatus, PaymentStatus, PaymentMethod, RecoveryStage, NotificationType, NotificationChannel } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import dayjs from 'dayjs';

const prisma = new PrismaClient();

function computeFlatRateLoan(amount: number, rate: number, durationMonths: number, feePct: number) {
  const totalInterest = amount * (rate / 100) * (durationMonths / 12);
  const totalPayable = amount + totalInterest;
  const monthlyPayment = Math.round((totalPayable / durationMonths) * 100) / 100;
  const processingFee = Math.round((amount * feePct / 100) * 100) / 100;
  const principalPerInstallment = Math.round((amount / durationMonths) * 100) / 100;
  const interestPerInstallment = Math.round((totalInterest / durationMonths) * 100) / 100;

  return { totalPayable, monthlyPayment, processingFee, totalInterest, principalPerInstallment, interestPerInstallment };
}

function generateSchedule(loanId: string, amount: number, duration: number, totalInterest: number, principalPerInstallment: number, interestPerInstallment: number, startDate: dayjs.Dayjs) {
  const schedules = [];
  let remainingBalance = amount;
  for (let i = 1; i <= duration; i++) {
    const dueDate = startDate.add(i, 'month').toDate();
    const principal = i === duration ? Math.round((amount - (principalPerInstallment * (duration - 1))) * 100) / 100 : principalPerInstallment;
    const interest = i === duration ? Math.round((totalInterest - (interestPerInstallment * (duration - 1))) * 100) / 100 : interestPerInstallment;
    const totalAmt = Math.round((principal + interest) * 100) / 100;
    remainingBalance = Math.round((remainingBalance - principal) * 100) / 100;

    schedules.push({
      id: uuidv4(),
      loanId,
      installment: i,
      dueDate,
      amount: totalAmt,
      principal,
      interest,
      balance: Math.max(0, remainingBalance),
      isPaid: false,
    });
  }
  return schedules;
}

async function main() {
  console.log('Seeding database...');

  const hashedPassword = await bcrypt.hash('Admin@123', 12);

  // ── Branches ──────────────────────────────────────────────
  const branches: Record<string, any> = {
    ho: await prisma.branch.upsert({
      where: { branchCode: 'HO-001' },
      update: {},
      create: {
        id: uuidv4(),
        branchCode: 'HO-001',
        branchName: 'Capital Finance Head Office',
        branchType: 'Head Office',
        region: 'Central',
        address: 'City Centre, Lilongwe',
        phone: '+265 991 234 567',
        email: 'headoffice@capitalfinance.mw',
        operatingHours: 'Mon–Fri: 08:00–17:00',
        services: 'Loans, Collections, Customer Service, Accounting',
      },
    }),
    lilongwe: await prisma.branch.upsert({
      where: { branchCode: 'LLW-101' },
      update: {},
      create: {
        id: uuidv4(),
        branchCode: 'LLW-101',
        branchName: 'Capital Finance Lilongwe Branch',
        branchType: 'Regional Branch',
        region: 'Central',
        address: 'Lilongwe',
        phone: '+265 888 111 101',
        email: 'lilongwe@capitalfinance.mw',
      },
    }),
    blantyre: await prisma.branch.upsert({
      where: { branchCode: 'BTY-201' },
      update: {},
      create: {
        id: uuidv4(),
        branchCode: 'BTY-201',
        branchName: 'Capital Finance Blantyre Branch',
        branchType: 'Regional Branch',
        region: 'Southern',
        address: 'Blantyre',
        phone: '+265 888 222 201',
        email: 'blantyre@capitalfinance.mw',
      },
    }),
    mzuzu: await prisma.branch.upsert({
      where: { branchCode: 'MZU-301' },
      update: {},
      create: {
        id: uuidv4(),
        branchCode: 'MZU-301',
        branchName: 'Capital Finance Mzuzu Branch',
        branchType: 'Regional Branch',
        region: 'Northern',
        address: 'Mzuzu',
        phone: '+265 888 333 301',
        email: 'mzuzu@capitalfinance.mw',
      },
    }),
    zomba: await prisma.branch.upsert({
      where: { branchCode: 'ZMB-401' },
      update: {},
      create: {
        id: uuidv4(),
        branchCode: 'ZMB-401',
        branchName: 'Capital Finance Zomba Branch',
        branchType: 'Regional Branch',
        region: 'Eastern',
        address: 'Zomba',
        phone: '+265 888 444 401',
        email: 'zomba@capitalfinance.mw',
      },
    }),
  };

  // ── Branch Manager Users ──────────────────────────────────
  const branchCodeToKey: Record<string, string> = {
    'HO-001': 'ho',
    'LLW-101': 'lilongwe',
    'BTY-201': 'blantyre',
    'MZU-301': 'mzuzu',
    'ZMB-401': 'zomba',
  };

  const branchManagerDefs = [
    { email: 'james.banda@capitalfinance.mw', firstName: 'James', lastName: 'Banda', phone: '+265 999 100 001', branchCode: 'HO-001' },
    { email: 'patricia.mwale@capitalfinance.mw', firstName: 'Patricia', lastName: 'Mwale', phone: '+265 999 100 002', branchCode: 'LLW-101' },
    { email: 'ruth.chikondi@capitalfinance.mw', firstName: 'Ruth', lastName: 'Chikondi', phone: '+265 999 100 003', branchCode: 'BTY-201' },
    { email: 'henry.phiri@capitalfinance.mw', firstName: 'Henry', lastName: 'Phiri', phone: '+265 999 100 004', branchCode: 'MZU-301' },
    { email: 'agnes.mvula@capitalfinance.mw', firstName: 'Agnes', lastName: 'Mvula', phone: '+265 999 100 005', branchCode: 'ZMB-401' },
  ];

  const branchManagers: Record<string, any> = {};
  for (const bm of branchManagerDefs) {
    const branchKey = branchCodeToKey[bm.branchCode];
    const user = await prisma.user.upsert({
      where: { email: bm.email },
      update: {},
      create: {
        email: bm.email,
        password: hashedPassword,
        firstName: bm.firstName,
        lastName: bm.lastName,
        phone: bm.phone,
        role: UserRole.BRANCH_MANAGER,
        branchId: branches[branchKey].id,
        isActive: true,
      },
    });

    await prisma.branch.update({
      where: { id: branches[branchKey].id },
      data: { managerId: user.id },
    });

    branchManagers[bm.email] = user;
  }

  // ── Users (staff + customers) ─────────────────────────────
  const staffUsers = {
    admin: await prisma.user.upsert({
      where: { email: 'admin@loanmanagement.com' },
      update: {},
      create: { email: 'admin@loanmanagement.com', password: hashedPassword, firstName: 'System', lastName: 'Admin', phone: '+265 999 000 111', role: UserRole.SUPER_ADMIN, branchId: branches.ho.id, isActive: true },
    }),
    manager: await prisma.user.upsert({
      where: { email: 'manager@loanmanagement.com' },
      update: {},
      create: { email: 'manager@loanmanagement.com', password: hashedPassword, firstName: 'Jane', lastName: 'Banda', phone: '+265 999 000 222', role: UserRole.BRANCH_MANAGER, branchId: branches.lilongwe.id, isActive: true },
    }),
    officer: await prisma.user.upsert({
      where: { email: 'officer@loanmanagement.com' },
      update: {},
      create: { email: 'officer@loanmanagement.com', password: hashedPassword, firstName: 'Michael', lastName: 'Chibwe', phone: '+265 999 000 333', role: UserRole.LOAN_OFFICER, branchId: branches.lilongwe.id, isActive: true },
    }),
    accountant: await prisma.user.upsert({
      where: { email: 'accountant@loanmanagement.com' },
      update: {},
      create: { email: 'accountant@loanmanagement.com', password: hashedPassword, firstName: 'Grace', lastName: 'Mwale', phone: '+265 999 000 444', role: UserRole.ACCOUNTANT, branchId: branches.lilongwe.id, isActive: true },
    }),
    collector: await prisma.user.upsert({
      where: { email: 'collector@loanmanagement.com' },
      update: {},
      create: { email: 'collector@loanmanagement.com', password: hashedPassword, firstName: 'David', lastName: 'Phiri', phone: '+265 999 000 555', role: UserRole.COLLECTOR, branchId: branches.lilongwe.id, isActive: true },
    }),
    customerUser: await prisma.user.upsert({
      where: { email: 'customer@loanmanagement.com' },
      update: {},
      create: { email: 'customer@loanmanagement.com', password: hashedPassword, firstName: 'John', lastName: 'Doe', phone: '+265 888 000 111', role: UserRole.CUSTOMER, branchId: branches.lilongwe.id, isActive: true },
    }),
  };

  // Additional customer users
  const maryUser = await prisma.user.upsert({
    where: { email: 'mary.banda@example.com' },
    update: {},
    create: { email: 'mary.banda@example.com', password: hashedPassword, firstName: 'Mary', lastName: 'Banda', phone: '+265 888 000 222', role: UserRole.CUSTOMER, branchId: branches.lilongwe.id, isActive: true },
  });

  const peterUser = await prisma.user.upsert({
    where: { email: 'peter.kamwendo@example.com' },
    update: {},
    create: { email: 'peter.kamwendo@example.com', password: hashedPassword, firstName: 'Peter', lastName: 'Kamwendo', phone: '+265 888 000 333', role: UserRole.CUSTOMER, branchId: branches.blantyre.id, isActive: true },
  });

  const graceUser = await prisma.user.upsert({
    where: { email: 'grace.nkhoma@example.com' },
    update: {},
    create: { email: 'grace.nkhoma@example.com', password: hashedPassword, firstName: 'Grace', lastName: 'Nkhoma', phone: '+265 888 000 444', role: UserRole.CUSTOMER, branchId: branches.lilongwe.id, isActive: true },
  });

  const davidUser = await prisma.user.upsert({
    where: { email: 'david.mwale@example.com' },
    update: {},
    create: { email: 'david.mwale@example.com', password: hashedPassword, firstName: 'David', lastName: 'Mwale', phone: '+265 888 000 555', role: UserRole.CUSTOMER, branchId: branches.blantyre.id, isActive: true },
  });

  const sarahUser = await prisma.user.upsert({
    where: { email: 'sarah.phiri@example.com' },
    update: {},
    create: { email: 'sarah.phiri@example.com', password: hashedPassword, firstName: 'Sarah', lastName: 'Phiri', phone: '+265 888 000 666', role: UserRole.CUSTOMER, branchId: branches.lilongwe.id, isActive: true },
  });

  // ── Loan Products ──────────────────────────────────────────
  const productDefs = [
    { name: 'Salary Loan', code: 'SL-001', minAmount: 50000, maxAmount: 5000000, interestRate: 8.5, processingFee: 2.0, penaltyRate: 3.0, minDuration: 1, maxDuration: 12 },
    { name: 'Business Loan', code: 'BL-001', minAmount: 200000, maxAmount: 50000000, interestRate: 12.0, processingFee: 2.5, penaltyRate: 4.0, minDuration: 3, maxDuration: 60 },
    { name: 'Student Loan', code: 'ST-001', minAmount: 100000, maxAmount: 10000000, interestRate: 6.0, processingFee: 1.0, penaltyRate: 2.0, minDuration: 6, maxDuration: 48 },
    { name: 'Agriculture Loan', code: 'AG-001', minAmount: 100000, maxAmount: 20000000, interestRate: 10.0, processingFee: 2.0, penaltyRate: 3.5, minDuration: 3, maxDuration: 36 },
    { name: 'Emergency Loan', code: 'EM-001', minAmount: 10000, maxAmount: 500000, interestRate: 15.0, processingFee: 3.0, penaltyRate: 5.0, minDuration: 1, maxDuration: 6 },
    { name: 'Mortgage Loan', code: 'ML-001', minAmount: 1000000, maxAmount: 100000000, interestRate: 7.5, processingFee: 1.5, penaltyRate: 2.5, minDuration: 12, maxDuration: 240 },
  ];

  const loanProducts: Record<string, any> = {};
  for (const p of productDefs) {
    loanProducts[p.code] = await prisma.loanProduct.upsert({
      where: { code: p.code },
      update: {},
      create: { ...p, description: `${p.name} for our valued customers`, durationUnit: 'MONTHS', repaymentFrequency: 'MONTHLY' },
    });
  }

  // ── Check if mock data already exists ─────────────────────
  const existingCustomers = await prisma.customer.count();
  if (existingCustomers > 0) {
    console.log('Mock data already exists. Skipping customer/loan creation.');
    console.log('To re-seed, run: npx prisma migrate reset --force');
    printCredentials();
    return;
  }

  const now = dayjs();
  const { admin, officer, manager, accountant, collector } = staffUsers;

  // ── Customers ──────────────────────────────────────────────
  const customerDefs = [
    {
      user: staffUsers.customerUser, customerNo: 'CUST-00001', firstName: 'John', lastName: 'Doe', email: 'customer@loanmanagement.com', phone: '+265 888 111 001',
      nationalId: 'MW-100001-01', gender: 'Male', maritalStatus: 'Married', employmentStatus: 'Employed', employer: 'Malawi Telecom', annualIncome: 3600000, creditScore: 650, isKycVerified: true,
      branchId: branches.lilongwe.id, address: 'Area 47, Plot 12', city: 'Lilongwe', district: 'Lilongwe', region: 'Central',
      guarantor: { firstName: 'James', lastName: 'Banda', phone: '+265 999 100 001', nationalId: 'MW-200001-01', relationship: 'Brother', occupation: 'Teacher', income: 2400000 },
    },
    {
      user: maryUser, customerNo: 'CUST-00002', firstName: 'Mary', lastName: 'Banda', email: 'mary.banda@example.com', phone: '+265 888 111 002',
      nationalId: 'MW-100002-01', gender: 'Female', maritalStatus: 'Single', employmentStatus: 'Self-Employed', businessName: 'Banda Enterprises', businessType: 'Retail', annualIncome: 6000000, creditScore: 720, isKycVerified: true,
      branchId: branches.lilongwe.id, address: 'Area 10, House 45', city: 'Lilongwe', district: 'Lilongwe', region: 'Central',
      guarantor: { firstName: 'Grace', lastName: 'Banda', phone: '+265 999 100 002', nationalId: 'MW-200002-01', relationship: 'Sister', occupation: 'Nurse', income: 3600000 },
    },
    {
      user: peterUser, customerNo: 'CUST-00003', firstName: 'Peter', lastName: 'Kamwendo', email: 'peter.kamwendo@example.com', phone: '+265 888 111 003',
      nationalId: 'MW-100003-01', gender: 'Male', maritalStatus: 'Married', employmentStatus: 'Employed', employer: 'Ministry of Education', annualIncome: 2400000, creditScore: 580, isKycVerified: true,
      branchId: branches.blantyre.id, address: 'Chichiri, House 8', city: 'Blantyre', district: 'Blantyre', region: 'Southern',
    },
    {
      user: graceUser, customerNo: 'CUST-00004', firstName: 'Grace', lastName: 'Nkhoma', email: 'grace.nkhoma@example.com', phone: '+265 888 111 004',
      nationalId: 'MW-100004-01', gender: 'Female', maritalStatus: 'Married', employmentStatus: 'Self-Employed', businessName: 'Nkhoma Farms', businessType: 'Agriculture', annualIncome: 4800000, creditScore: 620, isKycVerified: true,
      branchId: branches.lilongwe.id, address: 'Area 25, Plot 7', city: 'Lilongwe', district: 'Lilongwe', region: 'Central',
      guarantor: { firstName: 'Henry', lastName: 'Nkhoma', phone: '+265 999 100 004', nationalId: 'MW-200004-01', relationship: 'Husband', occupation: 'Engineer', income: 6000000 },
    },
    {
      user: davidUser, customerNo: 'CUST-00005', firstName: 'David', lastName: 'Mwale', email: 'david.mwale@example.com', phone: '+265 888 111 005',
      nationalId: 'MW-100005-01', gender: 'Male', maritalStatus: 'Single', employmentStatus: 'Unemployed', annualIncome: 0, creditScore: 500, isKycVerified: false,
      branchId: branches.blantyre.id, address: 'Bangwe, House 23', city: 'Blantyre', district: 'Blantyre', region: 'Southern',
      guarantor: { firstName: 'Esther', lastName: 'Mwale', phone: '+265 999 100 005', nationalId: 'MW-200005-01', relationship: 'Mother', occupation: 'Civil Servant', income: 4800000 },
    },
    {
      user: sarahUser, customerNo: 'CUST-00006', firstName: 'Sarah', lastName: 'Phiri', email: 'sarah.phiri@example.com', phone: '+265 888 111 006',
      nationalId: 'MW-100006-01', gender: 'Female', maritalStatus: 'Single', employmentStatus: 'Employed', employer: 'Queen Elizabeth Hospital', annualIncome: 4200000, creditScore: 680, isKycVerified: true,
      branchId: branches.lilongwe.id, address: 'Area 3, House 15', city: 'Lilongwe', district: 'Lilongwe', region: 'Central',
    },
    {
      user: (await prisma.user.upsert({
        where: { email: 'joseph.ngoma@example.com' },
        update: {},
        create: { email: 'joseph.ngoma@example.com', password: hashedPassword, firstName: 'Joseph', lastName: 'Ngoma', phone: '+265 888 000 777', role: UserRole.CUSTOMER, branchId: branches.mzuzu.id, isActive: true },
      })),
      customerNo: 'CUST-00007', firstName: 'Joseph', lastName: 'Ngoma', email: 'joseph.ngoma@example.com', phone: '+265 888 111 007',
      nationalId: 'MW-100007-01', gender: 'Male', maritalStatus: 'Married', employmentStatus: 'Employed', employer: 'Mzuzu Transport', annualIncome: 1800000, creditScore: 450, isKycVerified: false,
      branchId: branches.mzuzu.id, address: 'Luwinga, Plot 5', city: 'Mzuzu', district: 'Mzuzu', region: 'Northern',
    },
    {
      user: (await prisma.user.upsert({
        where: { email: 'alice.banda@example.com' },
        update: {},
        create: { email: 'alice.banda@example.com', password: hashedPassword, firstName: 'Alice', lastName: 'Banda', phone: '+265 888 000 888', role: UserRole.CUSTOMER, branchId: branches.lilongwe.id, isActive: true },
      })),
      customerNo: 'CUST-00008', firstName: 'Alice', lastName: 'Banda', email: 'alice.banda@example.com', phone: '+265 888 111 008',
      nationalId: 'MW-100008-01', gender: 'Female', maritalStatus: 'Widowed', employmentStatus: 'Business Owner', businessName: 'Alice Bakery', businessType: 'Food Services', annualIncome: 3600000, creditScore: 700, isKycVerified: true,
      branchId: branches.lilongwe.id, address: 'Area 15, Shop 3', city: 'Lilongwe', district: 'Lilongwe', region: 'Central',
      guarantor: { firstName: 'Thomas', lastName: 'Banda', phone: '+265 999 100 008', nationalId: 'MW-200008-01', relationship: 'Son', occupation: 'Accountant', income: 5400000 },
    },
  ];

  const customers: any[] = [];

  for (const c of customerDefs) {
    const { user, address, city, district, region, guarantor, ...customerData } = c;
    const created = await prisma.customer.create({
      data: {
        ...customerData,
        id: uuidv4(),
        createdById: admin.id,
        dateOfBirth: dayjs().subtract(30 + Math.floor(Math.random() * 20), 'year').toDate(),
        addresses: {
          create: { id: uuidv4(), type: 'HOME', address, city, district, region, isPrimary: true },
        },
        ...(guarantor ? {
          guarantors: {
            create: { id: uuidv4(), ...guarantor, email: `${guarantor.firstName.toLowerCase()}.${guarantor.lastName.toLowerCase()}@example.com` },
          },
        } : {}),
      },
      include: { addresses: true, guarantors: true },
    });
    customers.push(created);
    console.log(`  Created customer: ${c.firstName} ${c.lastName} (${c.customerNo})`);
  }

  // ── Loan Applications ──────────────────────────────────────
  const appDefs = [
    { customer: customers[0], product: loanProducts['SL-001'], amount: 500000, duration: 6, purpose: 'Home renovation', status: LoanStatus.APPROVED, assignedTo: officer, notes: 'Good credit history' },
    { customer: customers[1], product: loanProducts['BL-001'], amount: 2000000, duration: 12, purpose: 'Business expansion - new retail outlet', status: LoanStatus.APPROVED, assignedTo: officer, notes: 'Strong business plan' },
    { customer: customers[2], product: loanProducts['EM-001'], amount: 200000, duration: 3, purpose: 'Medical emergency', status: LoanStatus.PENDING, assignedTo: null, notes: null },
    { customer: customers[3], product: loanProducts['AG-001'], amount: 1000000, duration: 12, purpose: 'Farm equipment purchase', status: LoanStatus.REVIEW, assignedTo: officer, notes: 'Need farm inspection report' },
    { customer: customers[4], product: loanProducts['ST-001'], amount: 500000, duration: 24, purpose: 'University tuition fees', status: LoanStatus.APPROVED, assignedTo: officer, notes: 'Enrolled at University of Malawi' },
    { customer: customers[5], product: loanProducts['SL-001'], amount: 300000, duration: 6, purpose: 'Car repairs', status: LoanStatus.PENDING, assignedTo: null, notes: null },
    { customer: customers[6], product: loanProducts['EM-001'], amount: 100000, duration: 2, purpose: 'Emergency home repairs', status: LoanStatus.VERIFICATION, assignedTo: officer, notes: 'Verify employment status' },
    { customer: customers[7], product: loanProducts['BL-001'], amount: 1500000, duration: 12, purpose: 'Bakery equipment upgrade', status: LoanStatus.REVIEW, assignedTo: officer, notes: 'Promising business' },
  ];

  const applications: any[] = [];
  for (const a of appDefs) {
    const app = await prisma.loanApplication.create({
      data: {
        id: uuidv4(),
        applicationNo: `APP-${String(applications.length + 1).padStart(5, '0')}`,
        customerId: a.customer.id,
        productId: a.product.id,
        amount: a.amount,
        duration: a.duration,
        purpose: a.purpose,
        status: a.status,
        assignedToId: a.assignedTo?.id ?? null,
        notes: a.notes,
        submittedAt: dayjs().subtract(14 + Math.floor(Math.random() * 30), 'day').toDate(),
      },
    });

    if (a.status === LoanStatus.APPROVED) {
      await prisma.loanApplication.update({
        where: { id: app.id },
        data: {
          reviewedById: manager.id,
          reviewedAt: dayjs().subtract(10, 'day').toDate(),
          approvedById: manager.id,
          approvedAt: dayjs().subtract(7, 'day').toDate(),
          status: LoanStatus.APPROVED,
        },
      });
    }

    applications.push(app);
  }
  console.log(`  Created ${applications.length} loan applications`);

  // ── Loans (for approved apps) ──────────────────────────────
  const approvedApps = applications.filter(a => a.status === LoanStatus.APPROVED);
  type CustomerInfo = typeof customers[0];

  interface LoanDef {
    appIdx: number;
    amount: number;
    rate: number;
    duration: number;
    feePct: number;
    disbursedDaysAgo: number;
    paidInstallments: number;
  }

  const loanDefs: LoanDef[] = [
    { appIdx: 0, amount: 500000, rate: 8.5, duration: 6, feePct: 2.0, disbursedDaysAgo: 120, paidInstallments: 2 },
    { appIdx: 1, amount: 2000000, rate: 12.0, duration: 12, feePct: 2.5, disbursedDaysAgo: 90, paidInstallments: 1 },
    { appIdx: 2, amount: 500000, rate: 6.0, duration: 24, feePct: 1.0, disbursedDaysAgo: 180, paidInstallments: 4 },
  ];

  const loans: any[] = [];
  for (const ld of loanDefs) {
    const app = approvedApps[ld.appIdx];
    const cust = customers.find(c => c.id === app.customerId)!;
    const { totalPayable, monthlyPayment, processingFee, totalInterest, principalPerInstallment, interestPerInstallment } =
      computeFlatRateLoan(ld.amount, ld.rate, ld.duration, ld.feePct);

    const disbursedAt = dayjs().subtract(ld.disbursedDaysAgo, 'day');
    const firstPaymentDate = disbursedAt.add(1, 'month');

    const paidAmount = Math.round((monthlyPayment * ld.paidInstallments) * 100) / 100;
    const balance = Math.round((totalPayable - paidAmount) * 100) / 100;

    const loan = await prisma.loan.create({
      data: {
        id: uuidv4(),
        loanNo: `L-${String(loans.length + 1).padStart(5, '0')}`,
        applicationId: app.id,
        customerId: cust.id,
        amount: ld.amount,
        interestRate: ld.rate,
        duration: ld.duration,
        totalPayable,
        monthlyPayment,
        processingFee,
        disbursedAt: disbursedAt.toDate(),
        disbursedById: officer.id,
        firstPaymentDate: firstPaymentDate.toDate(),
        maturityDate: disbursedAt.add(ld.duration, 'month').toDate(),
        status: LoanStatus.ACTIVE,
        paidAmount,
        balance,
        penaltyAmount: 0,
        isOverdue: false,
        overdueDays: 0,
      },
    });

    // Generate schedule
    const schedules = generateSchedule(loan.id, ld.amount, ld.duration, totalInterest, principalPerInstallment, interestPerInstallment, disbursedAt);

    for (let i = 0; i < schedules.length; i++) {
      const isPaid = i < ld.paidInstallments;
      const paidDate = isPaid ? disbursedAt.add(i + 1, 'month').add(1, 'day').toDate() : null;

      await prisma.loanSchedule.create({
        data: {
          ...schedules[i],
          isPaid,
          ...(isPaid ? { paidAt: paidDate, paidAmount: schedules[i].amount } : {}),
        },
      });
    }

    // Create payments for paid installments
    let cumulativePrincipal = 0;
    let cumulativeInterest = 0;
    for (let i = 0; i < ld.paidInstallments; i++) {
      const s = schedules[i];
      cumulativePrincipal += s.principal;
      cumulativeInterest += s.interest;

      await prisma.payment.create({
        data: {
          id: uuidv4(),
          paymentNo: `PAY-${String(loans.length * 10 + i + 1).padStart(5, '0')}`,
          loanId: loan.id,
          amount: s.amount,
          principal: s.principal,
          interest: s.interest,
          penalty: 0,
          method: PaymentMethod.BANK_TRANSFER,
          reference: `TRX-${loan.loanNo}-${i + 1}`,
          status: PaymentStatus.COMPLETED,
          receivedById: accountant.id,
          receivedAt: disbursedAt.add(i + 1, 'month').add(1, 'day').toDate(),
          notes: `Auto payment - installment ${i + 1}`,
        },
      });

      await prisma.transaction.create({
        data: {
          id: uuidv4(),
          loanId: loan.id,
          type: 'PAYMENT',
          amount: s.amount,
          reference: `TRX-${loan.loanNo}-${i + 1}`,
          notes: `Installment ${i + 1} payment received`,
        },
      });
    }

    // Create disbursement transaction
    await prisma.transaction.create({
      data: {
        id: uuidv4(),
        loanId: loan.id,
        type: 'DISBURSEMENT',
        amount: ld.amount,
        reference: `DISB-${loan.loanNo}`,
        notes: `Loan disbursement to ${cust.firstName} ${cust.lastName}`,
      },
    });

    loans.push(loan);
    console.log(`  Created loan: ${loan.loanNo} - ${cust.firstName} ${cust.lastName} (${ld.amount})`);
  }

  // ── Overdue loan on Customer 6 (Joseph Ngoma) ─────────────
  const overdueAmount = 100000;
  const overdueDuration = 2;
  const overdueRate = 15.0;
  const overdueFeePct = 3.0;
  const overdueOLd = computeFlatRateLoan(overdueAmount, overdueRate, overdueDuration, overdueFeePct);

  const overdueApp = await prisma.loanApplication.create({
    data: {
      id: uuidv4(),
      applicationNo: 'APP-00009',
      customerId: customers[6].id,
      productId: loanProducts['EM-001'].id,
      amount: overdueAmount,
      duration: overdueDuration,
      purpose: 'Emergency home repairs',
      status: LoanStatus.ACTIVE,
      assignedToId: collector.id,
      reviewedById: manager.id,
      reviewedAt: dayjs().subtract(70, 'day').toDate(),
      approvedById: manager.id,
      approvedAt: dayjs().subtract(67, 'day').toDate(),
      submittedAt: dayjs().subtract(75, 'day').toDate(),
      notes: 'Customer unresponsive since disbursement',
    },
  });

  const overdueDisbursed = dayjs().subtract(60, 'day');
  const overdueLoan = await prisma.loan.create({
    data: {
      id: uuidv4(),
      loanNo: 'L-00004',
      applicationId: overdueApp.id,
      customerId: customers[6].id,
      amount: overdueAmount,
      interestRate: overdueRate,
      duration: overdueDuration,
      totalPayable: overdueOLd.totalPayable,
      monthlyPayment: overdueOLd.monthlyPayment,
      processingFee: overdueOLd.processingFee,
      disbursedAt: overdueDisbursed.toDate(),
      disbursedById: officer.id,
      firstPaymentDate: overdueDisbursed.add(1, 'month').toDate(),
      maturityDate: overdueDisbursed.add(overdueDuration, 'month').toDate(),
      status: LoanStatus.ACTIVE,
      paidAmount: 0,
      balance: overdueOLd.totalPayable,
      penaltyAmount: 5000,
      isOverdue: true,
      overdueDays: 30,
      recoveryStage: RecoveryStage.STAGE_1_30,
    },
  });

  // Overdue schedule (both installments unpaid)
  const overdueSchedules = generateSchedule(overdueLoan.id, overdueAmount, overdueDuration, overdueOLd.totalInterest, overdueOLd.principalPerInstallment, overdueOLd.interestPerInstallment, overdueDisbursed);
  for (const s of overdueSchedules) {
    await prisma.loanSchedule.create({ data: s });
  }

  await prisma.transaction.create({
    data: {
      id: uuidv4(),
      loanId: overdueLoan.id,
      type: 'DISBURSEMENT',
      amount: overdueAmount,
      reference: `DISB-L-00004`,
      notes: 'Emergency loan disbursement',
    },
  });

  // Collection record for overdue loan
  await prisma.collection.create({
    data: {
      id: uuidv4(),
      loanId: overdueLoan.id,
      collectorId: collector.id,
      amount: overdueOLd.totalPayable,
      notes: 'Customer not reachable. Multiple call attempts made.',
      status: PaymentStatus.PENDING,
    },
  });

  console.log(`  Created overdue loan: L-00004 - Joseph Ngoma (overdue ${overdueLoan.overdueDays} days)`);

  // ── Closed Loan Example ─────────────────────────────────────
  const closedAmount = 200000;
  const closedDuration = 3;
  const closedRate = 15.0;
  const closedFeePct = 3.0;
  const closedLd = computeFlatRateLoan(closedAmount, closedRate, closedDuration, closedFeePct);

  const closedApp = await prisma.loanApplication.create({
    data: {
      id: uuidv4(),
      applicationNo: 'APP-00010',
      customerId: customers[5].id,
      productId: loanProducts['EM-001'].id,
      amount: closedAmount,
      duration: closedDuration,
      purpose: 'Medical bills',
      status: LoanStatus.CLOSED,
      assignedToId: officer.id,
      reviewedById: manager.id,
      reviewedAt: dayjs().subtract(200, 'day').toDate(),
      approvedById: manager.id,
      approvedAt: dayjs().subtract(197, 'day').toDate(),
      submittedAt: dayjs().subtract(205, 'day').toDate(),
    },
  });

  const closedDisbursed = dayjs().subtract(190, 'day');
  const closedLoan = await prisma.loan.create({
    data: {
      id: uuidv4(),
      loanNo: 'L-00005',
      applicationId: closedApp.id,
      customerId: customers[5].id,
      amount: closedAmount,
      interestRate: closedRate,
      duration: closedDuration,
      totalPayable: closedLd.totalPayable,
      monthlyPayment: closedLd.monthlyPayment,
      processingFee: closedLd.processingFee,
      disbursedAt: closedDisbursed.toDate(),
      disbursedById: officer.id,
      firstPaymentDate: closedDisbursed.add(1, 'month').toDate(),
      maturityDate: closedDisbursed.add(closedDuration, 'month').toDate(),
      status: LoanStatus.CLOSED,
      paidAmount: closedLd.totalPayable,
      balance: 0,
      penaltyAmount: 0,
      closedAt: closedDisbursed.add(closedDuration + 2, 'day').toDate(),
    },
  });

  const closedSchedules = generateSchedule(closedLoan.id, closedAmount, closedDuration, closedLd.totalInterest, closedLd.principalPerInstallment, closedLd.interestPerInstallment, closedDisbursed);
  for (let i = 0; i < closedSchedules.length; i++) {
    const s = closedSchedules[i];
    await prisma.loanSchedule.create({
      data: {
        ...s,
        isPaid: true,
        paidAt: closedDisbursed.add(i + 1, 'month').add(1, 'day').toDate(),
        paidAmount: s.amount,
      },
    });

    await prisma.payment.create({
      data: {
        id: uuidv4(),
        paymentNo: `PAY-${50 + i + 1}`,
        loanId: closedLoan.id,
        amount: s.amount,
        principal: s.principal,
        interest: s.interest,
        penalty: 0,
        method: PaymentMethod.CASH,
        reference: `CSH-${closedLoan.loanNo}-${i + 1}`,
        status: PaymentStatus.COMPLETED,
        receivedById: accountant.id,
        receivedAt: closedDisbursed.add(i + 1, 'month').add(1, 'day').toDate(),
        notes: `Final payment - installment ${i + 1}`,
      },
    });
  }

  await prisma.transaction.create({
    data: { id: uuidv4(), loanId: closedLoan.id, type: 'DISBURSEMENT', amount: closedAmount, reference: `DISB-L-00005`, notes: 'Emergency loan disbursement' },
  });

  console.log(`  Created closed loan: L-00005 - Sarah Phiri (fully paid)`);

  // ── Account Ledger Entries ─────────────────────────────────
  const ledgerEntries = [
    { transactionNo: 'GL-00001', type: 'DISBURSEMENT', amount: 500000, description: 'Loan disbursement - John Doe', referenceId: loans[0]?.id },
    { transactionNo: 'GL-00002', type: 'DISBURSEMENT', amount: 2000000, description: 'Loan disbursement - Mary Banda', referenceId: loans[1]?.id },
    { transactionNo: 'GL-00003', type: 'DISBURSEMENT', amount: 500000, description: 'Loan disbursement - David Mwale', referenceId: loans[2]?.id },
    { transactionNo: 'GL-00004', type: 'PAYMENT', amount: 86875, description: 'Loan repayment - John Doe (Installment 1)', referenceId: loans[0]?.id },
    { transactionNo: 'GL-00005', type: 'PAYMENT', amount: 86875, description: 'Loan repayment - John Doe (Installment 2)', referenceId: loans[0]?.id },
    { transactionNo: 'GL-00006', type: 'PAYMENT', amount: 186667, description: 'Loan repayment - Mary Banda (Installment 1)', referenceId: loans[1]?.id },
    { transactionNo: 'GL-00007', type: 'PAYMENT', amount: 23333, description: 'Loan repayment - David Mwale (Installment 1)', referenceId: loans[2]?.id },
    { transactionNo: 'GL-00008', type: 'PAYMENT', amount: 23333, description: 'Loan repayment - David Mwale (Installment 2)', referenceId: loans[2]?.id },
    { transactionNo: 'GL-00009', type: 'PAYMENT', amount: 23333, description: 'Loan repayment - David Mwale (Installment 3)', referenceId: loans[2]?.id },
    { transactionNo: 'GL-00010', type: 'PAYMENT', amount: 23334, description: 'Loan repayment - David Mwale (Installment 4)', referenceId: loans[2]?.id },
    { transactionNo: 'GL-00011', type: 'DISBURSEMENT', amount: 100000, description: 'Loan disbursement - Joseph Ngoma', referenceId: overdueLoan.id },
    { transactionNo: 'GL-00012', type: 'DISBURSEMENT', amount: 200000, description: 'Loan disbursement - Sarah Phiri', referenceId: closedLoan.id },
    { transactionNo: 'GL-00013', type: 'PAYMENT', amount: 68667, description: 'Loan repayment - Sarah Phiri (Installment 1)', referenceId: closedLoan.id },
    { transactionNo: 'GL-00014', type: 'PAYMENT', amount: 68667, description: 'Loan repayment - Sarah Phiri (Installment 2)', referenceId: closedLoan.id },
    { transactionNo: 'GL-00015', type: 'PAYMENT', amount: 68666, description: 'Loan repayment - Sarah Phiri (Installment 3)', referenceId: closedLoan.id },
  ];

  for (const entry of ledgerEntries) {
    await prisma.accountLedger.create({
      data: { id: uuidv4(), ...entry, createdById: accountant.id },
    });
  }
  console.log(`  Created ${ledgerEntries.length} ledger entries`);

  // ── Notifications ──────────────────────────────────────────
  const notificationDefs = [
    { userId: staffUsers.customerUser.id, type: NotificationType.EMAIL, channel: NotificationChannel.LOAN_APPROVAL, title: 'Loan Approved', message: 'Your salary loan of MWK 500,000 has been approved and will be disbursed shortly.' },
    { userId: maryUser.id, type: NotificationType.SMS, channel: NotificationChannel.LOAN_APPROVAL, title: 'Loan Approved', message: 'Your business loan of MWK 2,000,000 has been approved.' },
    { userId: davidUser.id, type: NotificationType.EMAIL, channel: NotificationChannel.LOAN_APPROVAL, title: 'Student Loan Approved', message: 'Your student loan of MWK 500,000 has been approved for tuition.' },
    { userId: staffUsers.customerUser.id, type: NotificationType.SMS, channel: NotificationChannel.PAYMENT_REMINDER, title: 'Payment Reminder', message: 'Your loan payment of MWK 86,875 is due in 3 days.' },
    { userId: (await prisma.user.findUnique({ where: { email: 'joseph.ngoma@example.com' } }))!.id, type: NotificationType.SMS, channel: NotificationChannel.OVERDUE_NOTICE, title: 'Overdue Notice', message: 'Your emergency loan payment is 30 days overdue. Please contact our collections team.' },
    { userId: staffUsers.customerUser.id, type: NotificationType.EMAIL, channel: NotificationChannel.DISBURSEMENT, title: 'Loan Disbursed', message: 'Your loan of MWK 500,000 has been disbursed to your account.' },
    { userId: maryUser.id, type: NotificationType.SMS, channel: NotificationChannel.DISBURSEMENT, title: 'Loan Disbursed', message: 'Your business loan of MWK 2,000,000 has been disbursed.' },
    { userId: staffUsers.customerUser.id, type: NotificationType.PUSH, channel: NotificationChannel.GENERAL, title: 'Welcome', message: 'Welcome to Loan Management System. Explore your dashboard for details.' },
  ];

  for (const notif of notificationDefs) {
    await prisma.notification.create({
      data: { id: uuidv4(), ...notif, isRead: Math.random() > 0.5, sentAt: dayjs().subtract(Math.floor(Math.random() * 10), 'day').toDate() },
    });
  }
  console.log(`  Created ${notificationDefs.length} notifications`);

  // ── Audit Logs ─────────────────────────────────────────────
  const auditDefs = [
    { userId: admin.id, action: 'USER_LOGIN', entity: 'User', entityId: admin.id, details: { ip: '192.168.1.100' } },
    { userId: admin.id, action: 'CREATE_CUSTOMER', entity: 'Customer', entityId: customers[0]?.id, details: { customerNo: 'CUST-00001' } },
    { userId: officer.id, action: 'REVIEW_APPLICATION', entity: 'LoanApplication', entityId: applications[0]?.id, details: { status: 'APPROVED' } },
    { userId: manager.id, action: 'APPROVE_LOAN', entity: 'LoanApplication', entityId: applications[0]?.id, details: { amount: 500000 } },
    { userId: officer.id, action: 'DISBURSE_LOAN', entity: 'Loan', entityId: loans[0]?.id, details: { loanNo: 'L-00001' } },
    { userId: accountant.id, action: 'RECORD_PAYMENT', entity: 'Payment', details: { amount: 86875 } },
    { userId: admin.id, action: 'SYSTEM_CONFIG', entity: 'System', details: { setting: 'interest_rate_updated' } },
    { userId: collector.id, action: 'ASSIGN_COLLECTION', entity: 'Collection', entityId: overdueLoan.id, details: { loanNo: 'L-00004', overdueDays: 30 } },
  ];

  for (const audit of auditDefs) {
    await prisma.auditLog.create({
      data: { id: uuidv4(), ...audit, ip: '192.168.1.1', userAgent: 'Mozilla/5.0', createdAt: dayjs().subtract(Math.floor(Math.random() * 30), 'day').toDate() },
    });
  }
  console.log(`  Created ${auditDefs.length} audit logs`);

  // ── Login History ──────────────────────────────────────────
  const loginEntries = [
    { userId: admin.id, ip: '192.168.1.100', device: 'Windows Desktop', userAgent: 'Chrome 120' },
    { userId: officer.id, ip: '192.168.1.101', device: 'MacBook Pro', userAgent: 'Safari 17' },
    { userId: staffUsers.customerUser.id, ip: '10.0.0.55', device: 'iPhone 15', userAgent: 'Mobile Safari' },
    { userId: maryUser.id, ip: '10.0.0.56', device: 'Samsung Galaxy', userAgent: 'Chrome Mobile' },
    { userId: manager.id, ip: '192.168.1.102', device: 'Windows Laptop', userAgent: 'Firefox 121' },
  ];

  for (const entry of loginEntries) {
    await prisma.loginHistory.create({
      data: { id: uuidv4(), ...entry, success: true, createdAt: dayjs().subtract(Math.floor(Math.random() * 7), 'day').toDate() },
    });
  }
  console.log(`  Created ${loginEntries.length} login history entries`);

  console.log('\nSeed completed successfully!');
  printCredentials();
}

function printCredentials() {
  console.log('---');
  console.log('Login credentials (all use password: Admin@123):');
  console.log('  Super Admin:    admin@loanmanagement.com');
  console.log('  Branch Manager: manager@loanmanagement.com');
  console.log('  Loan Officer:   officer@loanmanagement.com');
  console.log('  Accountant:     accountant@loanmanagement.com');
  console.log('  Collector:      collector@loanmanagement.com');
  console.log('  Customer (John Doe):  customer@loanmanagement.com');
  console.log('  Customer (Mary Banda): mary.banda@example.com');
  console.log('  Customer (others):  See seed file for full list');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
