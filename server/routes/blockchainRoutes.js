
import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { getBlockchainStatus, verifyBlockchainTransaction } from '../utils/blockchainUtils.js';

const router = express.Router();

// @desc    Get blockchain status
// @route   GET /api/blockchain/status
// @access  Private
router.get('/status', protect, async (req, res) => {
  try {
    const status = await getBlockchainStatus();
    res.json(status);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// @desc    Verify transaction on blockchain
// @route   GET /api/blockchain/verify/:txHash
// @access  Private
router.get('/verify/:txHash', protect, async (req, res) => {
  try {
    const verification = await verifyBlockchainTransaction(req.params.txHash);
    res.json(verification);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
