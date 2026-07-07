import React, { useState, useRef, useEffect } from "react";
import { parseVideoUrl } from "../../../../utils/helpers/video";
import type { VideoSource } from "../../../../utils/helpers/video";
import { PauseIcon, PlayIcon } from "../../icons/index";
import "./TrailerPlayer.scss";

type Props = {
  url: string;
  movieTitle: string;
};

export const TrailerPlayer: React.FC<Props> = ({ url, movieTitle }) => {
  const video: VideoSource = parseVideoUrl(url);
  const [isHovered, setIsHovered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0); // процент прогресса
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerRef = useRef<YT.Player | null>(null);

  // YouTube API
  useEffect(() => {
    if (video.type === "youtube" && !window.YT) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      document.body.appendChild(tag);
    }
  }, [video.type]);

  useEffect(() => {
    if (video.type === "youtube") {
      const interval = setInterval(() => {
        if (window.YT && window.YT.Player && !playerRef.current) {
          playerRef.current = new window.YT.Player(`yt-player`, {
            videoId: video.id,
            playerVars: {
              controls: 0,
              modestbranding: 1,
              rel: 0,
              playsinline: 1,
            },
            events: {
              onReady: (event: YT.PlayerEvent) => event.target.playVideo(),
              onStateChange: (e: YT.OnStateChangeEvent) =>
                setIsPlaying(e.data === YT.PlayerState.PLAYING),
            },
          });
          clearInterval(interval);
        }
      }, 100);
      return () => clearInterval(interval);
    }
  }, [video]);

  // Обновление прогресса
  useEffect(() => {
    let animFrame: number;
    const updateProgress = () => {
      if (video.type === "mp4" && videoRef.current) {
        setProgress(
          (videoRef.current.currentTime / videoRef.current.duration) * 100,
        );
      } else if (video.type === "youtube" && playerRef.current) {
        const duration = playerRef.current.getDuration();
        const current = playerRef.current.getCurrentTime();
        setProgress((current / duration) * 100);
      }
      animFrame = requestAnimationFrame(updateProgress);
    };
    updateProgress();
    return () => cancelAnimationFrame(animFrame);
  }, [video.type]);

  // Переключение Play/Pause
  const togglePlay = () => {
    if (video.type === "mp4" && videoRef.current) {
      if (isPlaying) videoRef.current.pause();
      else videoRef.current.play();
      setIsPlaying(!isPlaying);
    } else if (video.type === "youtube" && playerRef.current) {
      if (isPlaying) playerRef.current.pauseVideo();
      else playerRef.current.playVideo();
      setIsPlaying(!isPlaying);
    }
  };

  // Перемотка видео через прогресс-бар
  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);
    setProgress(value);
    if (video.type === "mp4" && videoRef.current) {
      videoRef.current.currentTime = (videoRef.current.duration * value) / 100;
    } else if (video.type === "youtube" && playerRef.current) {
      playerRef.current.seekTo(
        (playerRef.current.getDuration() * value) / 100,
        true,
      );
    }
  };

  return (
    <div
      className="trailer-player-wrapper"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {video.type === "youtube" ? (
        <div id="yt-player" className="trailer-player"></div>
      ) : video.type === "mp4" ? (
        <video
          ref={videoRef}
          className="trailer-player"
          src={video.src}
          autoPlay
          muted
        />
      ) : (
        <div className="trailer-player__error">Трейлер недоступен</div>
      )}

      <button
        className={`trailer-player__center-btn ${isHovered ? "visible" : ""}`}
        onClick={togglePlay}
      >
        {isPlaying ? <PauseIcon /> : <PlayIcon />}
      </button>

      <div className={`trailer-player__title ${isHovered ? "visible" : ""}`}>
        {movieTitle}
      </div>

      {/* Прогресс-бар */}
      <input
        type="range"
        min={0}
        max={100}
        value={progress}
        onChange={handleSeek}
        className="trailer-player__progress"
      />
    </div>
  );
};
