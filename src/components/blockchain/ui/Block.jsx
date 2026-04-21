import { formatDistanceToNow } from 'date-fns';

export default function Block({ block }) {
  return (
    <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <h3 className="font-mono text-sm">Block #{block.index}</h3>
        <span className="text-xs text-gray-500">
          {formatDistanceToNow(new Date(block.timestamp))} ago
        </span>
      </div>
      <div className="mt-2 font-mono text-xs break-all">
        Hash: {block.hash}
      </div>
      <div className="mt-1 text-sm">
        {block.transactions.length} transactions
      </div>
    </div>
  );
}