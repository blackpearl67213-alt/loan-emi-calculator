import React, { useState } from "react";
import { calculateEMI } from "./emi";

const fmt = (v) => "₹" + v.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function App() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  function onCalculate() {
    const P = Number(amount), R = Number(rate), Y = Number(years);
    if (!amount || !rate || !years) return setError("Please enter all fields."), setResult(null);
    if (isNaN(P) || isNaN(R) || isNaN(Y)) return setError("Please enter numbers only."), setResult(null);
    if (P <= 0) return setError("Loan amount must be greater than 0."), setResult(null);
    if (R < 0) return setError("Interest rate cannot be negative."), setResult(null);
    if (Y <= 0) return setError("Tenure must be greater than 0."), setResult(null);
    setError("");
    setResult(calculateEMI(P, R, Math.round(Y * 12)));
  }

  return (
    <main style={{fontFamily:"sans-serif",maxWidth:420,margin:"40px auto",padding:20}}>
      <h1>Loan EMI Calculator</h1>
      <label>Loan amount (₹)<br/><input type="number" value={amount} onChange={e=>setAmount(e.target.value)} placeholder="100000"/></label><br/><br/>
      <label>Interest rate (% per year)<br/><input type="number" step="0.1" value={rate} onChange={e=>setRate(e.target.value)} placeholder="12"/></label><br/><br/>
      <label>Tenure (years)<br/><input type="number" step="0.5" value={years} onChange={e=>setYears(e.target.value)} placeholder="1"/></label><br/><br/>
      <button onClick={onCalculate}>Calculate EMI</button>
      {error && <p style={{color:"red"}}>{error}</p>}
      {result && <div><p>Monthly EMI: <b>{fmt(result.emi)}</b></p><p>Total interest: <b>{fmt(result.totalInterest)}</b></p><p>Total payment: <b>{fmt(result.totalPayment)}</b></p></div>}
    </main>
  );
}
