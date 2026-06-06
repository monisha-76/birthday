import { useRef } from "react";
import song from "../assets/una-nenachu.mp3";

function MusicPlayer() {

  const audioRef = useRef();

  return (
    <div className="text-center py-10">

      <button
        onClick={() => audioRef.current.play()}
        className="bg-pink-500 text-white px-6 py-3 rounded-full"
      >
        🎵 Play Una Nenachu
      </button>

      <audio ref={audioRef}>
        <source src={song} type="audio/mpeg"/>
      </audio>

    </div>
  );
}

export default MusicPlayer;