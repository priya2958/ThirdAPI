import React, { useState } from 'react';
import { apiRequest } from './api';

export default function StatusChecker({ onResult }) {
  const [transactionId, setTransactionId] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await apiRequest(`/status/${transactionId}`);
      onResult(data);
    } catch (err) {
      onResult({ error: true, message: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>Check Status</h2>
      <input type="text" placeholder="Transaction ID" value={transactionId} onChange={e => setTransactionId(e.target.value)} required />
      <button type="submit" disabled={loading}>{loading ? 'Checking...' : 'Check Status'}</button>
    </form>
  );
}
