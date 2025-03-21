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
    setIsPlaying(true); // Auto-play next track
  };


  // Auto-plays the next track when the current track ends
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.play();
    }
  }, [currentTrackIndex]);


  return (
    <div className="max-w-md mx-auto bg-gray-800 text-white p-6 rounded-lg shadow-lg">
      {/* Track information */}
      <h2 className="text-xl font-bold">{tracks[currentTrackIndex].name}</h2>
      <audio
        ref={audioRef}
        src={tracks[currentTrackIndex].url}
        onEnded={nextTrack} // Auto-plays the next track
      />
     
      {/* Play/Pause and Next Track buttons */}
      <div className="flex justify-center gap-4 mt-4">
        <button className="bg-blue-500 px-4 py-2 rounded-md" onClick={togglePlayPause}>
          {isPlaying ? "Pause" : "Play"}
        </button>
        <button className="bg-green-500 px-4 py-2 rounded-md" onClick={nextTrack}>
          Next
        </button>
      </div>
    </div>
  );
};


export default AudioPlayer;