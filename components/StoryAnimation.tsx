import React, { useState } from 'react';

/**
 * StoryAnimation Component - Video Slideshow
 * Plays 3 videos in a loop with smooth transitions
 */
export const StoryAnimation: React.FC = () => {
  const [currentVideo, setCurrentVideo] = useState<0 | 1 | 2>(0);
  
  const videos = [
    '/2025-12-05T09-50-26_cute_soft_animated_watermarked.mp4',
    '/2025-12-05T09-52-08_now_a_animated_girl_watermarked.mp4',
    '/2025-12-05T09-53-04_the_same_girl_goes_watermarked.mp4',
  ];

  const handleVideoEnd = () => {
    setCurrentVideo((prev) => (prev === 2 ? 0 : (prev + 1) as 0 | 1 | 2));
  };

  return (
    <div className="relative w-full h-[500px] bg-slate-50 rounded-[3rem] shadow-2xl shadow-indigo-100 overflow-hidden border-4 border-white group">
      
      {/* VIDEO SLIDESHOW */}
      <video
        key={currentVideo}
        autoPlay
        onEnded={handleVideoEnd}
        className="w-full h-full object-cover transition-all duration-500"
        playsInline
        muted
      >
        <source src={videos[currentVideo]} type="video/mp4" />
      </video>
      
    </div>
  );
};
