import GiftBox from "./components/GiftBox";
import MusicPlayer from  "./components/MusicPlayer";
import Hero from "./components/Hero";
import Gallery from "./components/Gallery";
import Letter from "./components/Letter";


function App() {

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-200 to-pink-200">

      <GiftBox />

      <MusicPlayer />

      <Hero />

      <Gallery />

      <Letter />

    </div>
  );
}

export default App;