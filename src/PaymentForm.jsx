import React, { useState } from 'react';
import { apiRequest } from './api';

export default function PaymentForm({ onResult }) {
  const [amount, setAmount] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await apiRequest('/payment', {
        method: 'POST',
        body: JSON.stringify({ amount, cardNumber, expiry, cvv })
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
      <h2>Process Payment</h2>
      <input type="number" placeholder="Amount" value={amount} onChange={e => setAmount(e.target.value)} required />
      <input type="text" placeholder="Card Number" value={cardNumber} onChange={e => setCardNumber(e.target.value)} required />
      <input type="text" placeholder="Expiry (MM/YY)" value={expiry} onChange={e => setExpiry(e.target.value)} required />
      <input type="password" placeholder="CVV" value={cvv} onChange={e => setCvv(e.target.value)} required />
      <button type="submit" disabled={loading}>{loading ? 'Processing...' : 'Pay'}</button>
    </form>
  );
}
