
import { useState } from 'react';
import { toast } from 'sonner';
import { getBlockchainStatus, verifyBlockchainTransaction } from '../../../utils/api';
import { useTransaction } from './useTransaction';

export const useBlockchainApi = () => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const { sendTransaction } = useTransaction();

  // Check blockchain status
  const checkStatus = async () => {
    setLoading(true);
    try {
      const result = await getBlockchainStatus();
      setStatus(result);
      return result;
    } catch (error) {
      toast.error(`Failed to check blockchain status: ${error.message}`);
      return { status: 'error', error: error.message };
    } finally {
      setLoading(false);
    }
  };

  // Verify a transaction on the blockchain
  const verifyTransaction = async (txHash) => {
    if (!txHash) {
      toast.error('Transaction hash is required');
      return null;
    }

    setLoading(true);
    try {
      const result = await verifyBlockchainTransaction(txHash);
      if (result.verified) {
        toast.success('Transaction verified on blockchain');
      }
      return result;
    } catch (error) {
      toast.error(`Verification failed: ${error.message}`);
      return { verified: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  // Create a new blockchain transaction
  const createBlockchainTransaction = async (txData) => {
    setLoading(true);
    try {
      // Use our existing hook to send transaction to blockchain
      const result = await sendTransaction(txData);
      toast.success('Transaction created on blockchain');
      return result;
    } catch (error) {
      toast.error(`Failed to create blockchain transaction: ${error.message}`);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    status,
    checkStatus,
    verifyTransaction,
    createBlockchainTransaction
  };
};
