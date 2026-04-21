import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { CheckCircle2, Clock, ArrowUpRight, FileText } from 'lucide-react';

const convertedBioEnergy = [
  {
    id: 'EN001',
    source: 'Corn Stalks',
    energyOutput: '500 kWh',
    conversionDate: '2025-04-01',
    status: 'Available',
    price: '₹5,000',
    verified: true,
  },
  {
    id: 'EN002',
    source: 'Rice Husks',
    energyOutput: '320 kWh',
    conversionDate: '2025-03-28',
    status: 'Purchased',
    price: '₹3,200',
    verified: true,
  },
];

const GovernmentDashboard = () => {
  const { toast } = useToast();
  const [selectedEnergyId, setSelectedEnergyId] = useState('');
  const [amount, setAmount] = useState('');

  const handlePurchase = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEnergyId || !amount) {
      toast({
        title: 'Validation Error',
        description: 'Please select energy and specify amount',
        variant: 'destructive',
      });
      return;
    }

    // Simulate purchase
    setTimeout(() => {
      toast({
        title: 'Purchase Successful',
        description: `Transaction complete for ${selectedEnergyId}. Payment of ₹${amount} recorded.`,
      });
      setSelectedEnergyId('');
      setAmount('');
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Government Dashboard</h2>
          <p className="text-muted-foreground">Manage energy purchase from converted bio-waste</p>
        </div>
        <Button variant="outline" className="sm:w-auto w-full">
          <FileText className="mr-2 h-4 w-4" />
          View Purchase History
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Available Converted Bio-Energy</CardTitle>
          <CardDescription>Review and purchase energy</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>Energy Output</TableHead>
                <TableHead>Conversion Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Verified</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {convertedBioEnergy.map((energy) => (
                <TableRow key={energy.id}>
                  <TableCell className="font-medium">{energy.id}</TableCell>
                  <TableCell>{energy.source}</TableCell>
                  <TableCell>{energy.energyOutput}</TableCell>
                  <TableCell>{energy.conversionDate}</TableCell>
                  <TableCell>{energy.status}</TableCell>
                  <TableCell>{energy.price}</TableCell>
                  <TableCell>
                    {energy.verified ? (
                      <CheckCircle2 className="h-4 w-4 text-green-600" />
                    ) : (
                      <Clock className="h-4 w-4 text-yellow-600" />
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Purchase Energy</CardTitle>
          <CardDescription>Select energy and confirm payment</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handlePurchase} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="energyId">Select Energy ID</Label>
              <Input
                id="energyId"
                placeholder="e.g., EN001"
                value={selectedEnergyId}
                onChange={(e) => setSelectedEnergyId(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="amount">Enter Payment Amount (₹)</Label>
              <Input
                id="amount"
                type="number"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
            <Button type="submit" className="w-full">
              Confirm Purchase
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex justify-end">
          <Button variant="outline" size="sm">
            See All Transactions <ArrowUpRight className="ml-1 h-4 w-4" />
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default GovernmentDashboard;
