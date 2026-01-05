import { Play } from "lucide-react";

interface MusicCardProps {
  title: string;
  subtitle: string;
  imageUrl: string;
  isRound?: boolean;
}

const MusicCard = ({ title, subtitle, imageUrl, isRound = false }: MusicCardProps) => {
  return (
    <div className="music-card group hover-lift">
      <div className="relative mb-4">
        <img
          src={imageUrl}
          alt={title}
          className={`w-full aspect-square object-cover shadow-lg ${
            isRound ? "rounded-full" : "rounded-md"
          }`}
        />
        <button className="absolute bottom-2 right-2 w-12 h-12 rounded-full gradient-primary flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 play-button-shadow hover:scale-105">
          <Play size={24} className="text-primary-foreground ml-1" fill="currentColor" />
        </button>
      </div>
      <h3 className="font-semibold text-foreground truncate">{title}</h3>
      <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{subtitle}</p>
    </div>
  );
};

export default MusicCard;
