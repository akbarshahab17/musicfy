import { Play, Clock } from "lucide-react";

const FeaturedHero = () => {
  return (
    <section className="relative overflow-hidden rounded-lg mb-8">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/30 via-primary/10 to-background" />
      
      {/* Content */}
      <div className="relative p-8 pb-6 flex items-end gap-6">
        <img
          src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=232&h=232&fit=crop"
          alt="Featured Playlist"
          className="w-56 h-56 rounded-lg shadow-2xl object-cover"
        />
        <div className="flex-1">
          <span className="text-sm font-medium text-foreground">PLAYLIST</span>
          <h1 className="text-7xl font-extrabold text-foreground mt-2 mb-6 tracking-tight">
            Today's Top Hits
          </h1>
          <p className="text-muted-foreground mb-4 max-w-xl">
            The most played tracks across all genres. Updated daily with the hottest releases.
          </p>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">Musicfy</span>
            <span>•</span>
            <span>2,345,678 likes</span>
            <span>•</span>
            <span>50 songs,</span>
            <span className="flex items-center gap-1">
              <Clock size={14} />
              about 3 hr
            </span>
          </div>
        </div>
      </div>

      {/* Play Button Section */}
      <div className="relative px-8 py-6 flex items-center gap-6">
        <button className="w-14 h-14 rounded-full gradient-primary flex items-center justify-center hover:scale-105 transition-transform play-button-shadow">
          <Play size={28} className="text-primary-foreground ml-1" fill="currentColor" />
        </button>
        <button className="text-muted-foreground hover:text-foreground transition-colors border border-muted-foreground rounded-full px-4 py-1 text-sm font-medium hover:border-foreground">
          Follow
        </button>
      </div>
    </section>
  );
};

export default FeaturedHero;
