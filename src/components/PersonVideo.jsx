import { useCallback, useEffect, useRef } from 'react';

const REVEAL_AT = 3.1; // seconds, right as the arms raise and open

function isSafariBrowser() {
  if (typeof navigator === 'undefined') return false;
  return /^((?!chrome|android|crios|fxios).)*safari/i.test(navigator.userAgent);
}

export default function PersonVideo({ onRevealTime, onProgress, replayKey }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const revealedFiredRef = useRef(false);
  const watchHandleRef = useRef(null);
  const canvasRafRef = useRef(null);
  const isMountedRef = useRef(false);
  const useCanvas = isSafariBrowser();

  const cancelWatch = useCallback(() => {
    const video = videoRef.current;
    const handle = watchHandleRef.current;
    if (!handle) return;
    if (
      handle.type === 'rvfc' &&
      video &&
      typeof video.cancelVideoFrameCallback === 'function'
    ) {
      video.cancelVideoFrameCallback(handle.id);
    } else if (handle.type === 'raf') {
      cancelAnimationFrame(handle.id);
    }
    watchHandleRef.current = null;
  }, []);

  const scheduleWatch = useCallback(() => {
    const video = videoRef.current;
    if (!video || !isMountedRef.current) return;

    const checkFrame = () => {
      if (!isMountedRef.current) return;
      const pct = Math.min(100, Math.round((video.currentTime / REVEAL_AT) * 100));
      onProgress?.(pct);
      if (!revealedFiredRef.current && video.currentTime >= REVEAL_AT) {
        revealedFiredRef.current = true;
        onRevealTime();
      }
      if (!video.ended) {
        scheduleWatch();
      }
    };

    if (typeof video.requestVideoFrameCallback === 'function') {
      watchHandleRef.current = {
        type: 'rvfc',
        id: video.requestVideoFrameCallback(checkFrame),
      };
    } else {
      watchHandleRef.current = {
        type: 'raf',
        id: requestAnimationFrame(checkFrame),
      };
    }
  }, [onRevealTime]);

  const startCanvasKey = useCallback(() => {
    if (!useCanvas) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    if (canvasRafRef.current !== null) {
      cancelAnimationFrame(canvasRafRef.current);
      canvasRafRef.current = null;
    }

    const draw = () => {
      if (!isMountedRef.current) return;
      if (video.videoWidth > 0 && canvas.width !== video.videoWidth) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
      }
      if (canvas.width > 0 && canvas.height > 0) {
        ctx.drawImage(video, 0, 0);
        try {
          const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const d = img.data;
          for (let i = 0; i < d.length; i += 4) {
            const r = d[i];
            const g = d[i + 1];
            const b = d[i + 2];
            const m = r > b ? r : b;
            const diff = g - m;
            let t = (diff - 14) / 28;
            t = t < 0 ? 0 : t > 1 ? 1 : t;
            t = t * t * (3 - 2 * t);
            d[i + 3] = (1 - t) * 255;
            if (diff > 0) d[i + 1] = m + diff * 0.15;
          }
          ctx.putImageData(img, 0, 0);
        } catch (e) {
          console.warn('Canvas key blocked (use a local server, not file://)', e);
          return;
        }
      }
      if (!video.ended) {
        canvasRafRef.current = requestAnimationFrame(draw);
      } else {
        canvasRafRef.current = null;
      }
    };

    canvasRafRef.current = requestAnimationFrame(draw);
  }, [useCanvas]);

  // Initial mount effect (StrictMode-safe)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    isMountedRef.current = true;
    revealedFiredRef.current = false;

    const fireReveal = () => {
      if (!isMountedRef.current || revealedFiredRef.current) return;
      revealedFiredRef.current = true;
      onRevealTime();
    };

    const onPointerDown = () => {
      if (isMountedRef.current) {
        video.play().catch(() => { });
      }
    };

    const startInitialPlayback = () => {
      if (!isMountedRef.current) return;
      const p = video.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          document.addEventListener('pointerdown', onPointerDown, { once: true });
        });
      }
      scheduleWatch();
      if (useCanvas) startCanvasKey();
    };

    const onEnded = () => {
      fireReveal();
    };

    const onCanPlayThrough = () => {
      startInitialPlayback();
    };

    const onReducedMotionMetadata = () => {
      if (!isMountedRef.current) return;
      if (Number.isFinite(video.duration) && video.duration > 0) {
        video.currentTime = video.duration;
      }
      fireReveal();
      if (useCanvas) startCanvasKey();
    };

    video.addEventListener('ended', onEnded);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      if (video.readyState >= 1) {
        onReducedMotionMetadata();
      } else {
        video.addEventListener('loadedmetadata', onReducedMotionMetadata, {
          once: true,
        });
      }
    } else if (video.readyState >= 4) {
      startInitialPlayback();
    } else {
      video.addEventListener('canplaythrough', onCanPlayThrough, { once: true });
    }

    return () => {
      isMountedRef.current = false;
      cancelWatch();
      if (canvasRafRef.current !== null) {
        cancelAnimationFrame(canvasRafRef.current);
        canvasRafRef.current = null;
      }
      video.removeEventListener('ended', onEnded);
      video.removeEventListener('canplaythrough', onCanPlayThrough);
      video.removeEventListener('loadedmetadata', onReducedMotionMetadata);
      document.removeEventListener('pointerdown', onPointerDown);
      video.pause();
    };
  }, [cancelWatch, onRevealTime, scheduleWatch, startCanvasKey, useCanvas]);

  // Replay effect: seek to 0, wait for 'seeked', then play without unmounting <video>
  useEffect(() => {
    if (replayKey === 0) return;
    const video = videoRef.current;
    if (!video) return;

    cancelWatch();
    revealedFiredRef.current = false;

    const onSeeked = () => {
      if (!isMountedRef.current) return;
      video.play().catch(() => { });
      scheduleWatch();
      if (useCanvas) startCanvasKey();
    };

    video.addEventListener('seeked', onSeeked, { once: true });
    video.currentTime = 0;

    return () => {
      video.removeEventListener('seeked', onSeeked);
    };
  }, [cancelWatch, replayKey, scheduleWatch, startCanvasKey, useCanvas]);

  return (
    <div className="person-pos">
      <div className="person">
        <video
          ref={videoRef}
          src={useCanvas ? '/assets/man-green.mp4' : '/assets/man.webm'}
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          style={useCanvas ? { display: 'none' } : undefined}
        />
        <canvas ref={canvasRef} aria-hidden="true" hidden={!useCanvas} />
      </div>
    </div>
  );
}
