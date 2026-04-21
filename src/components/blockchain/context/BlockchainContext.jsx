import { createContext, useContext, useEffect, useState } from 'react';
import { fetchBlocks, submitTransaction } from '../../services/blockchain';

const BlockchainContext = createContext();

export function BlockchainProvider({ children }) {
  const [blocks, setBlocks] = useState([]);
  const [pendingTxs, setPendingTxs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const refreshData = async () => {
    setIsLoading(true);
    try {
      const [chain, pending] = await Promise.all([
        fetchBlocks(),
        fetchPendingTransactions()
      ]);
      setBlocks(chain);
      setPendingTxs(pending);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
    const interval = setInterval(refreshData, 15000); // Auto-refresh
    return () => clearInterval(interval);
  }, []);

  return (
    <BlockchainContext.Provider value={{ blocks, pendingTxs, isLoading, refreshData }}>
      {children}
    </BlockchainContext.Provider>
  );
}

export const useBlockchain = () => useContext(BlockchainContext);