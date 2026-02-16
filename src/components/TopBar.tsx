import { Search } from "lucide-react";
import { useAccount, useDisconnect } from "wagmi";
import { useAppKit } from "@reown/appkit/react";

interface TopBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const TopBar = ({ searchQuery, onSearchChange }: TopBarProps) => {
  const { isConnected, address } = useAccount();
  const { disconnect } = useDisconnect();
  const { open } = useAppKit();

  return (
    <header className="flex items-center justify-between px-6 py-3 border-b border-border">
      <div className="relative w-80">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Type to search..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full bg-secondary text-secondary-foreground pl-10 pr-4 py-2 rounded-md text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
        />
      </div>
      {isConnected ? (
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground">
            {address?.slice(0, 6)}...{address?.slice(-4)}
          </span>
          <button
            onClick={() => disconnect()}
            className="px-5 py-2 rounded-md text-sm font-medium transition-colors bg-secondary text-secondary-foreground hover:bg-accent"
          >
            Disconnect
          </button>
        </div>
      ) : (
        <button
          onClick={() => open()}
          className="px-5 py-2 rounded-md text-sm font-medium transition-colors"
          style={{ backgroundColor: '#10ff00', color: 'black' }}
        >
          Connect Wallet
        </button>
      )}
    </header>
  );
};

export default TopBar;
