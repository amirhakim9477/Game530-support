import { SlotGame } from "@/data/gamesData";

interface GameCardProps {
  game: SlotGame;
}

const GameCard = ({ game }: GameCardProps) => {
  return (
    <div className="group cursor-pointer">
      <div className="relative overflow-hidden rounded-lg bg-card mb-2" style={{ width: '113px', height: '148px' }}>
        <img
          src={game.image}
          alt={game.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          style={{ width: '113px', height: '148px' }}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-0 left-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="text-xs font-medium text-primary">{game.provider}</span>
        </div>
      </div>
      <p className="text-xs text-foreground truncate">{game.name}</p>
    </div>
  );
};

export default GameCard;
