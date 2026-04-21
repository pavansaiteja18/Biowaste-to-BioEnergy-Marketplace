const config = {
    difficulty: 4, // Number of leading zeros required in hash
    miningReward: 10, // Reward for mining a block
    port: 3001, // Default API port
    p2pPort: 5001, // Default P2P port
    peers: process.env.PEERS ? process.env.PEERS.split(',') : [],
    genesisBlock: {
        index: 0,
        timestamp: 1630000000000,
        transactions: [],
        previousHash: '0',
        nonce: 0,
        hash: '0000000000000000000000000000000000000000000000000000000000000000'
    }
};

export default config;