const { Transaction, Blockchain } = require('../core/blockchain');
const { validateSupplyChainData } = require('../utils/helpers');

class SupplyChainManager {
    constructor(blockchain) {
        this.blockchain = blockchain;
    }
    
    recordProductMovement(productData) {
        const validationErrors = validateSupplyChainData(productData);
        if (validationErrors) {
            throw new Error(`Invalid product data: ${validationErrors.join(', ')}`);
        }
        
        const transaction = new Transaction(
            productData.actor,
            productData.receiver || 'supply-chain',
            0, // No monetary value
            productData
        );
        
        return transaction;
    }
    
    getProductTrace(productId) {
        const trace = [];
        
        for (const block of this.blockchain.chain) {
            for (const tx of block.transactions) {
                if (tx.data && tx.data.productId === productId) {
                    trace.push({
                        block: block.index,
                        timestamp: block.timestamp,
                        from: tx.fromAddress,
                        data: tx.data
                    });
                }
            }
        }
        
        return trace.sort((a, b) => a.timestamp - b.timestamp);
    }
    
    verifyProductAuthenticity(productId, expectedProperties) {
        const trace = this.getProductTrace(productId);
        if (trace.length === 0) return false;
        
        const lastRecord = trace[trace.length - 1];
        for (const key in expectedProperties) {
            if (lastRecord.data[key] !== expectedProperties[key]) {
                return false;
            }
        }
        
        return true;
    }
}

module.exports = SupplyChainManager;