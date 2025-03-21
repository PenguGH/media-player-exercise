import React from "react";
import AudioPlayer from "./AudioPlayer";


const App: React.FC = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <AudioPlayer />
    </div>
  );
};


export default App;