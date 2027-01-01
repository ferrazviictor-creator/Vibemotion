"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import Image from "next/image";
import { AlertCircle, Play, RotateCcw, X } from "lucide-react";
import type { Product } from "@/lib/catalog-data";
import { parsePreviewSource } from "@/lib/preview-sources";

type YouTubePlayerInstance = {
  mute: () => void;
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  destroy: () => void;
};

type YouTubePlayerEvent = {
  target: YouTubePlayerInstance;
  data?: number;
};

type YouTubeNamespace = {
  Player: new (
    element: HTMLElement,
    options: {
      videoId: string;
      width?: string | number;
      height?: string | number;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: YouTubePlayerEvent) => void;
        onStateChange?: (event: YouTubePlayerEvent) => void;
        onError?: () => void;
      };
    },
  ) => YouTubePlayerInstance;
  PlayerState: {
    ENDED: number;
  };
};

declare global {
  interface Window {
    YT?: YouTubeNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let youtubeApiPromise: Promise<YouTubeNamespace> | null = null;

function loadYouTubeIframeApi(): Promise<YouTubeNamespace> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("YouTube API unavailable on server."));
  }

  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }

  if (youtubeApiPromise) {
    return youtubeApiPromise;
  }

  youtubeApiPromise = new Promise<YouTubeNamespace>((resolve, reject) => {
    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]',
    );

    const previousCallback = window.onYouTubeIframeAPIReady;
    const timeoutId = window.setTimeout(() => {
      youtubeApiPromise = null;
      reject(new Error("Tempo esgotado ao carregar a API do YouTube."));
    }, 12000);

    window.onYouTubeIframeAPIReady = () => {
      window.clearTimeout(timeoutId);
      if (typeof previousCallback === "function") {
        previousCallback();
      }
      if (window.YT?.Player) {
        resolve(window.YT);
      } else {
        youtubeApiPromise = null;
        reject(new Error("API do YouTube não disponível."));
      }
    };

    if (!existingScript) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.onerror = () => {
        window.clearTimeout(timeoutId);
        youtubeApiPromise = null;
        reject(new Error("Falha ao carregar a API do YouTube."));
      };
      document.head.appendChild(script);
    }
  });

  return youtubeApiPromise;
}

function stopPropagation(
  event: ReactMouseEvent<HTMLElement> | ReactPointerEvent<HTMLElement>,
) {
  event.stopPropagation();
}

function YouTubeInlinePlayer({
  videoId,
  title,
  onReady,
  onError,
}: {
  videoId: string;
  title: string;
  onReady: () => void;
  onError: () => void;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const onReadyRef = useRef(onReady);
  const onErrorRef = useRef(onError);

  useEffect(() => {
    onReadyRef.current = onReady;
    onErrorRef.current = onError;
  }, [onError, onReady]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let cancelled = false;
    let player: YouTubePlayerInstance | null = null;
    const mountNode = document.createElement("div");
    mountNode.className = "h-full w-full";
    mountNode.setAttribute("aria-label", `Prévia de vídeo de ${title}`);
    host.replaceChildren(mountNode);

    loadYouTubeIframeApi()
      .then((YT) => {
        if (cancelled || !host.isConnected) return;

        player = new YT.Player(mountNode, {
          videoId,
          width: "100%",
          height: "100%",
          playerVars: {
            autoplay: 1,
            mute: 1,
            loop: 1,
            playlist: videoId,
            playsinline: 1,
            controls: 1,
            rel: 0,
            modestbranding: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              if (cancelled) return;
              event.target.mute();
              event.target.playVideo();
              onReadyRef.current();
            },
            onStateChange: (event) => {
              if (cancelled) return;
              if (event.data === YT.PlayerState.ENDED) {
                event.target.seekTo(0, true);
                event.target.playVideo();
              }
            },
            onError: () => {
              if (!cancelled) {
                onErrorRef.current();
              }
            },
          },
        });
      })
      .catch(() => {
        if (!cancelled) {
          onErrorRef.current();
        }
      });

    return () => {
      cancelled = true;
      if (player) {
        try {
          player.pauseVideo();
          player.seekTo(0, true);
          player.destroy();
        } catch {
          // Ignore destroy errors when iframe is already detached
        }
      }
      host.replaceChildren();
    };
  }, [title, videoId]);

  return (
    <div
      ref={hostRef}
      className="h-full w-full bg-black [&_iframe]:h-full [&_iframe]:w-full [&_iframe]:border-0"
    />
  );
}

type CardPreviewPlayerProps = {
  product: Product;
  isActive: boolean;
  onActivate: (productId: string) => void;
  onDeactivate: () => void;
};

export function CardPreviewPlayer({
  product,
  isActive,
  onActivate,
  onDeactivate,
}: CardPreviewPlayerProps) {
  const source = useMemo(
    () => parsePreviewSource(product.previewUrl),
    [product.previewUrl],
  );
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isTouchModeRef = useRef(false);
  const [failedState, setFailedState] = useState<{
    sourceKey: string;
    attempt: number;
  } | null>(null);
  const [readyState, setReadyState] = useState<{
    sourceKey: string;
    attempt: number;
  } | null>(null);
  const [attempt, setAttempt] = useState(0);

  const sourceKey = source
    ? source.kind === "youtube"
      ? `yt:${source.videoId}`
      : `video:${source.url}`
    : "";

  const hasError =
    isActive &&
    failedState !== null &&
    failedState.sourceKey === sourceKey &&
    failedState.attempt === attempt;

  const isMediaReady =
    isActive &&
    readyState !== null &&
    readyState.sourceKey === sourceKey &&
    readyState.attempt === attempt;

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!isActive || !videoEl) return;

    videoEl.muted = true;
    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Browser may defer autoplay until user gesture on restricted devices
      });
    }

    return () => {
      try {
        videoEl.pause();
        videoEl.currentTime = 0;
      } catch {
        // Ignore media reset errors during unmount
      }
    };
  }, [attempt, isActive, sourceKey]);

  function resetAndDeactivate() {
    const videoEl = videoRef.current;
    if (videoEl) {
      try {
        videoEl.pause();
        videoEl.currentTime = 0;
      } catch {
        // Ignore media reset errors
      }
    }
    setFailedState(null);
    setReadyState(null);
    onDeactivate();
  }

  function handlePointerEnter(event: ReactPointerEvent<HTMLDivElement>) {
    if (!source || event.pointerType !== "mouse") return;
    isTouchModeRef.current = false;
    setFailedState(null);
    setReadyState(null);
    setAttempt(0);
    onActivate(product.id);
  }

  function handlePointerLeave(event: ReactPointerEvent<HTMLDivElement>) {
    if (!source || event.pointerType !== "mouse" || isTouchModeRef.current) {
      return;
    }
    if (isActive) {
      resetAndDeactivate();
    }
  }

  function handleActivateClick(event: ReactMouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.stopPropagation();
    if (!source) return;
    setFailedState(null);
    setReadyState(null);
    setAttempt(0);
    onActivate(product.id);
  }

  function handleButtonPointerDown(event: ReactPointerEvent<HTMLButtonElement>) {
    isTouchModeRef.current = event.pointerType !== "mouse";
    event.stopPropagation();
  }

  function handleClose(event: ReactMouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.stopPropagation();
    isTouchModeRef.current = false;
    resetAndDeactivate();
  }

  function handleRetry(event: ReactMouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.stopPropagation();
    setFailedState(null);
    setReadyState(null);
    setAttempt((current) => current + 1);
  }

  function handleMediaReady() {
    setReadyState({ sourceKey, attempt });
  }

  function handleMediaError() {
    setFailedState({ sourceKey, attempt });
  }

  if (!source) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-t-[10px] bg-[#111721]">
        <Image
          src={product.thumbnail}
          alt={product.title}
          width={720}
          height={405}
          className="h-full w-full object-cover"
          sizes="(max-width:560px) 50vw, (max-width:920px) 33vw, 25vw"
        />
      </div>
    );
  }

  return (
    <div
      className="relative aspect-video w-full overflow-hidden rounded-t-[10px] bg-[#111721]"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      <Image
        src={product.thumbnail}
        alt={product.title}
        width={720}
        height={405}
        className="h-full w-full object-cover"
        sizes="(max-width:560px) 50vw, (max-width:920px) 33vw, 25vw"
      />

      {isActive ? (
        <div
          className={`absolute inset-0 bg-[#07090C] transition-opacity duration-200 ${
            isMediaReady || hasError ? "opacity-100" : "opacity-0"
          }`}
          onPointerDown={stopPropagation}
          onClick={stopPropagation}
        >
          {hasError ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 bg-[#07090C] px-3 text-center">
              <AlertCircle
                aria-hidden="true"
                className="h-5 w-5 text-[#35C8FF]"
              />
              <p className="font-tektur text-[.54rem] font-bold uppercase tracking-[.08em] text-white/80">
                Não foi possível carregar a prévia
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={handleRetry}
                  className="font-tektur inline-flex h-7 items-center gap-1 rounded-[6px] bg-[#35C8FF] px-2.5 text-[.5rem] font-black uppercase tracking-[.08em] text-[#05070A] transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35C8FF]"
                >
                  <RotateCcw className="h-3 w-3" />
                  Tentar novamente
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="font-tektur inline-flex h-7 items-center gap-1 rounded-[6px] border border-white/18 bg-white/[.05] px-2.5 text-[.5rem] font-black uppercase tracking-[.08em] text-white transition hover:border-[#35C8FF] hover:text-[#35C8FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35C8FF]"
                >
                  Voltar à capa
                </button>
              </div>
            </div>
          ) : source.kind === "video" ? (
            <video
              ref={videoRef}
              key={`${sourceKey}:${attempt}`}
              src={source.url}
              poster={product.thumbnail}
              autoPlay
              muted
              loop
              playsInline
              controls
              preload="auto"
              onLoadedData={handleMediaReady}
              onPlaying={handleMediaReady}
              onError={handleMediaError}
              aria-label={`Prévia de vídeo de ${product.title}`}
              className="h-full w-full bg-[#07090C] object-contain"
            />
          ) : (
            <YouTubeInlinePlayer
              key={`${sourceKey}:${attempt}`}
              videoId={source.videoId}
              title={product.title}
              onReady={handleMediaReady}
              onError={handleMediaError}
            />
          )}

          {!hasError ? (
            <button
              type="button"
              onClick={handleClose}
              aria-label={`Fechar prévia e voltar à capa de ${product.title}`}
              title="Voltar à capa"
              className="absolute right-2 top-2 z-10 grid h-7 w-7 place-items-center rounded-full border border-[#35C8FF]/70 bg-black/75 text-white backdrop-blur-sm transition hover:bg-[#35C8FF] hover:text-[#05070A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35C8FF]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>
      ) : null}

      <button
        type="button"
        onClick={handleActivateClick}
        onPointerDown={handleButtonPointerDown}
        aria-label={`Reproduzir prévia de ${product.title}`}
        tabIndex={isActive ? -1 : 0}
        className={`absolute inset-0 block h-full w-full cursor-pointer text-left transition-opacity duration-200 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#35C8FF] ${
          isActive && (isMediaReady || hasError)
            ? "pointer-events-none opacity-0"
            : "opacity-100"
        }`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-black/22"
        />
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#35C8FF]/85 bg-black/60 text-white backdrop-blur-sm transition hover:border-[#35C8FF] hover:bg-black/75"
        >
          <Play className="ml-0.5 h-4 w-4 fill-white text-white" />
        </span>
      </button>
    </div>
  );
}
