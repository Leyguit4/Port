import { useState, useRef, useEffect } from 'react';

interface VideoCardProps {
  title: string;
  icon?: string;
  description: string;
  darkMode?: boolean;
  videoSrc: string;
}

export function VideoCard({ title, icon, description, darkMode, videoSrc }: VideoCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handlePause = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const containerClass = darkMode
    ? 'group relative overflow-hidden rounded-xl bg-[#090909] text-gray-300 border border-purple-500/50 shadow-none p-8 transition-all duration-300 transform hover:-translate-y-2 ring-0 group-hover:ring-8 group-hover:ring-[#8A2BE2]/20 group-hover:shadow-[0_20px_40px_rgba(138,43,226,0.16)]'
    : 'group relative overflow-hidden rounded-xl bg-white text-gray-900 border-2 border-purple-200 p-8 transition-all duration-300 transform hover:-translate-y-2 group-hover:ring-8 group-hover:ring-[#8A2BE2]/10';

  // For light mode make the purple/white overlay appear only on hover (like darkmode)
  const innerOverlay = darkMode ? null : (
    <div className="absolute inset-0 bg-gradient-to-r from-[#8A2BE2]/10 to-white/5 opacity-0 group-hover:opacity-75 transition-opacity duration-500 rounded-lg pointer-events-none z-0"></div>
  );

  // Play icon: plain white icon (no circular background) for both themes
  const playButtonClass = 'flex items-center justify-center text-white transform transition-transform duration-300 group-hover:scale-105';

  const bottomBarClass = 'absolute bottom-0 left-0 w-full h-1 bg-[#903cff] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left';

  return (
    <div className={containerClass}>
      {innerOverlay}
      <div className="p-6">
        <div className="flex items-center justify-center mb-4">
          {icon && (
            <img src={icon} alt={`${title} icon`} className="w-10 h-10 mr-3 animate-card-float-slow" />
          )}
          <h3 className={`text-3xl font-display font-bold text-center drop-shadow-lg hover:scale-105 transition-transform duration-300 animate-card-float-slow ${darkMode ? 'text-[#fcfcfc]' : 'text-[#903cff]'}`}>
            {title}
          </h3>
        </div>

        <p className={`mb-6 text-center font-medium animate-card-float-slow ${darkMode ? 'text-[#903cff]' : 'text-[#0a0a0a]'}`}>{description}</p>

        <div className="relative group">
          {darkMode ? (
            <div className="absolute -inset-1 rounded-lg blur-sm opacity-0 group-hover:opacity-75 transition-opacity duration-500 from-[#8A2BE2]/30 to-white/5 bg-gradient-to-r z-0 pointer-events-none"></div>
          ) : (
            <div className="absolute -inset-1 rounded-lg blur-sm opacity-0 group-hover:opacity-75 transition-opacity duration-500 bg-gradient-to-r from-[#8A2BE2]/10 to-white/5 z-0 pointer-events-none"></div>
          )}
          <div className="relative aspect-video rounded-lg overflow-hidden bg-black z-10">
            {!isPlaying && (
              <button
                onClick={handlePlay}
                className="absolute inset-0 flex items-center justify-center z-20 bg-black/40 group-hover:bg-black/50 transition-colors cursor-pointer"
                aria-label={`Play ${title}`}
              >
                  <div className={playButtonClass}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                </div>
              </button>
            )}

            <video
              ref={videoRef}
              src={videoSrc}
              className="w-full h-full relative z-0 object-cover"
              controls
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
              preload="metadata"
            />
          </div>
        </div>
      </div>
      <div className={bottomBarClass}></div>
    </div>
  );
}
