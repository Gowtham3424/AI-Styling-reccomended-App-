
import React, { useState, useCallback } from 'react';
import type { UserDetails, StylePreferences } from './types';
import { AppStep } from './types';
import WelcomeStep from './components/WelcomeStep';
import CapturePhotoStep from './components/CapturePhotoStep';
import UserDetailsStep from './components/UserDetailsStep';
import StylePreferencesStep from './components/StylePreferencesStep';
import ResultsStep from './components/ResultsStep';
import Header from './components/Header';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.Welcome);
  const [userPhoto, setUserPhoto] = useState<string | null>(null);
  const [userDetails, setUserDetails] = useState<UserDetails | null>(null);
  const [stylePreferences, setStylePreferences] = useState<StylePreferences | null>(null);

  const handlePhotoCaptured = useCallback((photo: string) => {
    setUserPhoto(photo);
    setStep(AppStep.Details);
  }, []);

  const handleDetailsSubmitted = useCallback((details: UserDetails) => {
    setUserDetails(details);
    setStep(AppStep.Preferences);
  }, []);

  const handlePreferencesSubmitted = useCallback((preferences: StylePreferences) => {
    setStylePreferences(preferences);
    setStep(AppStep.Results);
  }, []);

  const handleStartOver = useCallback(() => {
    setStep(AppStep.Welcome);
    setUserPhoto(null);
    setUserDetails(null);
    setStylePreferences(null);
  }, []);

  const renderStep = () => {
    switch (step) {
      case AppStep.Welcome:
        return <WelcomeStep onGetStarted={() => setStep(AppStep.Capture)} />;
      case AppStep.Capture:
        return <CapturePhotoStep onPhotoCaptured={handlePhotoCaptured} />;
      case AppStep.Details:
        return <UserDetailsStep onSubmit={handleDetailsSubmitted} />;
      case AppStep.Preferences:
        return <StylePreferencesStep onSubmit={handlePreferencesSubmitted} />;
      case AppStep.Results:
        if (userPhoto && userDetails && stylePreferences) {
          return (
            <ResultsStep
              userPhoto={userPhoto}
              userDetails={userDetails}
              stylePreferences={stylePreferences}
              onStartOver={handleStartOver}
            />
          );
        }
        // Fallback if state is somehow lost, though this shouldn't happen in normal flow
        handleStartOver();
        return null;
      default:
        return <WelcomeStep onGetStarted={() => setStep(AppStep.Capture)} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 font-sans flex flex-col items-center p-4">
        <Header />
        <main className="w-full max-w-2xl mx-auto flex-grow flex flex-col justify-center">
            {renderStep()}
        </main>
    </div>
  );
};

export default App;
