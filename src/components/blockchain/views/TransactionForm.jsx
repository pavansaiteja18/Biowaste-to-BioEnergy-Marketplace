import { useState } from 'react';
import { useBlockchain } from '../hooks/useBlockchain';
import { Button } from '@/components/ui/button'; // Assuming shadcn/ui
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner'; // Using your existing sonner toast

export default function TransactionForm() {
  const { refreshData } = useBlockchain();
  const [formData, setFormData] = useState({
    toAddress: '',
    amount: '',
    productId: '',
    batchNumber: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch(`${import.meta.env.VITE_BLOCKCHAIN_API}/transactions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          toAddress: formData.toAddress,
          amount: Number(formData.amount),
          data: {
            type: 'supply_chain',
            productId: formData.productId,
            batchNumber: formData.batchNumber
          }
        })
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      toast.success('Transaction submitted to blockchain');
      setFormData({
        toAddress: '',
        amount: '',
        productId: '',
        batchNumber: ''
      });
      refreshData(); // Refresh blockchain data
    } catch (error) {
      toast.error(`Transaction failed: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="max-w-md mx-auto p-6 border rounded-lg">
      <h2 className="text-xl font-semibold mb-4">New Supply Chain Transaction</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="toAddress">Recipient Address</Label>
          <Input
            id="toAddress"
            name="toAddress"
            value={formData.toAddress}
            onChange={handleChange}
            placeholder="0x123..."
            required
          />
        </div>

        <div>
          <Label htmlFor="amount">Amount (Tokens)</Label>
          <Input
            id="amount"
            name="amount"
            type="number"
            min="0"
            step="0.01"
            value={formData.amount}
            onChange={handleChange}
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="productId">Product ID</Label>
            <Input
              id="productId"
              name="productId"
              value={formData.productId}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <Label htmlFor="batchNumber">Batch Number</Label>
            <Input
              id="batchNumber"
              name="batchNumber"
              value={formData.batchNumber}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? 'Processing...' : 'Submit Transaction'}
        </Button>
      </form>
    </div>
  );
}