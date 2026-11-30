import { Loader2, Square } from 'lucide-react';
import type { AudioState } from '../lib/audio';
import type { LangMode } from '../types';
import { SpeakerWaveIcon } from './FarmIcons';

interface AudioPlayButtonProps {
  id: string;
  textTe: string;
  textEn: string;
  langMode: LangMode;
  audio: AudioState;
  variant?: 'emerald' | 'gold' | 'glass';
  compact?: boolean;
}

export function AudioPlayButton({
  id,
  textTe,
  textEn,
  langMode,
  audio,
  variant = 'emerald',
  compact = false,
}: AudioPlayButtonProps) {
  const isPlaying = audio.playingId === id;
  const isLoading = audio.loadingId === id;
  const speakLang: 'te' | 'en' = langMode === 'en' ? 'en' : 'te';
  const speakText = speakLang === 'te' ? textTe || textEn : textEn || textTe;

  const baseStyles =
    variant === 'gold'
      ? isPlaying
        ? 'bg-amber-600 text-white border-amber-700'
        : 'bg-amber-500 text-white hover:bg-amber-600 border-amber-600/20'
      : variant === 'glass'
        ? isPlaying
          ? 'bg-amber-500 text-white border-amber-400'
          : 'bg-white/15 text-white hover:bg-white/25 border-white/25 backdrop-blur-md'
        : isPlaying
          ? 'bg-emerald-800 text-white border-emerald-900'
          : 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100 border-emerald-200';

  const label = isLoading
    ? langMode === 'en'
      ? 'Preparing audio...'
      : langMode === 'te'
        ? 'ఆడియో సిద్ధమవుతోంది...'
        : 'సిద్ధమవుతోంది · Loading...'
    : isPlaying
      ? langMode === 'en'
        ? 'Stop Audio'
        : langMode === 'te'
          ? 'ఆపండి'
          : 'ఆపండి · Stop'
      : langMode === 'en'
        ? 'Listen Audio'
        : langMode === 'te'
          ? 'వినండి'
          : 'వినండి · Listen';

  return (
    <button
      type="button"
      onClick={() => audio.play(id, speakText, speakLang)}
      aria-label={label}
      className={`inline-flex items-center justify-center gap-2 border font-semibold transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer ${
        compact ? 'min-h-[44px] px-3.5 py-2 text-xs rounded-xl' : 'min-h-[46px] px-4 py-2.5 text-sm rounded-xl'
      } ${baseStyles}`}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
      ) : isPlaying ? (
        <Square className="w-3.5 h-3.5 fill-current shrink-0" />
      ) : (
        <SpeakerWaveIcon className="w-5 h-5 shrink-0" />
      )}
      <span>{label}</span>
    </button>
  );
}
