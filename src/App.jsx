import React, { useState } from 'react';
import PaymentForm from './PaymentForm';
import RefundForm from './RefundForm';
import StatusChecker from './StatusChecker';
import './App.css';

function ResultMessage({ result }) {
  if (!result) return null;
  return (
    <div className={`result ${result.error ? 'error' : 'success'}`}>
      {result.message}
      {result.transactionId && (
        <div>Transaction ID: <b>{result.transactionId}</b></div>
      )}
    </div>
  );
}

export default function App() {
  const [result, setResult] = useState(null);

  return (
    <div className="container">
      <h1>Payment Integration Service</h1>
      <div className="forms">
        <PaymentForm onResult={setResult} />
        <RefundForm onResult={setResult} />
        <StatusChecker onResult={setResult} />
      </div>
      <ResultMessage result={result} />
    </div>
  );
}
