import { ExternalLink, Music, Pause, Play } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { Locale } from '../data/starshipData';

const YOUTUBE_VIDEO_ID = 'u7sTTv_A3IQ';
const YOUTUBE_SHARE_URL = 'https://youtu.be/u7sTTv_A3IQ?si=c4H4EcbJhnRETTVX';

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  setVolume: (vol: number) => void;
  getPlayerState: () => number;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    options: {
      videoId: string;
      width?: string | number;
      height?: string | number;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayer }) => void;
        onStateChange?: (event: { data: number; target: YTPlayer }) => void;
        onError?: () => void;
      };
    }
  ) => YTPlayer;
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface BackgroundMusicPlayerProps {
  soundEnabled: boolean;
  locale: Locale;
  visible: boolean;
}

export function BackgroundMusicPlayer({
  soundEnabled,
  locale,
  visible,
}: BackgroundMusicPlayerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const soundRef = useRef(soundEnabled);
  const userPausedRef = useRef(false);

  const [ready, setReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [embedBlocked, setEmbedBlocked] = useState(false);

  useEffect(() => {
    soundRef.current = soundEnabled;
    if (soundEnabled) {
      userPausedRef.current = false;
      setUserPaused(false);
    }
  }, [soundEnabled]);

  useEffect(() => {
    let mounted = true;

    const initPlayer = () => {
      if (!mounted || !containerRef.current || !window.YT?.Player || playerRef.current) return;

      playerRef.current = new window.YT.Player(containerRef.current, {
        videoId: YOUTUBE_VIDEO_ID,
        width: 240,
        height: 135,
        playerVars: {
          autoplay: 1,
          controls: 0,
          disablekb: 1,
          fs: 0,
          loop: 1,
          modestbranding: 1,
          playsinline: 1,
          playlist: YOUTUBE_VIDEO_ID,
          rel: 0,
          origin: window.location.origin,
        },
        events: {
          onReady: ({ target }) => {
            if (!mounted) return;
            setReady(true);
            target.setVolume(45);
            if (soundRef.current && !userPausedRef.current) {
              target.unMute();
              target.playVideo();
            }
          },
          onStateChange: ({ data, target }) => {
            if (!mounted) return;
            // 1 = PLAYING, 0 = ENDED, 2 = PAUSED
            if (data === 1) {
              setIsPlaying(true);
            } else if (data === 0) {
              if (soundRef.current && !userPausedRef.current) {
                target.playVideo();
              }
            } else if (data === 2) {
              setIsPlaying(false);
            }
          },
          onError: () => {
            if (!mounted) return;
            setEmbedBlocked(true);
            setIsPlaying(false);
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevCallback?.();
        initPlayer();
      };

      const existingScript = document.querySelector<HTMLScriptElement>(
        'script[src="https://www.youtube.com/iframe_api"]'
      );
      if (!existingScript) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        tag.async = true;
        document.head.appendChild(tag);
      }
    }

    return () => {
      mounted = false;
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // Ignore YT teardown race
        }
        playerRef.current = null;
      }
    };
  }, []);

  // Keep player synchronized with global soundEnabled and manual pause
  useEffect(() => {
    const player = playerRef.current;
    if (!player || !ready) return;

    if (!soundEnabled || userPaused) {
      player.mute();
      player.pauseVideo();
      setIsPlaying(false);
    } else {
      player.unMute();
      player.setVolume(45);
      player.playVideo();
    }
  }, [ready, soundEnabled, userPaused]);

  // Browser autoplay unlock: start playback on first user gesture if not already playing
  useEffect(() => {
    if (!ready || !soundEnabled || userPaused || isPlaying || embedBlocked) return undefined;

    const unlockPlayback = () => {
      const player = playerRef.current;
      if (!player || !soundRef.current || userPausedRef.current) return;
      player.unMute();
      player.setVolume(45);
      player.playVideo();
    };

    window.addEventListener('pointerdown', unlockPlayback, { passive: true });
    window.addEventListener('keydown', unlockPlayback);
    return () => {
      window.removeEventListener('pointerdown', unlockPlayback);
      window.removeEventListener('keydown', unlockPlayback);
    };
  }, [embedBlocked, isPlaying, ready, soundEnabled, userPaused]);

  const togglePlay = useCallback(() => {
    const player = playerRef.current;
    if (!player || !ready) return;

    if (isPlaying) {
      userPausedRef.current = true;
      setUserPaused(true);
      player.pauseVideo();
      setIsPlaying(false);
    } else {
      userPausedRef.current = false;
      setUserPaused(false);
      player.unMute();
      player.setVolume(45);
      player.playVideo();
    }
  }, [isPlaying, ready]);

  return (
    <>
      {/* Hidden non-zero offscreen container required by YouTube IFrame API */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -bottom-56 -left-72 h-36 w-64 overflow-hidden opacity-0"
      >
        <div ref={containerRef} />
      </div>

      {/* Sleek bottom-left HUD music pill */}
      {visible && (
        <div className="fixed bottom-2.5 left-4 z-30 flex items-center gap-2 sm:left-6">
          {embedBlocked ? (
            <a
              href={YOUTUBE_SHARE_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[38px] touch-manipulation items-center gap-2 rounded-full border border-cyan-400/30 bg-[#050d1f]/80 px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-cyan-200 backdrop-blur-xl transition hover:border-cyan-300 hover:text-white"
            >
              <Music className="h-3 w-3 text-cyan-400" />
              <span>{locale === 'en' ? 'PLAY THEME' : 'LIRE THÈME'}</span>
              <ExternalLink className="h-2.5 w-2.5 opacity-75" />
            </a>
          ) : (
            <button
              type="button"
              onClick={togglePlay}
              disabled={!ready}
              aria-pressed={isPlaying}
              aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
              className="group inline-flex min-h-[38px] touch-manipulation items-center gap-2 rounded-full border border-cyan-400/30 bg-[#050d1f]/80 px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-slate-200 backdrop-blur-xl transition hover:border-cyan-300 hover:text-white disabled:opacity-50"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3 w-3 text-cyan-300" />
                  <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
                    <span className="h-2.5 w-[2px] animate-pulse rounded-full bg-emerald-400" />
                    <span
                      className="h-3 w-[2px] animate-pulse rounded-full bg-yellow-400"
                      style={{ animationDelay: '150ms' }}
                    />
                    <span
                      className="h-2 w-[2px] animate-pulse rounded-full bg-red-400"
                      style={{ animationDelay: '300ms' }}
                    />
                  </span>
                </>
              ) : (
                <Play className="h-3 w-3 text-cyan-300" />
              )}
              <span>
                {!ready
                  ? locale === 'en'
                    ? 'LOADING AUDIO...'
                    : 'CHARGEMENT...'
                  : isPlaying
                  ? locale === 'en'
                    ? 'MUSIC ON'
                    : 'MUSIQUE ON'
                  : locale === 'en'
                  ? 'PLAY MUSIC'
                  : 'LIRE MUSIQUE'}
              </span>
            </button>
          )}
        </div>
      )}
    </>
  );
}
