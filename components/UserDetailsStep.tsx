
import React, { useState, useCallback } from 'react';
import type { UserDetails } from '../types';
import { BODY_SHAPES, SKIN_TONES } from '../constants';

interface UserDetailsStepProps {
  onSubmit: (details: UserDetails) => void;
}

const UserDetailsStep: React.FC<UserDetailsStepProps> = ({ onSubmit }) => {
  const [details, setDetails] = useState<UserDetails>({
    height: '',
    bodyShape: BODY_SHAPES[0],
    skinTone: SKIN_TONES[0],
  });

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setDetails(prev => ({ ...prev, [name]: value }));
  }, []);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (details.height.trim()) {
        onSubmit(details);
    }
  }, [details, onSubmit]);

  return (
    <div className="w-full p-6 bg-gray-800 rounded-2xl shadow-lg animate-fade-in">
      <h2 className="text-2xl font-bold text-white mb-6 text-center">Tell Us About Yourself</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="height" className="block text-sm font-medium text-gray-300 mb-2">Height (e.g., 5'8" or 173cm)</label>
          <input
            type="text"
            id="height"
            name="height"
            value={details.height}
            onChange={handleChange}
            required
            className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg px-4 py-2 focus:ring-purple-500 focus:border-purple-500"
            placeholder="Enter your height"
          />
        </div>
        <div>
          <label htmlFor="bodyShape" className="block text-sm font-medium text-gray-300 mb-2">Body Shape</label>
          <select
            id="bodyShape"
            name="bodyShape"
            value={details.bodyShape}
            onChange={handleChange}
            className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg px-4 py-2 focus:ring-purple-500 focus:border-purple-500"
          >
            {BODY_SHAPES.map(shape => <option key={shape} value={shape}>{shape}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="skinTone" className="block text-sm font-medium text-gray-300 mb-2">Skin Tone</label>
          <select
            id="skinTone"
            name="skinTone"
            value={details.skinTone}
            onChange={handleChange}
            className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg px-4 py-2 focus:ring-purple-500 focus:border-purple-500"
          >
            {SKIN_TONES.map(tone => <option key={tone} value={tone}>{tone}</option>)}
          </select>
        </div>
        <button
          type="submit"
          className="w-full px-8 py-3 mt-4 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 transition-transform transform hover:scale-105 disabled:bg-gray-500"
          disabled={!details.height.trim()}
        >
          Next: Choose Your Style
        </button>
      </form>
    </div>
  );
};

export default UserDetailsStep;
