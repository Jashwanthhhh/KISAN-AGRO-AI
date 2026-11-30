import { useCallback, useEffect, useRef, useState } from 'react';

export interface AudioState {
  playingId: string | null;
  loadingId: string | null;
  progress: number;
  error: string | null;
  play: (id: string, text: string, lang: 'te' | 'en') => Promise<void>;
  stop: () => void;
}

const audioCache = new Map<string, string>();

export function useAudioPlayer(): AudioState {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [progress, setProgress] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const activeReqRef = useRef<number>(0);

  const stop = useCallback(() => {
    activeReqRef.current += 1;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    setPlayingId(null);
    setLoadingId(null);
    setProgress(0);
  }, []);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const play = useCallback(
    async (id: string, text: string, lang: 'te' | 'en') => {
      if (playingId === id || loadingId === id) {
        stop();
        return;
      }

      stop();
      setError(null);
      const reqId = ++activeReqRef.current;
      const cacheKey = `${lang}::${text.slice(0, 600)}`;

      try {
        let dataUrl = audioCache.get(cacheKey);
        if (!dataUrl) {
          setLoadingId(id);
          const res = await fetch('/api/tts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text, lang }),
          });
          const data = await res.json();
          if (!res.ok) {
            throw new Error(data.error || 'Could not generate audio.');
          }
          dataUrl = `data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`;
          audioCache.set(cacheKey, dataUrl);
        }

        if (activeReqRef.current !== reqId) return;

        const audio = new Audio(dataUrl);
        audioRef.current = audio;

        audio.ontimeupdate = () => {
          if (audio.duration && Number.isFinite(audio.duration)) {
            setProgress(Math.min(100, (audio.currentTime / audio.duration) * 100));
          }
        };

        audio.onended = () => {
          if (activeReqRef.current === reqId) {
            setPlayingId(null);
            setProgress(0);
            audioRef.current = null;
          }
        };

        audio.onerror = () => {
          if (activeReqRef.current === reqId) {
            setPlayingId(null);
            setLoadingId(null);
            setError('Audio playback failed on this device.');
          }
        };

        setLoadingId(null);
        setPlayingId(id);
        await audio.play();
      } catch (err) {
        if (activeReqRef.current === reqId) {
          setLoadingId(null);
          setPlayingId(null);
          setError(err instanceof Error ? err.message : 'Unable to play audio.');
        }
      }
    },
    [loadingId, playingId, stop]
  );

  return { playingId, loadingId, progress, error, play, stop };
}

export function fileToBase64(file: File): Promise<{ base64: string; mimeType: string; previewUrl: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const commaIdx = result.indexOf(',');
      const base64 = commaIdx >= 0 ? result.slice(commaIdx + 1) : result;
      resolve({
        base64,
        mimeType: file.type || 'image/jpeg',
        previewUrl: result,
      });
    };
    reader.onerror = () => reject(new Error('Failed to read selected image.'));
    reader.readAsDataURL(file);
  });
}

export async function imageUrlToBase64(
  url: string
): Promise<{ base64: string; mimeType: string; previewUrl: string }> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Could not load sample image.');
  }
  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const commaIdx = result.indexOf(',');
      const base64 = commaIdx >= 0 ? result.slice(commaIdx + 1) : result;
      resolve({
        base64,
        mimeType: blob.type || 'image/jpeg',
        previewUrl: url,
      });
    };
    reader.onerror = () => reject(new Error('Could not process sample image.'));
    reader.readAsDataURL(blob);
  });
}
