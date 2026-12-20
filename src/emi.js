export function calculateEMI(principal, annualRatePercent, tenureMonths) {
  if (principal <= 0 || tenureMonths <= 0 || annualRatePercent < 0) return null;
  if (annualRatePercent === 0) {
    const emi = principal / tenureMonths;
    return { emi, totalInterest: 0, totalPayment: principal };
  }
  const r = annualRatePercent / 12 / 100;
  const n = tenureMonths;
  const emi = principal * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
  const totalPayment = emi * n;
  return { emi, totalInterest: totalPayment - principal, totalPayment };
}
