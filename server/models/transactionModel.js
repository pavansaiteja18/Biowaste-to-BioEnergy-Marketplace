
import mongoose from 'mongoose';

const transactionSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    transactionType: {
      type: String,
      required: [true, 'Please add a transaction type'],
      enum: ['deposit', 'withdrawal', 'purchase', 'sale', 'refund', 'fee'],
    },
    amount: {
      type: Number,
      required: [true, 'Please add an amount'],
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
    },
    status: {
      type: String,
      enum: ['pending', 'completed', 'failed', 'cancelled'],
      default: 'pending',
    },
    blockchainTxHash: {
      type: String,
      default: null,
    },
    blockchainStatus: {
      type: String,
      enum: ['pending', 'recorded', 'verified', 'failed', null],
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model('Transaction', transactionSchema);
