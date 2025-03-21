import React, { useState, useRef, useEffect } from "react";
import playlistData from "./data/playlists.json";


const AudioPlayer: React.FC = () => {
  // Accessing tracks from the playlist.json file
  const tracks = playlistData.playlists[0].tracks;
 
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.5);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Play/Pause Toggle Button Logic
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

  // New features:
  // Update Progress Bar of Song
  const updateProgress = () => {
    if (audioRef.current) {
      setProgress((audioRef.current.currentTime / audioRef.current.duration) * 100 || 0);
    }
  };

  // Updates the audio playback position based on the value from the seek bar and adjusts the progress
  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (audioRef.current) {
      audioRef.current.currentTime = (parseFloat(e.target.value) / 100) * audioRef.current.duration;
      setProgress(parseFloat(e.target.value));
    }
  };
  
  // Volume Control Logic
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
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
        <div className="w-40 h-40 bg-gray-700 rounded-lg shadow-lg flex items-center justify-center">
          🎵
        </div>
      </div>

      {/* Track information */}
      <div className="text-center">
        <h2 className="text-2xl font-semibold">{tracks[currentTrackIndex].name}</h2>
        <p className="text-gray-400 text-sm">{`Track ${currentTrackIndex + 1} of ${tracks.length}`}</p>
      </div>

      {/* Audio Element */}
      <audio
        ref={audioRef}
        src={tracks[currentTrackIndex].url}
        onTimeUpdate={updateProgress}
        onEnded={nextTrack}
      />

      {/* Progress Bar Slider*/}
      <input
        type="range"
        value={progress}
        max="100"
        className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
        onChange={handleSeek}
      />
     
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

      {/* Volume Control Slider*/}
      <div className="flex flex-col items-center space-y-2 mt-4">
        <label className="text-gray-400 text-sm">Volume</label>
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={volume}
          className="w-32 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
          onChange={handleVolumeChange}
        />
      </div>
    </div>
  );
};


export default AudioPlayer;