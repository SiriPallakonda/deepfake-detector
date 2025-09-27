
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
        Deepfake Detector
      </h1>
      <p className="mt-2 text-lg text-gray-400">
        Upload a video to analyze its authenticity using simulated frame analysis.
      </p>
    </header>
  );
};

export default Header;
