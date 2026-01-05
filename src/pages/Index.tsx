import Sidebar from "@/components/Sidebar";
import MainContent from "@/components/MainContent";
import Player from "@/components/Player";

const Index = () => {
  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden">
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <MainContent />
      </div>
      <Player />
    </div>
  );
};

export default Index;
