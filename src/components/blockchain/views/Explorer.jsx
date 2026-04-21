import { useBlockchain } from '../hooks/useBlockchain';
import Block from '../ui/Block';
import ExplorerToolbar from '../ui/ExplorerToolbar';

export default function Explorer() {
  const { blocks, isLoading } = useBlockchain();

  return (
    <div className="space-y-6">
      <ExplorerToolbar />
      
      {isLoading ? (
        <div className="text-center py-12">Loading blockchain data...</div>
      ) : (
        <div className="space-y-4">
          {blocks.map(block => (
            <Block key={block.hash} block={block} />
          ))}
        </div>
      )}
    </div>
  );
}