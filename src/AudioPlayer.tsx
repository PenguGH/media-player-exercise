import React, { useState, useRef, useEffect } from "react";
import playlistData from "./data/playlists.json";


const AudioPlayer: React.FC = () => {
  // Accessing tracks from the playlist.json file
  const tracks = playlistData.playlists[0].tracks;
 
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);


  // Play/Pause Button Logic
  const togglePlayPause = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };


  // Next Track Logic
  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
    setIsPlaying(true); // A track is currently being played
  };


  // Auto-plays the next track when the current track ends
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.play();
    }
  }, [currentTrackIndex]);


  return (
    <div className="max-w-md mx-auto bg-gray-900 text-white p-6 rounded-lg shadow-lg space-y-4">
      {/*Album Art cover*/}
      <div className="flex items-center justify-center">
        <div className="w-40 h-40 bg-gray-700 rounded-lg flex items-center justify-center">
          🎵
        </div>
      </div>

      {/* Track information */}
      <div className="text-center">
        <h2 className="text-2xl font-semibold">{tracks[currentTrackIndex].name}</h2>
        <p className="text-gray-400 text-sm">{`Track ${currentTrackIndex + 1} of ${tracks.length}`}</p>
      </div>

      {/* Audio Element */}
      <audio ref={audioRef} src={tracks[currentTrackIndex].url} onEnded={nextTrack} />
     
      {/* Controls */}
      {/* Play/Pause button*/}
      <div className="flex justify-center gap-4 mt-4">
        <button
          className="bg-blue-500 px-6 py-3 rounded-full shadow-lg hover:bg-blue-600 transition"
          onClick={togglePlayPause}>
          {isPlaying ? "Pause ⏸" : "Play ▶️"}
        </button>

        {/* Next track button */}
        <button
          className="bg-green-500 px-6 py-3 rounded-full shadow-lg hover:bg-green-600 transition"
          onClick={nextTrack}>
          Next ⏭
        </button>
      </div>
    </div>
  );
};


export default AudioPlayer;