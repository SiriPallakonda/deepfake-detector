import React, { useState, useCallback } from 'react';
import { AnalysisResult as AnalysisResultType } from './types';
import FileUpload from './components/FileUpload';
import AnalysisResult from './components/AnalysisResult';
import Loader from './components/Loader';
import Header from './components/Header';
import { analyzeVideo } from './services/videoAnalyzer';

const App: React.FC = () => {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResultType | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [videoFileName, setVideoFileName] = useState<string | null>(null);

  const handleVideoUpload = useCallback(async (file: File) => {
    if (!file.type.startsWith('video/')) {
      setError('Invalid file type. Please upload a video file (.mp4, .mov, etc.).');
      return;
    }

    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);
    setVideoFileName(file.name);

    try {
      const result = await analyzeVideo(file);
      setAnalysisResult(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred during analysis.');
      setAnalysisResult(null);
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  const handleReset = useCallback(() => {
    setAnalysisResult(null);
    setError(null);
    setIsLoading(false);
    setVideoFileName(null);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl mx-auto">
        <Header />
        <main className="mt-8 bg-gray-800 border border-gray-700 rounded-lg shadow-2xl p-6 transition-all duration-500">
          {!analysisResult && !isLoading && (
            <FileUpload onFileUpload={handleVideoUpload} />
          )}
          
          {isLoading && (
            <div className="flex flex-col items-center justify-center h-64">
              <Loader />
              <p className="mt-4 text-lg text-cyan-400">Analyzing "{videoFileName}"...</p>
              <p className="text-sm text-gray-400">Extracting frame and checking for artifacts.</p>
            </div>
          )}

          {error && (
            <div className="text-center p-8">
              <p className="text-red-400 text-lg">{error}</p>
              <button
                onClick={handleReset}
                className="mt-4 px-6 py-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-colors"
              >
                Try Again
              </button>
            </div>
          )}
          
          {analysisResult && (
            <AnalysisResult result={analysisResult} onReset={handleReset} />
          )}
        </main>
        <footer className="text-center mt-8 text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Deepfake Detector. For educational purposes only.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;