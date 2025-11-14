
import React, { useRef, useEffect, useState, useCallback } from 'react';
import CameraIcon from './icons/CameraIcon';

interface CapturePhotoStepProps {
  onPhotoCaptured: (photo: string) => void;
}

const CapturePhotoStep: React.FC<CapturePhotoStepProps> = ({ onPhotoCaptured }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let stream: MediaStream | null = null;
    const startCamera = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Error accessing camera: ", err);
        setError("Could not access the camera. Please check your browser permissions and try again.");
      }
    };
    startCamera();
    return () => {
      stream?.getTracks().forEach(track => track.stop());
    };
  }, []);

  const handleCapture = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');
      if (context) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        const dataUrl = canvas.toDataURL('image/jpeg');
        onPhotoCaptured(dataUrl);
      }
    }
  }, [onPhotoCaptured]);
  
  return (
    <div className="w-full flex flex-col items-center gap-6 p-6 bg-gray-800 rounded-2xl shadow-lg animate-fade-in">
        <h2 className="text-2xl font-bold text-white">Capture Your Photo</h2>
        <p className="text-gray-400 text-center">For the best results, stand in a well-lit area with a neutral background.</p>
        <div className="w-full max-w-md aspect-w-3 aspect-h-4 rounded-lg overflow-hidden bg-gray-700">
            {error ? (
                <div className="flex items-center justify-center h-full text-red-400 p-4">{error}</div>
            ) : (
                <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover transform -scale-x-100"></video>
            )}
        </div>
        <button
            onClick={handleCapture}
            disabled={!!error}
            className="flex items-center justify-center gap-2 px-8 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 transition-transform transform hover:scale-105 disabled:bg-gray-500 disabled:cursor-not-allowed"
        >
            <CameraIcon className="w-6 h-6"/>
            Capture
        </button>
        <canvas ref={canvasRef} style={{ display: 'none' }}></canvas>
    </div>
  );
};

export default CapturePhotoStep;
