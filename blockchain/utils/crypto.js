import pkg from 'elliptic';
const { ec: EC } = pkg;
import crypto from 'crypto';

const ec = new EC('secp256k1');

export function hash(data) {
  return crypto.createHash('sha256').update(data).digest('hex');
}

export function verifySignature(publicKey, dataHash, signature) {
  const key = ec.keyFromPublic(publicKey, 'hex');
  return key.verify(dataHash, signature);
}

export function getPublicKeyFromAddress(address) {
  return address;
}

export class Wallet {
  constructor() {
    this.keyPair = ec.genKeyPair();
    this.publicKey = this.keyPair.getPublic('hex');
    this.privateKey = this.keyPair.getPrivate('hex');
  }

  getSigningKey() {
    return ec.keyFromPrivate(this.privateKey, 'hex');
  }
}
