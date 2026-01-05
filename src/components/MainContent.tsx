import { ChevronLeft, ChevronRight, Bell, User } from "lucide-react";
import FeaturedHero from "./FeaturedHero";
import ContentSection from "./ContentSection";
import QuickPlayCard from "./QuickPlayCard";

const quickPlayData = [
  { title: "Liked Songs", imageUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=48&h=48&fit=crop" },
  { title: "Daily Mix 1", imageUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=48&h=48&fit=crop" },
  { title: "Chill Hits", imageUrl: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=48&h=48&fit=crop" },
  { title: "Rock Classics", imageUrl: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=48&h=48&fit=crop" },
  { title: "Hip Hop Mix", imageUrl: "https://images.unsplash.com/photo-1571609823754-32c1e9f35f19?w=48&h=48&fit=crop" },
  { title: "Acoustic Vibes", imageUrl: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=48&h=48&fit=crop" },
];

const popularArtists = [
  { title: "The Weeknd", subtitle: "Artist", imageUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop", isRound: true },
  { title: "Dua Lipa", subtitle: "Artist", imageUrl: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=200&h=200&fit=crop", isRound: true },
  { title: "Ed Sheeran", subtitle: "Artist", imageUrl: "https://images.unsplash.com/photo-1499415479124-43c32433a620?w=200&h=200&fit=crop", isRound: true },
  { title: "Billie Eilish", subtitle: "Artist", imageUrl: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=200&h=200&fit=crop", isRound: true },
  { title: "Drake", subtitle: "Artist", imageUrl: "https://images.unsplash.com/photo-1571609823754-32c1e9f35f19?w=200&h=200&fit=crop", isRound: true },
];

const newReleases = [
  { title: "Midnight Stories", subtitle: "New album by Luna Park", imageUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=200&h=200&fit=crop" },
  { title: "Electric Dreams", subtitle: "Electronic • Synth Pop", imageUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=200&h=200&fit=crop" },
  { title: "Urban Pulse", subtitle: "Hip Hop • R&B", imageUrl: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=200&h=200&fit=crop" },
  { title: "Acoustic Sessions", subtitle: "Live recordings 2024", imageUrl: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=200&h=200&fit=crop" },
  { title: "Summer Anthems", subtitle: "Pop • Dance", imageUrl: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=200&h=200&fit=crop" },
];

const featuredPlaylists = [
  { title: "Chill Beats", subtitle: "Relax and unwind with these smooth beats", imageUrl: "https://images.unsplash.com/photo-1483412033650-1015ddeb83d1?w=200&h=200&fit=crop" },
  { title: "Workout Hits", subtitle: "Power through your workout", imageUrl: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=200&h=200&fit=crop" },
  { title: "Focus Flow", subtitle: "Deep focus and concentration", imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop" },
  { title: "Party Mix", subtitle: "Get the party started right", imageUrl: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=200&h=200&fit=crop" },
  { title: "Indie Discovery", subtitle: "Fresh indie tracks weekly", imageUrl: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=200&h=200&fit=crop" },
];

const MainContent = () => {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  return (
    <main className="flex-1 overflow-y-auto bg-gradient-to-b from-card/50 to-background">
      {/* Header */}
      <header className="sticky top-0 z-10 flex items-center justify-between p-4 glass-effect">
        <div className="flex items-center gap-2">
          <button className="nav-button">
            <ChevronLeft size={20} />
          </button>
          <button className="nav-button">
            <ChevronRight size={20} />
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button className="nav-button">
            <Bell size={18} />
          </button>
          <button className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center hover:scale-105 transition-transform">
            <User size={18} className="text-primary-foreground" />
          </button>
        </div>
      </header>

      {/* Content */}
      <div className="p-6">
        {/* Greeting & Quick Play */}
        <section className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-6">{getGreeting()}</h1>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {quickPlayData.map((item, index) => (
              <QuickPlayCard key={index} {...item} />
            ))}
          </div>
        </section>

        {/* Featured Hero */}
        <FeaturedHero />

        {/* Content Sections */}
        <ContentSection 
          title="Popular Artists" 
          subtitle="Artists you might like"
          items={popularArtists} 
        />
        
        <ContentSection 
          title="New Releases" 
          subtitle="Fresh new music"
          items={newReleases} 
        />
        
        <ContentSection 
          title="Made For You" 
          subtitle="Playlists curated just for you"
          items={featuredPlaylists} 
        />
      </div>
    </main>
  );
};

export default MainContent;
