import { useState } from 'react';
import { toast } from 'sonner';

export const useTransaction = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [transactionStatus, setTransactionStatus] = useState(null);

  const sendTransaction = async (transactionData) => {
    setIsLoading(true);
    setTransactionStatus('pending');
    
    try {
      const response = await fetch(`${import.meta.env.VITE_BLOCKCHAIN_API}/transactions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...transactionData,
          timestamp: Date.now()
        })
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      const result = await response.json();
      setTransactionStatus('confirmed');
      toast.success('Transaction mined successfully');
      return result;
    } catch (error) {
      setTransactionStatus('failed');
      toast.error(`Transaction failed: ${error.message}`);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const fetchTransaction = async (txHash) => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_BLOCKCHAIN_API}/transactions/${txHash}`
      );
      if (!response.ok) throw new Error('Transaction not found');
      return await response.json();
    } catch (error) {
      toast.error(error.message);
      throw error;
    }
  };

  return {
    sendTransaction,
    fetchTransaction,
    isLoading,
    transactionStatus,
    resetStatus: () => setTransactionStatus(null)
  };
};