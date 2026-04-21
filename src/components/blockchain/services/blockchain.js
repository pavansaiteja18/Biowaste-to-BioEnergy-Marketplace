const BASE_URL = import.meta.env.VITE_BLOCKCHAIN_API;

export const fetchBlocks = async () => {
  const response = await fetch(`${BASE_URL}/blocks`);
  if (!response.ok) throw new Error('Failed to fetch blocks');
  return await response.json();
};

export const submitTransaction = async (txData) => {
  const response = await fetch(`${BASE_URL}/transactions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(txData)
  });
  if (!response.ok) throw new Error('Transaction failed');
  return await response.json();
};