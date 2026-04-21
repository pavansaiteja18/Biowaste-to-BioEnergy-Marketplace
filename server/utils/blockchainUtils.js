
import fetch from 'node-fetch';

const BLOCKCHAIN_API = process.env.BLOCKCHAIN_API_URL || 'http://localhost:3001';

/**
 * Record a transaction on the blockchain
 * @param {Object} transaction - The transaction data from our database
 * @returns {Promise<Object>} - Blockchain transaction response
 */
export const recordOnBlockchain = async (transaction) => {
  try {
    console.log('Recording transaction on blockchain:', transaction._id);
    
    const blockchainTx = {
      from: transaction.user.toString(),
      to: "system",
      amount: transaction.amount,
      type: transaction.transactionType,
      metadata: {
        description: transaction.description,
        originalId: transaction._id.toString(),
        status: transaction.status
      },
      timestamp: transaction.createdAt || new Date()
    };
    
    const response = await fetch(`${BLOCKCHAIN_API}/transactions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(blockchainTx),
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Blockchain API error: ${response.status} - ${errorText}`);
    }
    
    const result = await response.json();
    console.log('Transaction recorded on blockchain:', result.hash);
    
    return result;
  } catch (error) {
    console.error('Failed to record transaction on blockchain:', error);
    // We'll continue with the regular transaction flow even if blockchain recording fails
    return { error: error.message, recorded: false };
  }
};

/**
 * Verify a transaction on the blockchain
 * @param {string} txHash - Blockchain transaction hash
 * @returns {Promise<Object>} - Verification result
 */
export const verifyBlockchainTransaction = async (txHash) => {
  try {
    const response = await fetch(`${BLOCKCHAIN_API}/transactions/${txHash}`);
    
    if (!response.ok) {
      throw new Error(`Blockchain verification failed: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Transaction verification error:', error);
    return { verified: false, error: error.message };
  }
};

/**
 * Get blockchain status
 * @returns {Promise<Object>} - Blockchain status
 */
export const getBlockchainStatus = async () => {
  try {
    const response = await fetch(`${BLOCKCHAIN_API}/status`);
    
    if (!response.ok) {
      throw new Error(`Blockchain status check failed: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Blockchain status check error:', error);
    return { status: 'unavailable', error: error.message };
  }
};
