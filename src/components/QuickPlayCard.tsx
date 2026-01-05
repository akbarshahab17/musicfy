import { Play } from "lucide-react";

interface QuickPlayCardProps {
  title: string;
  imageUrl: string;
}

const QuickPlayCard = ({ title, imageUrl }: QuickPlayCardProps) => {
  return (
    <div className="flex items-center bg-card/60 hover:bg-card rounded-md overflow-hidden group cursor-pointer transition-colors">
      <img
        src={imageUrl}
        alt={title}
        className="w-12 h-12 object-cover"
      />
      <span className="flex-1 px-4 font-medium text-sm text-foreground truncate">
        {title}
      </span>
      <button className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity mr-2 play-button-shadow hover:scale-105">
        <Play size={18} className="text-primary-foreground ml-0.5" fill="currentColor" />
      </button>
    </div>
  );
};

export default QuickPlayCard;
