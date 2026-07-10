"use client";

import React, { useState, useRef, useEffect } from "react";
import { VideoItem } from "@/lib/videoData";
import Image from "next/image";

interface VideoCarouselProps {
  videos: VideoItem[];
  productName?: string;
}

const VideoCarousel = ({
  videos,
  productName = "Product",
}: VideoCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playingVideoIndex, setPlayingVideoIndex] = useState<number | null>(
    null,
  );
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [isVideoLoading, setIsVideoLoading] = useState(false);

  // Helper function to normalize video source URL
  // In production, some servers may require URL encoding for filenames with spaces
  const normalizeVideoSrc = (src: string): string => {
    if (!src) return src;

    // For relative paths, browsers typically handle spaces fine
    // But if there are issues, we can try encoding
    // For now, return as-is to avoid breaking working paths
    // If needed, uncomment the encoding below:

    // if (src.startsWith('/') && src.includes(' ')) {
    //   const parts = src.split('/');
    //   const encodedParts = parts.map((part, index) => {
    //     if (index === 0 || part === '') return part; // Keep leading slash
    //     return encodeURIComponent(part);
    //   });
    //   return encodedParts.join('/');
    // }

    return src;
  };

  const currentVideo = videos?.[currentIndex];

  const handlePrev = () => {
    // Stop current video if playing
    if (playingVideoIndex !== null && videoRefs.current[playingVideoIndex]) {
      videoRefs.current[playingVideoIndex]?.pause();
    }
    setCurrentIndex((prev) => (prev === 0 ? videos.length - 1 : prev - 1));
    setIsPlaying(false);
    setPlayingVideoIndex(null);
  };

  const handleNext = () => {
    // Stop current video if playing
    if (playingVideoIndex !== null && videoRefs.current[playingVideoIndex]) {
      videoRefs.current[playingVideoIndex]?.pause();
    }
    setCurrentIndex((prev) => (prev === videos.length - 1 ? 0 : prev + 1));
    setIsPlaying(false);
    setPlayingVideoIndex(null);
  };

  const handlePlayClick = () => {
    const videoSrc = currentVideo?.src;
    if (!videoSrc) {
      // Gracefully prevent playing if no source exists
      return;
    }

    // Set playing state - useEffect will handle autoplay
    setIsPlaying(true);
    setPlayingVideoIndex(currentIndex);
  };

  const handleVideoEnded = () => {
    setIsPlaying(false);
    setPlayingVideoIndex(null);
  };

  const handleVideoPause = () => {
    setIsPlaying(false);
    setPlayingVideoIndex(null);
  };

  const handleVideoPlay = () => {
    setIsPlaying(true);
    setPlayingVideoIndex(currentIndex);
  };

  const handleVideoError = (
    e: React.SyntheticEvent<HTMLVideoElement, Event>,
  ) => {
    const video = e.currentTarget;
    if (video.error) {
      const errorCode = video.error.code;
      const errorMessage = video.error.message || "";

      // Check for FFmpegDemuxer errors - this means the file cannot be opened/decoded
      const isDemuxerError =
        errorCode === MediaError.MEDIA_ERR_SRC_NOT_SUPPORTED ||
        errorCode === 4 ||
        errorMessage.includes("DEMUXER_ERROR_COULD_NOT_OPEN") ||
        errorMessage.includes("FFmpegDemuxer") ||
        errorMessage.includes("no supported sources");

      if (isDemuxerError) {
        // Video file cannot be opened - file doesn't exist, corrupted, or format not supported.
        // Silently fallback to thumbnail.
        setIsPlaying(false);
        setPlayingVideoIndex(null);
        return;
      }

      if (errorCode === MediaError.MEDIA_ERR_NETWORK) {
        // Network error, drop the playback and return to thumbnail UI.
        setIsPlaying(false);
        setPlayingVideoIndex(null);
      } else {
        // Other errors - fallback to thumbnail.
        setIsPlaying(false);
        setPlayingVideoIndex(null);
      }
    } else {
      // Fallback: show thumbnail instead
      setIsPlaying(false);
      setPlayingVideoIndex(null);
    }
  };

  const handleVideoLoadStart = () => {
    setIsVideoLoading(true); // Show a CSS spinner
  };

  const handleVideoCanPlay = () => {
    setIsVideoLoading(false); // Video is buffered, hide spinner
  };

  // Update video refs array when videos change
  useEffect(() => {
    videoRefs.current = videoRefs.current.slice(0, videos?.length || 0);
  }, [videos?.length]);

  // Handle autoplay when video element becomes available
  useEffect(() => {
    if (isPlaying && playingVideoIndex === currentIndex && currentVideo) {
      const videoElement = videoRefs.current[currentIndex];
      if (videoElement) {
        // Validate video source exists
        const videoSrc = currentVideo.src;
        if (!videoSrc) {
          // Gracefully abort if source doesn't exist.
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setIsPlaying(false);
          setPlayingVideoIndex(null);
          return;
        }

        let cleanupListeners: (() => void) | null = null;
        
        // Try to play the video when it's ready
        const attemptPlay = async () => {
          try {
            // Check if video is already ready
            if (videoElement.readyState >= 2) {
              try {
                await videoElement.play();
              } catch {
                // Autoplay was prevented by browser policies.
                // Reset the playing state to show the manual play button.
                setIsPlaying(false);
                setPlayingVideoIndex(null);
              }
            } else {
              // Wait for video to be ready
              const handleCanPlay = async () => {
                videoElement.removeEventListener("canplay", handleCanPlay);
                videoElement.removeEventListener("error", handleError);
                videoElement.removeEventListener(
                  "loadedmetadata",
                  handleLoadedMetadata,
                );
                try {
                  await videoElement.play();
                } catch {
                  // Autoplay prevented by browser policies.
                  // Reset state to show manual play button.
                  setIsPlaying(false);
                  setPlayingVideoIndex(null);
                }
              };

              const handleLoadedMetadata = () => {
                // Check if video has valid source
                if (
                  videoElement.videoWidth === 0 &&
                  videoElement.videoHeight === 0
                ) {
                  // Video has no valid dimensions, source may be invalid.
                  // Prevent it from hanging and fallback to thumbnail state.
                  videoElement.removeEventListener(
                    "loadedmetadata",
                    handleLoadedMetadata,
                  );
                  videoElement.removeEventListener("canplay", handleCanPlay);
                  videoElement.removeEventListener("error", handleError);
                  setIsPlaying(false);
                  setPlayingVideoIndex(null);
                }
              };

              const handleError = () => {
                videoElement.removeEventListener("canplay", handleCanPlay);
                videoElement.removeEventListener("error", handleError);
                videoElement.removeEventListener(
                  "loadedmetadata",
                  handleLoadedMetadata,
                );
                // Fallback to thumbnail when loading goes wrong
                setIsPlaying(false);
                setPlayingVideoIndex(null);
              };

              videoElement.addEventListener("canplay", handleCanPlay);
              videoElement.addEventListener("error", handleError);
              videoElement.addEventListener(
                "loadedmetadata",
                handleLoadedMetadata,
              );
              
              cleanupListeners = () => {
                videoElement.removeEventListener("canplay", handleCanPlay);
                videoElement.removeEventListener("error", handleError);
                videoElement.removeEventListener("loadedmetadata", handleLoadedMetadata);
              };

              // Trigger load if needed
              if (videoElement.readyState === 0) {
                videoElement.load();
              }
            }
          } catch {
            // General playback failure. Reset state.
            setIsPlaying(false);
            setPlayingVideoIndex(null);
          }
        };

        // Small delay to ensure element is fully mounted in DOM
        const timeoutId = setTimeout(attemptPlay, 150);
        return () => {
          clearTimeout(timeoutId);
          if (cleanupListeners) cleanupListeners();
        };
      }
    }
  }, [isPlaying, playingVideoIndex, currentIndex, currentVideo]);



  // If no videos, don't render anything
  if (!videos || videos.length === 0) {
    return null;
  }

  return (
    <section className="w-full bg-white py-[50px] md:py-[110px]">
      <div className="max-w-[1512px] mx-auto px-6 md:px-24">
        <div className="flex flex-col items-center">
          {/* Section Header */}
          <p className="text-[#0A0A0AB2] font-semibold text-sm mb-2">
            Watch How to Apply It
          </p>
          <h2 className="text-[#0A0A0A] font-normal text-3xl lg:text-[56px] lg:leading-[65px] mb-[10px] text-center">
            How to Use {productName} in the Field
          </h2>
          <p className="text-[#0A0A0A] text-sm leading-[150%] font-normal text-center max-w-[800px] mb-[60px]">
            These videos explain mixing, spraying and timing so you can apply
            confidently.
          </p>

          {/* Video Carousel Container */}
          <div className="w-full relative max-w-5xl mx-auto">
            {/* Main Video Display */}
            <div className="relative w-full aspect-video overflow-hidden shadow-lg rounded-lg">
              {!isPlaying || playingVideoIndex !== currentIndex ? (
                <div className="relative w-full h-full">
                  {currentVideo.thumbnail ? (
                    <Image
                      src={currentVideo.thumbnail}
                      alt={currentVideo.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                      <div className="text-gray-400">Loading thumbnail...</div>
                    </div>
                  )}
                  <button
                    onClick={handlePlayClick}
                    className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors group z-20"
                    aria-label="Play video"
                  >
                    <div className="relative flex items-center justify-center">
                      {/* Breathing animations */}
                      <div className="absolute w-[130px] h-[130px] animate-breathe-slow bg-[#EABE0D33] rounded-full"></div>
                      <div className="absolute w-[90px] h-[90px] animate-breathe-slow bg-[#EABE0D33] rounded-full"></div>

                      {/* Main Play Icon Box */}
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
                    videoRefs.current[currentIndex] = el;
                  }}
                  className="w-full h-full object-cover"
                  controls
                  autoPlay
                  playsInline
                  preload="none"
                  src={
                    currentVideo.src
                      ? normalizeVideoSrc(currentVideo.src)
                      : undefined
                  }
                  onEnded={handleVideoEnded}
                  onPlay={handleVideoPlay}
                  onPause={handleVideoPause}
                  onError={handleVideoError}
                  onLoadStart={handleVideoLoadStart}
                  onCanPlay={handleVideoCanPlay}
                  onLoadedMetadata={() => {
                    // Validate video loaded successfully
                    const video = videoRefs.current[currentIndex];
                    if (
                      video &&
                      (video.videoWidth === 0 || video.videoHeight === 0)
                    ) {
                      // Trigger error handler to fall back if dimensions are completely invalid.
                      handleVideoError({
                        currentTarget: video,
                      } as React.SyntheticEvent<HTMLVideoElement, Event>);
                    }
                  }}
                >
                  Your browser does not support the video tag.
                </video>
              )}
            </div>

            {/* Video Info */}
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

            {/* Carousel Controls */}
            {videos.length > 1 && (
              <>
                {/* Navigation Arrows */}
                <button
                  onClick={handlePrev}
                  className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 z-20"
                  aria-label="Previous video"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M15 18l-6-6 6-6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <button
                  onClick={handleNext}
                  className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 z-20"
                  aria-label="Next video"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M9 18l6-6-6-6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                {/* Video Indicators */}
                <div className="flex justify-center gap-2 mt-6">
                  {videos.map((video, index) => (
                    <button
                      key={video.id}
                      onClick={() => {
                        // Stop current video if playing
                        if (
                          playingVideoIndex !== null &&
                          videoRefs.current[playingVideoIndex]
                        ) {
                          videoRefs.current[playingVideoIndex]?.pause();
                        }
                        setCurrentIndex(index);
                        setIsPlaying(false);
                        setPlayingVideoIndex(null);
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

                {/* Video Counter */}
                <div className="text-center mt-4 text-sm text-[#0A0A0A]/60">
                  Video {currentIndex + 1} of {videos.length}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoCarousel;
