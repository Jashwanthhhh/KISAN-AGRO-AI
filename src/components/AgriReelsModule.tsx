import {
  Bookmark,
  ChevronDown,
  ChevronUp,
  Heart,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import { AGRI_REELS } from '../data/seedData';
import type { AudioState } from '../lib/audio';
import type { AgriReel, LangMode } from '../types';
import { AudioPlayButton } from './AudioPlayButton';
import { BilingualText } from './BilingualBlock';

interface AgriReelsModuleProps {
  lang: LangMode;
  audio: AudioState;
  onAskAdvisor: (prompt: string) => void;
}

function CustomReelVisual({ theme }: { theme?: 'intercrop' | 'jeevamrutham' }) {
  if (theme === 'intercrop') {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B3B2A] via-[#135A3E] to-[#8C5B14]">
        <svg
          viewBox="0 0 360 640"
          className="w-full h-full opacity-90"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="sunGlow" cx="75%" cy="18%" r="50%">
              <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="360" height="640" fill="url(#sunGlow)" />
          <g stroke="#A7F3D0" strokeOpacity="0.24" strokeWidth="2" fill="none">
            <path d="M-20 440 Q180 350 380 420" />
            <path d="M-20 490 Q180 400 380 470" />
            <path d="M-20 540 Q180 450 380 520" />
          </g>
          {/* Cotton & Red Gram Row Illustration */}
          <g transform="translate(42, 130)">
            {[0, 1, 2, 3, 4, 5].map((col) => (
              <g key={col} transform={`translate(${col * 46}, ${col % 2 === 0 ? 12 : 0})`}>
                <line x1="16" y1="160" x2="16" y2="55" stroke="#6EE7B7" strokeWidth="3" strokeLinecap="round" />
                <circle cx="16" cy="52" r="14" fill="#ECFDF5" fillOpacity="0.92" />
                <circle cx="8" cy="60" r="9" fill="#D1FAE5" fillOpacity="0.9" />
                <circle cx="24" cy="60" r="9" fill="#D1FAE5" fillOpacity="0.9" />
                <ellipse cx="7" cy="108" rx="10" ry="6" fill="#34D399" transform="rotate(-25 7 108)" />
                <ellipse cx="25" cy="96" rx="10" ry="6" fill="#10B981" transform="rotate(25 25 96)" />
              </g>
            ))}
            {/* Golden Red Gram Intercrop Highlight Row */}
            <g transform="translate(115, 195)">
              <rect x="-78" y="-14" width="204" height="58" rx="18" fill="#FEF3C7" fillOpacity="0.16" stroke="#FCD34D" strokeOpacity="0.45" />
              <circle cx="-46" cy="15" r="10" fill="#FBBF24" />
              <circle cx="-18" cy="15" r="10" fill="#F59E0B" />
              <circle cx="10" cy="15" r="10" fill="#FBBF24" />
              <circle cx="38" cy="15" r="10" fill="#F59E0B" />
              <circle cx="66" cy="15" r="10" fill="#FBBF24" />
              <circle cx="94" cy="15" r="10" fill="#F59E0B" />
            </g>
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 bg-gradient-to-br from-[#133A26] via-[#1C5535] to-[#784A12]">
      <svg
        viewBox="0 0 360 640"
        className="w-full h-full opacity-90"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="bioSun" cx="30%" cy="22%" r="55%">
            <stop offset="0%" stopColor="#FCD34D" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#064E3B" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="360" height="640" fill="url(#bioSun)" />
        {/* Organic Drum & Microbe Swirl Graphic */}
        <g transform="translate(180, 210)">
          <circle cx="0" cy="0" r="96" fill="#064E3B" fillOpacity="0.45" stroke="#FCD34D" strokeOpacity="0.35" strokeWidth="2" />
          <circle cx="0" cy="0" r="68" fill="#065F46" fillOpacity="0.55" stroke="#6EE7B7" strokeOpacity="0.45" strokeWidth="2" strokeDasharray="8 6" />
          <path d="M0 -42 C24 -12 34 10 22 30 C12 46 -12 46 -22 30 C-34 10 -24 -12 0 -42 Z" fill="#F59E0B" fillOpacity="0.92" />
          <path d="M0 -18 C12 -2 16 10 10 20 C5 28 -5 28 -10 20 C-16 10 -12 -2 0 -18 Z" fill="#FEF3C7" fillOpacity="0.9" />
          <circle cx="-48" cy="-42" r="8" fill="#6EE7B7" fillOpacity="0.8" />
          <circle cx="56" cy="-28" r="6" fill="#FDE68A" fillOpacity="0.85" />
          <circle cx="48" cy="48" r="9" fill="#34D399" fillOpacity="0.75" />
          <circle cx="-54" cy="40" r="7" fill="#FBBF24" fillOpacity="0.8" />
        </g>
      </svg>
    </div>
  );
}

export function AgriReelsModule({ lang, audio, onAskAdvisor }: AgriReelsModuleProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const [brokenImgs, setBrokenImgs] = useState<Record<string, boolean>>({});

  const activeReel: AgriReel = AGRI_REELS[activeIndex];
  const activeAudioId = `reel-audio-${activeReel.id}`;
  const isPlayingActive = audio.playingId === activeAudioId;

  const goToIndex = (idx: number) => {
    const clamped = Math.max(0, Math.min(AGRI_REELS.length - 1, idx));
    if (clamped !== activeIndex) {
      audio.stop();
      setActiveIndex(clamped);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pb-6 items-start">
      {/* Vertical Short-Video Reel Stage */}
      <div className="lg:col-span-5 flex flex-col items-center">
        <div className="w-full max-w-[400px] relative rounded-[28px] overflow-hidden bg-emerald-950 text-white shadow-lg aspect-[9/15] max-h-[74vh] flex flex-col justify-between">
          {/* Background Image or Custom Botanical SVG */}
          {activeReel.imageUrl && !brokenImgs[activeReel.id] ? (
            <img
              src={activeReel.imageUrl}
              alt={activeReel.titleEn}
              referrerPolicy="no-referrer"
              onError={() => setBrokenImgs((prev) => ({ ...prev, [activeReel.id]: true }))}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <CustomReelVisual theme={activeReel.visualTheme} />
          )}

          {/* Contrast Scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/45" />

          {/* Top Reel Progress Bar + Counter */}
          <div className="relative z-10 p-4 space-y-2.5">
            <div className="grid grid-cols-5 gap-1.5">
              {AGRI_REELS.map((reel, idx) => (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => goToIndex(idx)}
                  aria-label={`Jump to reel ${idx + 1}`}
                  className="h-1.5 rounded-full bg-white/30 overflow-hidden cursor-pointer"
                >
                  <div
                    className="h-full bg-amber-400 transition-all duration-150"
                    style={{
                      width:
                        idx < activeIndex
                          ? '100%'
                          : idx === activeIndex
                            ? `${isPlayingActive ? Math.max(8, audio.progress) : 100}%`
                            : '0%',
                    }}
                  />
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between text-xs text-white/90 font-medium">
              <span>
                {lang === 'te' ? activeReel.categoryTe : lang === 'en' ? activeReel.categoryEn : `${activeReel.categoryTe} · ${activeReel.categoryEn}`}
              </span>
              <span className="font-mono tabular-nums text-amber-200">
                {activeIndex + 1} / {AGRI_REELS.length} · {activeReel.duration}
              </span>
            </div>
          </div>

          {/* Right Vertical Action Rail (Like, Save, Prev/Next) */}
          <div className="relative z-10 flex-1 flex items-end justify-between p-4 gap-3">
            <div className="flex-1 space-y-2.5 pr-1">
              <div className="text-xs font-semibold text-amber-300">
                {lang === 'te' ? activeReel.savingsTe : lang === 'en' ? activeReel.savingsEn : `${activeReel.savingsTe} · ${activeReel.savingsEn}`}
              </div>

              <h3 className="text-xl font-bold leading-snug text-white">
                <BilingualText
                  lang={lang}
                  te={activeReel.titleTe}
                  en={activeReel.titleEn}
                  enClassName="text-xs font-semibold text-emerald-200 mt-1"
                />
              </h3>

              <p className="text-xs sm:text-sm text-white/90 leading-relaxed line-clamp-3">
                {lang === 'te'
                  ? activeReel.summaryTe
                  : lang === 'en'
                    ? activeReel.summaryEn
                    : activeReel.summaryTe}
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-2">
                <AudioPlayButton
                  id={activeAudioId}
                  textTe={activeReel.narrationTe}
                  textEn={activeReel.narrationEn}
                  langMode={lang}
                  audio={audio}
                  variant="gold"
                  compact
                />
                <button
                  type="button"
                  onClick={() =>
                    onAskAdvisor(lang === 'en' ? activeReel.advisorPromptEn : activeReel.advisorPromptTe)
                  }
                  className="min-h-[44px] px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>{lang === 'te' ? 'AIని అడగండి' : 'Ask AI'}</span>
                </button>
              </div>
            </div>

            {/* Right Touch Controls */}
            <div className="flex flex-col items-center gap-3 shrink-0 pb-1">
              <button
                type="button"
                onClick={() => setLikedIds((p) => ({ ...p, [activeReel.id]: !p[activeReel.id] }))}
                aria-label="Like tutorial"
                className="flex flex-col items-center gap-0.5 min-w-[44px] min-h-[44px] justify-center cursor-pointer"
              >
                <div
                  className={`w-11 h-11 rounded-full flex items-center justify-center backdrop-blur-md border transition-colors ${
                    likedIds[activeReel.id]
                      ? 'bg-red-500 border-red-400 text-white'
                      : 'bg-black/35 border-white/25 text-white hover:bg-black/50'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${likedIds[activeReel.id] ? 'fill-current' : ''}`} />
                </div>
                <span className="text-[11px] font-mono tabular-nums text-white/90">
                  {activeReel.likes + (likedIds[activeReel.id] ? 1 : 0)}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSavedIds((p) => ({ ...p, [activeReel.id]: !p[activeReel.id] }))}
                aria-label="Bookmark tutorial"
                className="flex flex-col items-center gap-0.5 min-w-[44px] min-h-[44px] justify-center cursor-pointer"
              >
                <div
                  className={`w-11 h-11 rounded-full flex items-center justify-center backdrop-blur-md border transition-colors ${
                    savedIds[activeReel.id]
                      ? 'bg-amber-500 border-amber-400 text-white'
                      : 'bg-black/35 border-white/25 text-white hover:bg-black/50'
                  }`}
                >
                  <Bookmark className={`w-5 h-5 ${savedIds[activeReel.id] ? 'fill-current' : ''}`} />
                </div>
                <span className="text-[11px] text-white/90">
                  {savedIds[activeReel.id]
                    ? lang === 'te'
                      ? 'సేవ్'
                      : 'Saved'
                    : lang === 'te'
                      ? 'దాచు'
                      : 'Save'}
                </span>
              </button>

              <div className="flex flex-col gap-1.5 pt-1">
                <button
                  type="button"
                  disabled={activeIndex === 0}
                  onClick={() => goToIndex(activeIndex - 1)}
                  aria-label="Previous reel"
                  className="w-11 h-11 rounded-full bg-black/40 hover:bg-black/60 disabled:opacity-35 border border-white/25 text-white flex items-center justify-center cursor-pointer transition-colors"
                >
                  <ChevronUp className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  disabled={activeIndex === AGRI_REELS.length - 1}
                  onClick={() => goToIndex(activeIndex + 1)}
                  aria-label="Next reel"
                  className="w-11 h-11 rounded-full bg-black/40 hover:bg-black/60 disabled:opacity-35 border border-white/25 text-white flex items-center justify-center cursor-pointer transition-colors"
                >
                  <ChevronDown className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Localized Step-by-Step Guide & Up-Next Playlist */}
      <div className="lg:col-span-7 space-y-4">
        {/* Step-by-Step Tutorial Breakdown */}
        <div className="bg-white border border-[#E1E8DF] rounded-3xl p-5 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="text-xs font-medium text-[#465B51]">
                {lang === 'te' ? activeReel.categoryTe : activeReel.categoryEn} · {activeReel.duration}
              </div>
              <h3 className="text-lg font-bold text-[#0F241B] mt-0.5">
                <BilingualText
                  lang={lang}
                  te={activeReel.titleTe}
                  en={activeReel.titleEn}
                  enClassName="text-xs font-semibold text-emerald-800 mt-0.5"
                />
              </h3>
            </div>
            <span className="text-xs font-bold text-amber-800 font-mono">
              {lang === 'te' ? activeReel.savingsTe : activeReel.savingsEn}
            </span>
          </div>

          <div className="text-sm text-[#284035] leading-relaxed space-y-1.5">
            {(lang === 'te' || lang === 'both') && <p className="font-medium">{activeReel.summaryTe}</p>}
            {(lang === 'en' || lang === 'both') && (
              <p className={lang === 'both' ? 'text-xs text-[#465B51]' : ''}>{activeReel.summaryEn}</p>
            )}
          </div>

          <div className="pt-3 border-t border-[#EBF0E9] space-y-2.5">
            <div className="text-xs font-bold text-[#0F241B]">
              {lang === 'te'
                ? 'ఆచరణాత్మక 3 దశలు'
                : lang === 'en'
                  ? '3 Practical Steps'
                  : '3 దశలు · 3 Practical Steps'}
            </div>
            <ol className="space-y-2.5">
              {activeReel.stepsTe.map((stepTe, idx) => (
                <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[#243B31]">
                  <span className="w-6 h-6 rounded-lg bg-emerald-50 text-emerald-800 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <div className="space-y-0.5">
                    {(lang === 'te' || lang === 'both') && <p className="font-medium">{stepTe}</p>}
                    {(lang === 'en' || lang === 'both') && (
                      <p className={lang === 'both' ? 'text-xs text-[#556B60]' : ''}>
                        {activeReel.stepsEn[idx]}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* All Agri-Reels Quick Switcher List */}
        <div className="bg-white border border-[#E1E8DF] rounded-3xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-emerald-800">
            <Sparkles className="w-4 h-4 shrink-0" />
            <h4 className="text-sm font-bold text-[#0F241B]">
              {lang === 'te'
                ? 'అన్ని వ్యవసాయ పాఠాలు'
                : lang === 'en'
                  ? 'All Agri-Reels Lessons'
                  : 'అన్ని పాఠాలు · All Agri-Reels'}
            </h4>
          </div>

          <div className="divide-y divide-[#EBF0E9]">
            {AGRI_REELS.map((reel, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => goToIndex(idx)}
                  className={`w-full text-left py-3 px-3 rounded-xl flex items-center justify-between gap-3 transition-colors cursor-pointer min-h-[56px] ${
                    isCurrent ? 'bg-emerald-50/90' : 'hover:bg-[#F6F8F5]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`font-mono text-xs font-bold shrink-0 ${
                        isCurrent ? 'text-emerald-800' : 'text-[#73877C]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#0F241B] truncate">
                        {lang === 'en' ? reel.titleEn : reel.titleTe}
                      </div>
                      <div className="text-xs text-[#465B51] truncate">
                        {lang === 'te' ? reel.categoryTe : reel.categoryEn} · {reel.duration}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-amber-800 whitespace-nowrap shrink-0">
                    {isCurrent
                      ? lang === 'te'
                        ? 'చూస్తున్నారు'
                        : 'Playing'
                      : lang === 'te'
                        ? 'చూడండి'
                        : 'Open'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
