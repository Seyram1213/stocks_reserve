import { useEffect, useState } from "react";
import { TrendingUp, Shield, Globe, BarChart3 } from "lucide-react";

interface SplashScreenProps {
  onComplete?: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [progress, setProgress] = useState(0);
  const [currentFeature, setCurrentFeature] = useState(0);

  const features = [
    { icon: TrendingUp, text: "Real-time Market Data" },
    { icon: Shield, text: "Secure & Regulated" },
    { icon: Globe, text: "Multi-Asset Platform" },
    { icon: BarChart3, text: "Advanced Analytics" }
  ];

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 4; // Faster progress: 4% every 30ms = 750ms total
      });
    }, 30);

    const featureInterval = setInterval(() => {
      setCurrentFeature(prev => (prev + 1) % features.length);
    }, 600); // Faster feature rotation

    // Safety timeout - force complete after 2 seconds maximum
    const safetyTimeout = setTimeout(() => {
      setProgress(100);
      if (onComplete) {
        onComplete();
      }
    }, 2000);

    return () => {
      clearInterval(progressInterval);
      clearInterval(featureInterval);
      clearTimeout(safetyTimeout);
    };
  }, [onComplete]);

  const CurrentIcon = features[currentFeature].icon;

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 flex items-center justify-center z-50">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent transform -skew-y-12"></div>
      </div>
      
      <div className="relative flex flex-col items-center justify-center text-white max-w-md mx-auto px-8">
        {/* Logo and Brand */}
        <div className="mb-12 text-center">
          <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-6 mx-auto backdrop-blur-sm border border-white border-opacity-30">
            <TrendingUp className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-2">Stocks Reserve</h1>
          <p className="text-blue-100 text-lg">Your gateway to intelligent investing</p>
        </div>

        {/* Feature Showcase */}
        <div className="mb-8 text-center min-h-[80px] flex flex-col items-center justify-center">
          <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-3 backdrop-blur-sm border border-white border-opacity-30 transition-all duration-500">
            <CurrentIcon className="w-6 h-6 text-white" />
          </div>
          <p className="text-blue-100 font-medium transition-all duration-500">
            {features[currentFeature].text}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-full max-w-xs">
          <div className="bg-white bg-opacity-20 rounded-full h-2 mb-4 overflow-hidden backdrop-blur-sm">
            <div 
              className="bg-white h-full rounded-full transition-all duration-300 ease-out shadow-sm"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div className="flex justify-between items-center text-sm text-blue-100">
            <span>Loading...</span>
            <span>{progress}%</span>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-3 h-3 bg-white bg-opacity-30 rounded-full animate-pulse"></div>
        <div className="absolute top-32 right-16 w-2 h-2 bg-white bg-opacity-40 rounded-full animate-pulse delay-300"></div>
        <div className="absolute bottom-40 left-20 w-4 h-4 bg-white bg-opacity-20 rounded-full animate-pulse delay-500"></div>
        <div className="absolute bottom-60 right-12 w-2 h-2 bg-white bg-opacity-30 rounded-full animate-pulse delay-700"></div>
      </div>
    </div>
  );
}