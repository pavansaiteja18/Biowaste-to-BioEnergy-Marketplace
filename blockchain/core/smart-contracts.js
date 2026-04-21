class SmartContract {
    static processSupplyChainTransaction(transaction, blockchain) {
        // Implement specific business logic for BioHarvest supply chain
        const { productId, batchNumber, location, temperature, humidity } = transaction.data;
        
        // Validate required fields
        if (!productId || !batchNumber) {
            throw new Error('Product ID and Batch Number are required');
        }
        
        // Additional validation logic can be added here
        
        return true;
    }
    
    static getProductHistory(blockchain, productId) {
        const history = [];
        
        for (const block of blockchain.chain) {
            for (const tx of block.transactions) {
                if (tx.data && tx.data.productId === productId) {
                    history.push({
                        blockIndex: block.index,
                        timestamp: block.timestamp,
                        transaction: tx
                    });
                }
            }
        }
        
        return history;
    }
}

module.exports = SmartContract;