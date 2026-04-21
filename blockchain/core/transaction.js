import { hash, getPublicKeyFromAddress, verifySignature } from '../utils/crypto.js';

export default class Transaction {
  constructor(fromAddress, toAddress, amount, data = {}) {
    this.fromAddress = fromAddress;
    this.toAddress = toAddress;
    this.amount = amount;
    this.timestamp = Date.now();
    this.data = data;
    this.signature = null;
  }

  calculateHash() {
    return hash(
      this.fromAddress + this.toAddress + this.amount + this.timestamp + JSON.stringify(this.data)
    );
  }

  signTransaction(signingKey) {
    if (signingKey.getPublic('hex') !== this.fromAddress) {
      throw new Error('You cannot sign transactions for other wallets!');
    }

    const hashTx = this.calculateHash();
    this.signature = signingKey.sign(hashTx, 'base64').toDER('hex');
  }

  isValid() {
    if (this.fromAddress === null) return true;
    if (!this.signature || this.signature.length === 0) {
      throw new Error('No signature in this transaction');
    }

    const publicKey = getPublicKeyFromAddress(this.fromAddress);
    return verifySignature(publicKey, this.calculateHash(), this.signature);
  }
}
