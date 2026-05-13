export interface LoanInput {
  amount: number;
  interestRate: number;
  duration: number;
  durationUnit: 'MONTHS' | 'WEEKS' | 'YEARS';
  repaymentFrequency: 'MONTHLY' | 'WEEKLY' | 'BIWEEKLY';
  processingFee: number;
}

export interface AmortizationRow {
  installment: number;
  dueDate: Date;
  amount: number;
  principal: number;
  interest: number;
  balance: number;
}

export class LoanCalculator {
  static calculateEMI(amount: number, rate: number, tenure: number): number {
    const monthlyRate = rate / 100 / 12;
    const emi = (amount * monthlyRate * Math.pow(1 + monthlyRate, tenure)) /
      (Math.pow(1 + monthlyRate, tenure) - 1);
    return Math.round(emi * 100) / 100;
  }

  static generateAmortizationSchedule(input: LoanInput): AmortizationRow[] {
    const { amount, interestRate, duration, processingFee } = input;
    const totalMonths = duration;
    const monthlyRate = interestRate / 100 / 12;
    const emi = this.calculateEMI(amount, interestRate, totalMonths);
    const schedule: AmortizationRow[] = [];
    let balance = amount;

    for (let i = 1; i <= totalMonths; i++) {
      const interest = Math.round(balance * monthlyRate * 100) / 100;
      let principal = Math.round((emi - interest) * 100) / 100;
      if (i === totalMonths) {
        principal = balance;
      }
      balance = Math.round((balance - principal) * 100) / 100;
      if (balance < 0) balance = 0;

      const dueDate = new Date();
      dueDate.setMonth(dueDate.getMonth() + i);

      schedule.push({
        installment: i,
        dueDate,
        amount: emi,
        principal,
        interest,
        balance,
      });
    }

    return schedule;
  }

  static calculateTotalPayable(emi: number, tenure: number, processingFeeAmount: number): number {
    return Math.round((emi * tenure + processingFeeAmount) * 100) / 100;
  }

  static calculatePenalty(overdueAmount: number, penaltyRate: number, overdueDays: number): number {
    const dailyPenaltyRate = penaltyRate / 100 / 365;
    return Math.round((overdueAmount * dailyPenaltyRate * overdueDays) * 100) / 100;
  }

  static calculateLatePaymentFee(emiAmount: number, daysOverdue: number): number {
    if (daysOverdue <= 0) return 0;
    const feeRate = 0.005;
    const fee = emiAmount * feeRate * Math.min(daysOverdue, 30);
    return Math.round(fee * 100) / 100;
  }
}
