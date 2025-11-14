
import React from 'react';

interface WelcomeStepProps {
  onGetStarted: () => void;
}

const WelcomeStep: React.FC<WelcomeStepProps> = ({ onGetStarted }) => {
  return (
    <div className="text-center p-8 bg-gray-800 rounded-2xl shadow-lg animate-fade-in">
      <h2 className="text-3xl font-bold mb-4 text-white">Welcome to Your Personal Stylist</h2>
      <p className="text-gray-300 mb-8 max-w-md mx-auto">
        Get personalized styling recommendations, virtually try on new looks, and receive tips to enhance your style and well-being.
      </p>
      <button
        onClick={onGetStarted}
        className="px-8 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 transition-transform transform hover:scale-105"
      >
        Get Started
      </button>
    </div>
  );
};

export default WelcomeStep;
