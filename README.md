# Loan EMI Calculator

Small React web component to calculate loan EMI.

## Inputs
- Loan amount (₹)
- Interest rate (% per year)
- Tenure (years)

## Outputs
- Monthly EMI
- Total interest
- Total payment

## Formula
Monthly rate r = annual rate / 12 / 100, months n = years × 12
EMI = P × r × (1+r)^n / ((1+r)^n − 1)
If rate is 0%, EMI = P / n and total interest = 0.

## Example
₹1,00,000 at 12% for 1 year → EMI ₹8,884.88, total interest ₹6,618.55

## Validation / QA test cases
- Empty field → error, no calculation
- Zero/negative amount or tenure → error
- Negative interest → error
- 0% interest → EMI = amount / months
- Decimal rate (8.5%) → calculates correctly
- Known example above → matches expected result

## Run
npm install
npm start
