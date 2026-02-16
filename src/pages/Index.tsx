import { useMemo, useState } from "react";
import { slotGames } from "@/data/gamesData";
import GameCard from "@/components/GameCard";
import ProviderSidebar from "@/components/ProviderSidebar";
import TopBar from "@/components/TopBar";

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeProvider, setActiveProvider] = useState("pragmatic");

  const filteredGames = useMemo(() => {
    if (!searchQuery) return slotGames;
    return slotGames.filter((game) =>
      game.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="flex min-h-screen bg-background">
      <ProviderSidebar
        activeProvider={activeProvider}
        onProviderClick={setActiveProvider}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        <main className="flex-1 p-6">
          <h2 className="text-xl font-bold text-foreground mb-5">
            PRAGMATIC Slots
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 2xl:grid-cols-9 gap-4">
            {filteredGames.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Index;
