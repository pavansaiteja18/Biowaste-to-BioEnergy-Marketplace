import { useBlockchain as useBC } from '../context/BlockchainContext';

export const useBlockchain = () => {
  const { blocks, pendingTxs, isLoading, refreshData } = useBC();

  const getBlock = (hashOrIndex) => {
    return blocks.find(block => 
      block.hash === hashOrIndex || block.index === hashOrIndex
    );
  };

  return {
    blocks,
    pendingTxs,
    isLoading,
    refreshData,
    getBlock
  };
};