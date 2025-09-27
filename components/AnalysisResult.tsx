
import React from 'react';
import { AnalysisResult as AnalysisResultType, Decision } from '../types';

interface AnalysisResultProps {
  result: AnalysisResultType;
  onReset: () => void;
}

const AnalysisResult: React.FC<AnalysisResultProps> = ({ result, onReset }) => {
  const isFake = result.decision === Decision.FAKE;
  const decisionColor = isFake ? 'text-red-400' : 'text-green-400';
  const decisionBgColor = isFake ? 'bg-red-500/10' : 'bg-green-500/10';
  const decisionBorderColor = isFake ? 'border-red-400/30' : 'border-green-400/30';

  return (
    <div className="flex flex-col items-center animate-fade-in">
      <div className={`w-full max-w-md border-2 ${decisionBorderColor} rounded-lg p-4 ${decisionBgColor} mb-6`}>
        <h2 className="text-center text-2xl font-bold mb-2">Analysis Complete</h2>
        <div className="flex items-center justify-center space-x-4">
          <p className="text-gray-300 text-lg">Classification:</p>
          <p className={`text-3xl font-black tracking-wider ${decisionColor}`}>{result.decision}</p>
        </div>
        <p className="text-center text-gray-400 mt-2">
          <span className="font-semibold text-gray-300">Reason:</span> {result.reason}
        </p>
      </div>
      
      <div className="relative w-full max-w-md rounded-lg overflow-hidden shadow-lg border border-gray-700">
        <img src={result.imgSrc} alt="Analyzed video frame" className="w-full h-auto" />
        <div className="absolute top-0 left-0 w-full h-full bg-black/10 pointer-events-none"></div>
      </div>
      
      <button
        onClick={onReset}
        className="mt-8 px-8 py-3 bg-cyan-600 hover:bg-cyan-700 text-white font-bold rounded-lg transition-colors shadow-md"
      >
        Analyze Another Video
      </button>
    </div>
  );
};

export default AnalysisResult;
