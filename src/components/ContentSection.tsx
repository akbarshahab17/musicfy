import MusicCard from "./MusicCard";

interface ContentSectionProps {
  title: string;
  subtitle?: string;
  items: {
    title: string;
    subtitle: string;
    imageUrl: string;
    isRound?: boolean;
  }[];
}

const ContentSection = ({ title, subtitle, items }: ContentSectionProps) => {
  return (
    <section className="mb-8 animate-fade-in">
      <div className="flex items-baseline justify-between mb-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground hover:underline cursor-pointer">
            {title}
          </h2>
          {subtitle && (
            <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
          )}
        </div>
        <button className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors">
          Show all
        </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
        {items.map((item, index) => (
          <MusicCard key={index} {...item} />
        ))}
      </div>
    </section>
  );
};

export default ContentSection;
