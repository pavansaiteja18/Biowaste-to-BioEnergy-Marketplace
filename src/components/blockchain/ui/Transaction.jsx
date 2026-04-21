import { CopyIcon } from "@radix-ui/react-icons";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNow } from "date-fns";

export default function Transaction({ transaction }) {
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <h3 className="font-medium">Transaction</h3>
            <Badge variant={transaction.status === 'confirmed' ? 'default' : 'secondary'}>
              {transaction.status || 'pending'}
            </Badge>
          </div>
          
          <div className="flex items-center gap-1 text-sm">
            <span className="font-mono text-xs opacity-70">
              {transaction.hash.substring(0, 16)}...
            </span>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-4 w-4"
              onClick={() => copyToClipboard(transaction.hash)}
            >
              <CopyIcon className="h-3 w-3" />
            </Button>
          </div>
        </div>

        <span className="text-xs text-muted-foreground">
          {formatDistanceToNow(new Date(transaction.timestamp))} ago
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
        <div>
          <p className="text-muted-foreground">From</p>
          <p className="font-mono truncate">
            {transaction.fromAddress || 'System'}
          </p>
        </div>
        <div>
          <p className="text-muted-foreground">To</p>
          <p className="font-mono truncate">{transaction.toAddress}</p>
        </div>
      </div>

      {transaction.data && (
        <div className="mt-3 pt-3 border-t">
          <h4 className="text-sm font-medium mb-1">Supply Chain Data</h4>
          <div className="grid grid-cols-2 gap-2 text-sm">
            {Object.entries(transaction.data).map(([key, value]) => (
              <div key={key}>
                <p className="text-muted-foreground capitalize">{key}</p>
                <p className="truncate">{String(value)}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}