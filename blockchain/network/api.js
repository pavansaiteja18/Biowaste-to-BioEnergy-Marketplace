import express from 'express';
import Blockchain from '../core/blockchain.js';
import Transaction from '../core/transaction.js';
import { Wallet } from '../utils/crypto.js';

const app = express();
app.use(express.json());

const blockchain = new Blockchain();

app.get('/api/chain', (req, res) => {
  res.json(blockchain);
});

app.post('/api/transaction', (req, res) => {
  const { from, to, amount, privateKey } = req.body;

  const wallet = new Wallet();
  wallet.loadFromPrivateKey(privateKey);

  const tx = new Transaction(from, to, amount);
  tx.signTransaction(wallet.getSigningKey());

  blockchain.addTransaction(tx);
  res.json({ message: 'Transaction added' });
});

app.get('/api/balance/:address', (req, res) => {
  const balance = blockchain.getBalanceOfAddress(req.params.address);
  res.json({ balance });
});

app.get('/api/mine/:address', (req, res) => {
  blockchain.minePendingTransactions(req.params.address);
  res.json({ message: 'Block mined' });
});

app.listen(5000, () => console.log('Blockchain API running on port 5000'));
