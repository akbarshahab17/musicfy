import { 
  Play, 
  SkipBack, 
  SkipForward, 
  Repeat, 
  Shuffle, 
  Volume2, 
  Heart,
  Mic2,
  ListMusic,
  MonitorSpeaker,
  Maximize2
} from "lucide-react";
import { Slider } from "@/components/ui/slider";

const Player = () => {
  return (
    <footer className="h-24 bg-player border-t border-border px-4 flex items-center justify-between">
      {/* Current Track */}
      <div className="flex items-center gap-4 w-72">
        <img
          src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=64&h=64&fit=crop"
          alt="Album cover"
          className="w-14 h-14 rounded-md object-cover"
        />
        <div className="min-w-0">
          <h4 className="text-sm font-medium text-foreground truncate">Blinding Lights</h4>
          <p className="text-xs text-muted-foreground truncate">The Weeknd</p>
        </div>
        <button className="text-muted-foreground hover:text-primary transition-colors">
          <Heart size={18} />
        </button>
      </div>

      {/* Player Controls */}
      <div className="flex flex-col items-center gap-2 max-w-xl flex-1">
        <div className="flex items-center gap-6">
          <button className="text-muted-foreground hover:text-foreground transition-colors">
            <Shuffle size={18} />
          </button>
          <button className="text-muted-foreground hover:text-foreground transition-colors">
            <SkipBack size={20} fill="currentColor" />
          </button>
          <button className="w-9 h-9 rounded-full bg-foreground flex items-center justify-center hover:scale-105 transition-transform">
            <Play size={18} className="text-background ml-0.5" fill="currentColor" />
          </button>
          <button className="text-muted-foreground hover:text-foreground transition-colors">
            <SkipForward size={20} fill="currentColor" />
          </button>
          <button className="text-muted-foreground hover:text-foreground transition-colors">
            <Repeat size={18} />
          </button>
        </div>
        
        <div className="flex items-center gap-2 w-full">
          <span className="text-xs text-muted-foreground w-10 text-right">1:23</span>
          <Slider
            defaultValue={[33]}
            max={100}
            step={1}
            className="flex-1"
          />
          <span className="text-xs text-muted-foreground w-10">3:20</span>
        </div>
      </div>

      {/* Volume & Other Controls */}
      <div className="flex items-center gap-3 w-72 justify-end">
        <button className="text-muted-foreground hover:text-foreground transition-colors">
          <Mic2 size={18} />
        </button>
        <button className="text-muted-foreground hover:text-foreground transition-colors">
          <ListMusic size={18} />
        </button>
        <button className="text-muted-foreground hover:text-foreground transition-colors">
          <MonitorSpeaker size={18} />
        </button>
        <div className="flex items-center gap-2">
          <Volume2 size={18} className="text-muted-foreground" />
          <Slider
            defaultValue={[70]}
            max={100}
            step={1}
            className="w-24"
          />
        </div>
        <button className="text-muted-foreground hover:text-foreground transition-colors">
          <Maximize2 size={18} />
        </button>
      </div>
    </footer>
  );
};

export default Player;
