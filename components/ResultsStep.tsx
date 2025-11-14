import React, { useState, useEffect } from 'react';
import type { UserDetails, StylePreferences, StyleTips } from '../types';
import { generateStyledImage, generateStyleTips } from '../services/geminiService';
import Spinner from './Spinner';
import DownloadIcon from './icons/DownloadIcon';
import SparklesIcon from './icons/SparklesIcon';

interface ResultsStepProps {
  userPhoto: string;
  userDetails: UserDetails;
  stylePreferences: StylePreferences;
  onStartOver: () => void;
}

const ResultsStep: React.FC<ResultsStepProps> = ({ userPhoto, userDetails, stylePreferences, onStartOver }) => {
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [tips, setTips] = useState<StyleTips | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [customPrompt, setCustomPrompt] = useState('');
  const [isRegenerating, setIsRegenerating] = useState(false);

  useEffect(() => {
    const generateResults = async () => {
      try {
        setLoading(true);
        setError(null);
        const [imageResult, tipsResult] = await Promise.all([
          generateStyledImage(userPhoto, userDetails, stylePreferences),
          generateStyleTips(userDetails, stylePreferences),
        ]);
        setGeneratedImage(imageResult);
        setTips(tipsResult);
      } catch (err) {
        console.error("Error generating results:", err);
        setError("Sorry, we couldn't generate your look. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    generateResults();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  
  const handleDownload = () => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = 'my-virtual-look.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleRegenerate = async () => {
    if (!customPrompt.trim()) return;
    try {
      setIsRegenerating(true);
      setError(null);
      const imageResult = await generateStyledImage(userPhoto, userDetails, stylePreferences, customPrompt);
      setGeneratedImage(imageResult);
    } catch (err) {
      console.error("Error regenerating image:", err);
      setError("Sorry, we couldn't update your look. Please try again.");
    } finally {
      setIsRegenerating(false);
    }
  };

  if (loading && !generatedImage) {
    return (
      <div className="text-center p-8 bg-gray-800 rounded-2xl shadow-lg w-full">
        <Spinner />
        <h2 className="text-2xl font-bold mt-6">Generating Your Look...</h2>
        <p className="text-gray-400 mt-2">Our AI stylist is putting together the perfect outfit and tips for you.</p>
      </div>
    );
  }

  if (error && !generatedImage) {
    return (
        <div className="text-center p-8 bg-gray-800 rounded-2xl shadow-lg w-full">
            <h2 className="text-2xl font-bold text-red-400">An Error Occurred</h2>
            <p className="text-gray-400 mt-2">{error}</p>
            <button onClick={onStartOver} className="mt-6 px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                Start Over
            </button>
        </div>
    );
  }

  return (
    <div className="w-full p-4 md:p-6 bg-gray-800 rounded-2xl shadow-lg animate-fade-in space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col items-center space-y-4">
            <h3 className="text-xl font-bold text-center">Your Virtual Try-On</h3>
            <div className="w-full aspect-w-3 aspect-h-4 rounded-lg overflow-hidden bg-gray-700 relative">
                {generatedImage ? <img src={generatedImage} alt="Generated look" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center">No image generated.</div>}
                {isRegenerating && (
                    <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center">
                        <Spinner />
                    </div>
                )}
            </div>
            
            <button onClick={handleDownload} disabled={isRegenerating || !generatedImage} className="flex items-center gap-2 px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition disabled:bg-gray-500 disabled:cursor-not-allowed">
                <DownloadIcon className="w-5 h-5" /> Download Image
            </button>

            <div className="w-full mt-2 p-4 bg-gray-900/50 rounded-lg">
                <label htmlFor="customPrompt" className="block text-sm font-medium text-gray-300 mb-2">Want to make a change?</label>
                <textarea
                    id="customPrompt"
                    value={customPrompt}
                    onChange={(e) => setCustomPrompt(e.target.value)}
                    placeholder="e.g., 'Change the top to blue' or 'Make the style more formal'"
                    className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg px-3 py-2 text-sm focus:ring-purple-500 focus:border-purple-500"
                    rows={2}
                    disabled={isRegenerating}
                />
                <button
                    onClick={handleRegenerate}
                    disabled={!customPrompt.trim() || isRegenerating}
                    className="w-full mt-3 flex items-center justify-center gap-2 px-5 py-2 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed"
                >
                    <SparklesIcon className="w-5 h-5" />
                    {isRegenerating ? 'Updating...' : 'Regenerate Look'}
                </button>
            </div>
        </div>
        <div className="space-y-6">
          {error && (
            <div className="p-3 bg-red-900/50 border border-red-500 rounded-lg text-red-300 text-sm">
                {error}
            </div>
          )}
          <div>
            <h3 className="text-xl font-bold mb-3 text-purple-400">Styling Tips</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              {tips?.stylingTips.map((tip, i) => <li key={i}>{tip}</li>)}
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-3 text-pink-400">Health & Skin Tips</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              {tips?.healthTips.map((tip, i) => <li key={i}>{tip}</li>)}
            </ul>
          </div>
        </div>
      </div>
      <div className="text-center border-t border-gray-700 pt-4">
          <button onClick={onStartOver} className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-500">
            Start Over
          </button>
      </div>
    </div>
  );
};

export default ResultsStep;