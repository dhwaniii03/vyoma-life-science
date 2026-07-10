"use client";

import React, { useState, useRef, useEffect } from "react";
import { VideoItem } from "@/lib/videoData";
import Image from "next/image";

interface VideoPlayerProps {
  videos: VideoItem[];
  productName?: string;
}

const VideoPlayer = ({ videos, productName = "Product" }: VideoPlayerProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const currentVideo = videos?.[currentIndex];

  // Update video refs array when videos change
  useEffect(() => {
    videoRefs.current = videoRefs.current.slice(0, videos?.length || 0);
  }, [videos?.length]);

  const handlePlayClick = () => {
    setIsPlaying(true);
  };

  const handleVideoEnded = () => {
    setIsPlaying(false);
    // Auto-play next video if available
    if (currentIndex < videos.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsPlaying(true);
    }
  };

  const handleVideoError = (
    e: React.SyntheticEvent<HTMLVideoElement, Event>,
  ) => {
    const video = e.currentTarget;
    if (video.error) {
      const errorCode = video.error.code;
      const errorMessage = video.error.message || "";

      // Check for FFmpegDemuxer errors (file not found/corrupted/format issue)
      const isDemuxerError =
        errorCode === 4 ||
        errorMessage.includes("DEMUXER_ERROR_COULD_NOT_OPEN") ||
        errorMessage.includes("FFmpegDemuxer") ||
        errorCode === MediaError.MEDIA_ERR_SRC_NOT_SUPPORTED;

      if (isDemuxerError) {
        // Video file cannot be opened - fallback to thumbnail gracefully.
        setIsPlaying(false);
      }
    } else {
      setIsPlaying(false);
    }
  };

  const handlePrev = () => {
    if (videoRefs.current[currentIndex]) {
      videoRefs.current[currentIndex]?.pause();
    }
    setCurrentIndex((prev) => (prev === 0 ? videos.length - 1 : prev - 1));
    setIsPlaying(false);
  };

  const handleNext = () => {
    if (videoRefs.current[currentIndex]) {
      videoRefs.current[currentIndex]?.pause();
    }
    setCurrentIndex((prev) => (prev === videos.length - 1 ? 0 : prev + 1));
    setIsPlaying(false);
  };

  // Handle autoplay when video element becomes available
  useEffect(() => {
    if (isPlaying && currentVideo) {
      const videoElement = videoRefs.current[currentIndex];
      if (videoElement) {
        let cleanupCanPlay: (() => void) | null = null;

        const attemptPlay = async () => {
          try {
            if (videoElement.readyState >= 2) {
              try {
                await videoElement.play();
              } catch {
                // Autoplay prevented by browser policies.
                // Reset the playing state to show the manual play button.
                setIsPlaying(false);
              }
            } else {
              const handleCanPlay = async () => {
                videoElement.removeEventListener("canplay", handleCanPlay);
                try {
                  await videoElement.play();
                } catch {
                  // Autoplay prevented by browser policies.
                  // Reset the playing state to show the manual play button.
                  setIsPlaying(false);
                }
              };
              videoElement.addEventListener("canplay", handleCanPlay);
              cleanupCanPlay = () => videoElement.removeEventListener("canplay", handleCanPlay);

              if (videoElement.readyState === 0) {
                videoElement.load();
              }
            }
          } catch {
            // General playback failure. Reset state.
            setIsPlaying(false);
          }
        };

        const timeoutId = setTimeout(attemptPlay, 150);
        return () => {
          clearTimeout(timeoutId);
          if (cleanupCanPlay) cleanupCanPlay();
        };
      }
    }
  }, [isPlaying, currentIndex, currentVideo]);

  // If no videos, don't render anything
  if (!videos || videos.length === 0) {
    return null;
  }

  return (
    <section className="w-full bg-white py-[50px] md:py-[110px]">
      <div className="max-w-[1512px] mx-auto px-6 md:px-24">
        <div className="flex flex-col items-center">
          <p className="text-[#0A0A0AB2] font-semibold text-sm mb-2">
          Watch How to Apply
          </p>
          <h2 className="text-[#0A0A0A] font-normal text-3xl lg:text-[56px] lg:leading-[65px] mb-[10px] text-center">
            How to Use {productName} in the Field
          </h2>
          <p className="text-[#0A0A0A] text-sm leading-[150%] font-normal text-center max-w-[800px] mb-[60px]">
           Step-by-step videos covering mixing, spraying, and application timing—so you can apply with confidence.
          </p>

          <div className="w-full relative max-w-5xl mx-auto">
            <div className="relative w-full aspect-video overflow-hidden shadow-lg rounded-lg bg-black">
              {!isPlaying ? (
                <div className="relative w-full h-full">
                  <video
                    className="w-full h-full object-cover opacity-60"
                    src="/Coming_Soon_farm.mp4#t=0.1"
                    preload="metadata"
                    playsInline
                  />
                  <button
                    onClick={handlePlayClick}
                    className="absolute inset-0 flex items-center justify-center bg-black/10 hover:bg-black/20 transition-colors group z-20"
                    aria-label="Play video"
                  >
                    <div className="relative flex items-center justify-center">
                      <div className="absolute w-[130px] h-[130px] animate-breathe-slow bg-[#EABE0D33] rounded-full"></div>
                      <div className="absolute w-[90px] h-[90px] animate-breathe-slow bg-[#EABE0D33] rounded-full"></div>
                      <div className="relative w-[70px] h-[70px] bg-[#EABE0D] rounded-full flex items-center justify-center shadow-xl transition-transform duration-300 group-hover:scale-110">
                        <svg
                          width="32"
                          height="32"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M8 5v14l11-7L8 5z" fill="black" />
                        </svg>
                      </div>
                    </div>
                  </button>
                </div>
              ) : (
                <video
                  ref={(el) => {
                    videoRefs.current[0] = el;
                  }}
                  className="w-full h-full object-cover"
                  controls
                  autoPlay
                  playsInline
                  src="/Coming_Soon_farm.mp4" // Original Video Source: src={currentVideo.src}
                  onEnded={handleVideoEnded}
                  onError={handleVideoError}
                >
                  Your browser does not support the video tag.
                </video>
              )}
            </div>

            {/* Video Info (Active for Coming Soon) */}
            <div className="mt-5 text-center">
              <h3 className="text-[#0A0A0A] text-lg md:text-xl font-medium mb-2">
                Coming Soon: Farm Application Guide
              </h3>
              <p className="text-[#0A0A0A]/60 italic text-base leading-[150%] font-normal">
                A detailed walkthrough of our products being used in the field is coming soon.
              </p>
            </div>

            {/* Original Video Info (Commented Out)
            <div className="mt-5 text-center">
              <h3 className="text-[#0A0A0A] text-lg md:text-xl font-medium mb-2">
                {currentVideo.title}
              </h3>
              {currentVideo.description && (
                <p className="text-[#0A0A0A]/60 italic text-base leading-[150%] font-normal">
                  {currentVideo.description}
                </p>
              )}
            </div>
            */}

            {/* Carousel Controls (Commented Out)
            {videos.length > 1 && (
              <>
                <button
                  onClick={handlePrev}
                  className="absolute left-4 md:left-8 top-[25%] md:top-[35%] lg:top-[40%] -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 z-20"
                  aria-label="Previous video"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <button
                  onClick={handleNext}
                  className="absolute right-4 md:right-8 top-[25%] md:top-[35%] lg:top-[40%] -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 z-20"
                  aria-label="Next video"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>

                <div className="flex justify-center gap-2 mt-6">
                  {videos.map((video, index) => (
                    <button
                      key={video.id}
                      onClick={() => {
                        if (videoRefs.current[currentIndex]) {
                          videoRefs.current[currentIndex]?.pause();
                        }
                        setCurrentIndex(index);
                        setIsPlaying(false);
                      }}
                      className={`transition-all duration-300 ${
                        index === currentIndex
                          ? "w-8 h-2 bg-[#EABE0D]"
                          : "w-2 h-2 bg-[#0A0A0A]/30 hover:bg-[#0A0A0A]/50"
                      } rounded-full`}
                      aria-label={`Go to video ${index + 1}`}
                    />
                  ))}
                </div>

                <div className="text-center mt-4 text-sm text-[#0A0A0A]/60">
                  Video {currentIndex + 1} of {videos.length}
                </div>
              </>
            )}
            */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoPlayer;
