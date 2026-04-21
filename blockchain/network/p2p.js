import WebSocket from 'ws';
import Blockchain from '../core/blockchain.js';
import config from '../utils/config.js';

class P2PServer {
    constructor(blockchain) {
        this.blockchain = blockchain;
        this.sockets = [];
        this.server = null;
    }

    listen(port) {
        this.server = new WebSocket.Server({ port: port });
        this.server.on('connection', (socket) => this.connectSocket(socket));
        console.log(`Listening for peer-to-peer connections on: ${port}`);
    }

    connectToPeers(newPeers) {
        newPeers.forEach((peer) => {
            const socket = new WebSocket(peer);
            socket.on('open', () => this.connectSocket(socket));
            socket.on('error', (error) => {
                console.error('Connection error:', error);
            });
        });
    }

    connectSocket(socket) {
        this.sockets.push(socket);
        console.log('Socket connected');

        this.messageHandler(socket);
        this.sendChain(socket);
    }

    messageHandler(socket) {
        socket.on('message', (message) => {
            const data = JSON.parse(message);
            
            switch(data.type) {
                case 'CHAIN':
                    this.blockchain.replaceChain(data.chain);
                    break;
                case 'TRANSACTION':
                    this.blockchain.addTransaction(data.transaction);
                    break;
                case 'CLEAR_TRANSACTIONS':
                    this.blockchain.pendingTransactions = [];
                    break;
            }
        });
    }

    sendChain(socket) {
        socket.send(JSON.stringify({
            type: 'CHAIN',
            chain: this.blockchain.chain
        }));
    }

    syncChains() {
        this.sockets.forEach((socket) => this.sendChain(socket));
    }

    broadcastTransaction(transaction) {
        this.sockets.forEach((socket) => {
            socket.send(JSON.stringify({
                type: 'TRANSACTION',
                transaction: transaction
            }));
        });
    }

    broadcastClearTransactions() {
        this.sockets.forEach((socket) => {
            socket.send(JSON.stringify({
                type: 'CLEAR_TRANSACTIONS'
            }));
        });
    }
}

export default P2PServer;