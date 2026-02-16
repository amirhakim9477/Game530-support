import { providers } from "@/data/gamesData";

interface ProviderSidebarProps {
  activeProvider: string;
  onProviderClick: (id: string) => void;
}

const ProviderSidebar = ({ activeProvider, onProviderClick }: ProviderSidebarProps) => {
  return (
    <aside className="w-48 min-h-screen bg-sidebar border-r border-sidebar-border flex-shrink-0">
      <div className="p-4 pb-6">
        <h1 className="font-display text-2xl font-black text-primary tracking-wider">
          Games<span className="text-foreground">530</span>
        </h1>
      </div>
      <nav className="flex flex-col gap-0.5 px-2">
        {providers.map((provider) => (
          <button
            key={provider.id}
            onClick={() => onProviderClick(provider.id)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors text-left ${
              activeProvider === provider.id
                ? "bg-sidebar-accent text-sidebar-accent-foreground"
                : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
            }`}
          >
            <span className="text-base w-5 text-center">{provider.icon}</span>
            <span>{provider.name}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
};

export default ProviderSidebar;
