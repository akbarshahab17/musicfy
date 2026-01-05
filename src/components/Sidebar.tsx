import { Home, Search, Library, Plus, Heart } from "lucide-react";

const Sidebar = () => {
  return (
    <aside className="w-64 bg-sidebar flex flex-col h-full">
      {/* Logo */}
      <div className="p-6">
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <span className="gradient-text">Musicfy</span>
        </h1>
      </div>

      {/* Main Navigation */}
      <nav className="px-2">
        <a href="#" className="sidebar-item active">
          <Home size={24} />
          <span className="font-medium">Home</span>
        </a>
        <a href="#" className="sidebar-item">
          <Search size={24} />
          <span className="font-medium">Search</span>
        </a>
        <a href="#" className="sidebar-item">
          <Library size={24} />
          <span className="font-medium">Your Library</span>
        </a>
      </nav>

      {/* Divider */}
      <div className="mx-4 my-6 border-t border-border" />

      {/* Playlist Actions */}
      <nav className="px-2">
        <a href="#" className="sidebar-item group">
          <div className="w-6 h-6 rounded-sm bg-muted-foreground group-hover:bg-foreground flex items-center justify-center transition-colors">
            <Plus size={16} className="text-sidebar" />
          </div>
          <span className="font-medium">Create Playlist</span>
        </a>
        <a href="#" className="sidebar-item group">
          <div className="w-6 h-6 rounded-sm gradient-primary flex items-center justify-center">
            <Heart size={14} className="text-primary-foreground" />
          </div>
          <span className="font-medium">Liked Songs</span>
        </a>
      </nav>

      {/* Divider */}
      <div className="mx-4 my-4 border-t border-border" />

      {/* Playlists */}
      <div className="flex-1 overflow-y-auto px-2">
        <nav className="space-y-1">
          {["Chill Vibes", "Workout Mix", "Focus Flow", "Road Trip", "Late Night Jazz", "Indie Discovery", "Electronic Dreams"].map((playlist) => (
            <a
              key={playlist}
              href="#"
              className="block px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors truncate"
            >
              {playlist}
            </a>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
