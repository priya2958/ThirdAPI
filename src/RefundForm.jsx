import React, { useState } from 'react';
import { apiRequest } from './api';

export default function RefundForm({ onResult }) {
  const [transactionId, setTransactionId] = useState('');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await apiRequest('/refund', {
        method: 'POST',
        body: JSON.stringify({ transactionId, amount })
      });
      onResult(data);
    } catch (err) {
      onResult({ error: true, message: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>Refund Payment</h2>
      <input type="text" placeholder="Transaction ID" value={transactionId} onChange={e => setTransactionId(e.target.value)} required />
      <input type="number" placeholder="Amount" value={amount} onChange={e => setAmount(e.target.value)} required />
      <button type="submit" disabled={loading}>{loading ? 'Processing...' : 'Refund'}</button>
    </form>
  );
}
