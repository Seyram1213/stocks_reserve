import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Play, Pause, Volume2, VolumeX } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useState, useRef } from "react";

export default function Hero() {
  const { isAuthenticated, isLoading } = useAuth();
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showVideo, setShowVideo] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleVideoError = () => {
    setShowVideo(false);
  };

  return (
    <section className="relative bg-gradient-to-r from-brand-navy to-brand-blue" data-testid="hero-section">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      
      {/* Background video */}
      {showVideo && (
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted={isMuted}
          loop
          playsInline
          onError={handleVideoError}
          data-testid="hero-video"
        >
          <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
          <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
          {/* Fallback message for browsers that don't support video */}
          Your browser does not support the video tag.
        </video>
      )}
      
      {/* Fallback background image */}
      {!showVideo && (
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat" 
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')`
          }}
        ></div>
      )}

      {/* Video Controls */}
      {showVideo && (
        <div className="absolute bottom-4 right-4 flex gap-2 z-10">
          <button
            onClick={togglePlayPause}
            className="bg-black bg-opacity-50 hover:bg-opacity-70 text-white w-10 h-10 rounded-full flex items-center justify-center transition-colors"
            data-testid="button-video-play-pause"
            aria-label={isPlaying ? "Pause video" : "Play video"}
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
          <button
            onClick={toggleMute}
            className="bg-black bg-opacity-50 hover:bg-opacity-70 text-white w-10 h-10 rounded-full flex items-center justify-center transition-colors"
            data-testid="button-video-mute"
            aria-label={isMuted ? "Unmute video" : "Mute video"}
          >
            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>
      )}
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 z-10">
        <div className="max-w-3xl">
          {/* Video Description Badge */}
          {showVideo && (
            <div className="inline-flex items-center gap-2 bg-white bg-opacity-20 backdrop-blur-sm text-white px-4 py-2 rounded-full mb-4" data-testid="video-badge">
              <Play className="h-4 w-4" />
              <span className="text-sm font-medium">Watch our platform overview</span>
            </div>
          )}
          
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight" data-testid="hero-title">
            Trusted Excellence, <br/>
            <span className="text-blue-300">Decade Strong</span>
          </h1>
          <p className="text-xl text-gray-200 mb-8 leading-relaxed" data-testid="hero-description">
            {showVideo ? (
              <>
                Watch how our comprehensive cryptocurrency platform works. 
                Build your portfolio with confidence and join thousands of successful investors worldwide.
              </>
            ) : (
              <>
                Invest in the future of finance with our comprehensive cryptocurrency platform. 
                Build your portfolio with confidence and join thousands of successful investors.
              </>
            )}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            {!isLoading && !isAuthenticated ? (
              <>
                <Button 
                  className="bg-white text-brand-blue px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                  onClick={() => window.location.href = '/api/login'}
                  data-testid="button-hero-get-started"
                >
                  Get Started Today
                </Button>
                <Button 
                  variant="outline"
                  className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-brand-blue transition-colors"
                  onClick={() => window.location.href = '/api/login'}
                  data-testid="button-hero-portfolio"
                >
                  View Portfolio
                </Button>
              </>
            ) : !isLoading ? (
              <>
                <Button 
                  className="bg-white text-brand-blue px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                  data-testid="button-hero-dashboard"
                >
                  View Dashboard
                </Button>
                <Button 
                  variant="outline"
                  className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-brand-blue transition-colors"
                  data-testid="button-hero-invest"
                >
                  Start Investing
                </Button>
              </>
            ) : null}
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
        <button 
          className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white w-12 h-12 rounded-full flex items-center justify-center transition-colors"
          data-testid="button-hero-prev"
        >
          <ChevronLeft />
        </button>
      </div>
      <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
        <button 
          className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white w-12 h-12 rounded-full flex items-center justify-center transition-colors"
          data-testid="button-hero-next"
        >
          <ChevronRight />
        </button>
      </div>
    </section>
  );
}
