import React, { useState } from "react";

const LoanCalculator = () => {
  const [amount, setAmount] = useState();
  const [rate, setRate] = useState();
  const [years, setYears] = useState();

  const principal = amount;
  const monthlyRate = rate / 12 / 100;
  const months = years * 12;


  const emi =
    (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
    (Math.pow(1 + monthlyRate, months) - 1);

  const totalPayment = emi * months;
  const totalInterest = totalPayment - principal;

  return (
    <div >
      <h2>Loan Calculator</h2>

      <div>
        <label>Loan Amount: </label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>

      <div>
        <label> Rate (%): </label>
        <input
          type="number"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
        />
      </div>

      <div>
        <label>(Years): </label>
        <input
          type="number"
          value={years}
          onChange={(e) => setYears(e.target.value)}
        />
      </div>

      <h3>Results:</h3>
      <p>Monthly EMI: ₹{emi.toFixed(2)}</p>
      <p>Total Interest: ₹{totalInterest.toFixed(2)}</p>
      <p>Total Payment: ₹{totalPayment.toFixed(2)}</p>
    </div>
  );
};

export default LoanCalculator;
