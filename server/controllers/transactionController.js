
import asyncHandler from 'express-async-handler';
import Transaction from '../models/transactionModel.js';
import { recordOnBlockchain } from '../utils/blockchainUtils.js';

// @desc    Get user transactions
// @route   GET /api/transactions
// @access  Private
const getTransactions = asyncHandler(async (req, res) => {
  const transactions = await Transaction.find({ user: req.user.id });
  res.status(200).json(transactions);
});

// @desc    Get single transaction
// @route   GET /api/transactions/:id
// @access  Private
const getTransactionById = asyncHandler(async (req, res) => {
  const transaction = await Transaction.findById(req.params.id);

  if (!transaction) {
    res.status(404);
    throw new Error('Transaction not found');
  }

  if (transaction.user.toString() !== req.user.id) {
    res.status(401);
    throw new Error('Not authorized');
  }

  res.status(200).json(transaction);
});

// @desc    Create new transaction
// @route   POST /api/transactions
// @access  Private
const createTransaction = asyncHandler(async (req, res) => {
  const { transactionType, amount, description, status } = req.body;

  if (!transactionType || !amount || !description) {
    res.status(400);
    throw new Error('Please provide all required fields');
  }

  // Create the transaction in our database
  const transaction = await Transaction.create({
    user: req.user.id,
    transactionType,
    amount,
    description,
    status: status || 'pending',
  });

  // Record the transaction on the blockchain (non-blocking)
  recordOnBlockchain(transaction)
    .then(blockchainResult => {
      if (blockchainResult.hash) {
        // If blockchain recording was successful, update the transaction with the hash
        return Transaction.findByIdAndUpdate(
          transaction._id,
          { 
            blockchainTxHash: blockchainResult.hash,
            blockchainStatus: 'recorded'
          },
          { new: true }
        );
      }
    })
    .catch(error => {
      console.error('Error updating transaction with blockchain info:', error);
    });

  res.status(201).json(transaction);
});

// @desc    Update transaction status
// @route   PUT /api/transactions/:id
// @access  Private
const updateTransaction = asyncHandler(async (req, res) => {
  const transaction = await Transaction.findById(req.params.id);

  if (!transaction) {
    res.status(404);
    throw new Error('Transaction not found');
  }

  if (transaction.user.toString() !== req.user.id) {
    res.status(401);
    throw new Error('Not authorized');
  }

  const updatedTransaction = await Transaction.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  // If status is changing to 'completed', record on blockchain if not already recorded
  if (req.body.status === 'completed' && transaction.status !== 'completed' && !transaction.blockchainTxHash) {
    recordOnBlockchain(updatedTransaction)
      .then(blockchainResult => {
        if (blockchainResult.hash) {
          return Transaction.findByIdAndUpdate(
            updatedTransaction._id,
            { 
              blockchainTxHash: blockchainResult.hash,
              blockchainStatus: 'recorded'
            },
            { new: true }
          );
        }
      })
      .catch(error => {
        console.error('Error updating completed transaction on blockchain:', error);
      });
  }

  res.status(200).json(updatedTransaction);
});

// @desc    Delete transaction
// @route   DELETE /api/transactions/:id
// @access  Private
const deleteTransaction = asyncHandler(async (req, res) => {
  const transaction = await Transaction.findById(req.params.id);

  if (!transaction) {
    res.status(404);
    throw new Error('Transaction not found');
  }

  if (transaction.user.toString() !== req.user.id) {
    res.status(401);
    throw new Error('Not authorized');
  }

  await transaction.deleteOne();

  res.status(200).json({ id: req.params.id });
});

export {
  getTransactions,
  getTransactionById,
  createTransaction,
  updateTransaction,
  deleteTransaction,
};
