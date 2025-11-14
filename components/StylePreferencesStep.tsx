
import React, { useState, useCallback } from 'react';
import type { StylePreferences } from '../types';
import { OCCASIONS, STYLES, COLOR_PALETTES } from '../constants';
import SparklesIcon from './icons/SparklesIcon';

interface StylePreferencesStepProps {
  onSubmit: (preferences: StylePreferences) => void;
}

const StylePreferencesStep: React.FC<StylePreferencesStepProps> = ({ onSubmit }) => {
  const [preferences, setPreferences] = useState<StylePreferences>({
    occasion: OCCASIONS[0],
    style: STYLES[0],
    colorPalette: COLOR_PALETTES[0],
  });

  const handleChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setPreferences(prev => ({ ...prev, [name]: value }));
  }, []);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(preferences);
  }, [preferences, onSubmit]);

  return (
    <div className="w-full p-6 bg-gray-800 rounded-2xl shadow-lg animate-fade-in">
      <h2 className="text-2xl font-bold text-white mb-6 text-center">Define Your Desired Look</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="occasion" className="block text-sm font-medium text-gray-300 mb-2">Occasion</label>
          <select
            id="occasion"
            name="occasion"
            value={preferences.occasion}
            onChange={handleChange}
            className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg px-4 py-2 focus:ring-purple-500 focus:border-purple-500"
          >
            {OCCASIONS.map(item => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="style" className="block text-sm font-medium text-gray-300 mb-2">Style</label>
          <select
            id="style"
            name="style"
            value={preferences.style}
            onChange={handleChange}
            className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg px-4 py-2 focus:ring-purple-500 focus:border-purple-500"
          >
            {STYLES.map(item => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="colorPalette" className="block text-sm font-medium text-gray-300 mb-2">Color Palette</label>
          <select
            id="colorPalette"
            name="colorPalette"
            value={preferences.colorPalette}
            onChange={handleChange}
            className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg px-4 py-2 focus:ring-purple-500 focus:border-purple-500"
          >
            {COLOR_PALETTES.map(item => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>
        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 px-8 py-3 mt-4 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 transition-transform transform hover:scale-105"
        >
          <SparklesIcon className="w-6 h-6" />
          Generate My Look
        </button>
      </form>
    </div>
  );
};

export default StylePreferencesStep;
