import { ChevronRight, MapPin, Sun } from 'lucide-react';
import { useState, type ComponentType, type SVGProps } from 'react';
import { APP_IMAGES } from '../data/seedData';
import { DISTRICTS, formatINR } from '../lib/i18n';
import type { LangMode, LedgerRecord, TabId } from '../types';
import { BilingualText } from './BilingualBlock';
import {
  AgriReelsIcon,
  LeafDoctorIcon,
  ProfitLedgerIcon,
  SoilCropIcon,
  VoiceSpeakIcon,
} from './FarmIcons';

interface HomeHubProps {
  lang: LangMode;
  district: string;
  onDistrictChange: (district: string) => void;
  onNavigate: (tab: TabId) => void;
  onOpenVoiceMic: () => void;
  ledgerRecords: LedgerRecord[];
}

export function HomeHub({
  lang,
  district,
  onDistrictChange,
  onNavigate,
  onOpenVoiceMic,
  ledgerRecords,
}: HomeHubProps) {
  const [heroError, setHeroError] = useState(false);

  const totalProfit = ledgerRecords.reduce((acc, r) => acc + (r.revenue - r.cost), 0);
  const latestRecord = ledgerRecords[ledgerRecords.length - 1];

  const actionCards: Array<{
    id: TabId;
    titleTe: string;
    titleEn: string;
    subTe: string;
    subEn: string;
    Icon: ComponentType<SVGProps<SVGSVGElement>>;
  }> = [
    {
      id: 'leaf',
      titleTe: 'ఆకు వ్యాధి డాక్టర్',
      titleEn: 'Leaf Disease Doctor',
      subTe: 'ఆకు ఫోటో తీసి మందు తెలుసుకోండి',
      subEn: 'Scan leaf photo for remedies',
      Icon: LeafDoctorIcon,
    },
    {
      id: 'soil',
      titleTe: 'మట్టి పరీక్ష & పంటలు',
      titleEn: 'Soil & Crop Test',
      subTe: 'లాభదాయక టాప్ 4 పంటల సూచన',
      subEn: 'Top 4 crops & fertilizer plan',
      Icon: SoilCropIcon,
    },
    {
      id: 'ledger',
      titleTe: 'పంట & లాభాల ఖాతా',
      titleEn: 'Crop Profit Ledger',
      subTe: 'ఖర్చు, ఆదాయం & పంట మార్పిడి',
      subEn: 'Track ₹ profit & next rotation',
      Icon: ProfitLedgerIcon,
    },
    {
      id: 'reels',
      titleTe: 'వ్యవసాయ వీడియోలు',
      titleEn: 'Agri-Reels Feed',
      subTe: 'డ్రిప్, వేప నూనె చిన్న వీడియోలు',
      subEn: 'Short audio farming guides',
      Icon: AgriReelsIcon,
    },
  ];

  return (
    <div className="space-y-6 pb-8">
      {/* Desktop 2-column balanced split / Mobile stacked */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:items-stretch">
        {/* Hero Golden-Hour Farm Card */}
        <section className="lg:col-span-7 relative rounded-3xl overflow-hidden bg-emerald-950 text-white min-h-[220px] sm:min-h-[250px] flex flex-col justify-between shadow-sm">
          {!heroError ? (
            <img
              src={APP_IMAGES.heroFarm}
              alt="Golden sunrise over lush emerald green fields in Telangana"
              referrerPolicy="no-referrer"
              onError={() => setHeroError(true)}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 via-emerald-800 to-amber-800" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#071A12]/90 via-[#071A12]/45 to-[#071A12]/25" />

          <div className="relative z-10 p-5 sm:p-6 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-medium text-amber-200">
              <Sun className="w-4 h-4 text-amber-300 shrink-0" />
              <span>
                {lang === 'te'
                  ? 'నమస్కారం రైతు సోదరా'
                  : lang === 'en'
                    ? 'Namaskaram, Farmer'
                    : 'నమస్కారం రైతు సోదరా · Namaskaram'}
              </span>
            </div>

            <label className="relative flex items-center gap-1.5 bg-black/35 hover:bg-black/45 backdrop-blur-md border border-white/20 rounded-xl px-3 py-1.5 min-h-[40px] cursor-pointer transition-colors">
              <MapPin className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <select
                aria-label="Select District"
                value={district}
                onChange={(e) => onDistrictChange(e.target.value)}
                className="bg-transparent text-xs font-semibold text-white focus:outline-none cursor-pointer pr-1 max-w-[140px] sm:max-w-[180px] truncate"
              >
                {DISTRICTS.map((d) => (
                  <option key={d.id} value={d.id} className="text-slate-900">
                    {lang === 'te' ? d.te : d.en}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="relative z-10 p-5 sm:p-6 pt-8">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              <BilingualText
                lang={lang}
                te="మీ పొలానికి స్మార్ట్ తోడు"
                en="Your Smart Farm Companion"
                enClassName="text-sm sm:text-base font-medium text-emerald-100/90 mt-1"
              />
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-emerald-100/85 max-w-lg">
              {lang === 'te'
                ? 'మాట్లాడి సలహా పొందండి, ఆకు ఫోటోతో వ్యాధిని గుర్తించండి, మట్టికి తగిన లాభదాయక పంటలను ఎంచుకోండి.'
                : lang === 'en'
                  ? 'Speak in Telugu or English for instant low-cost crop advice, leaf disease scans, and profitable soil planning.'
                  : 'మాట్లాడి సలహా పొందండి · Speak in Telugu or English for instant crop, leaf & soil guidance.'}
            </p>
          </div>
        </section>

        {/* Prominent Central Golden Microphone Focal Anchor */}
        <section className="lg:col-span-5 bg-white border border-[#E1E8DF] rounded-3xl p-5 sm:p-6 flex flex-col items-center justify-center text-center shadow-xs">
          <p className="text-xs font-semibold text-emerald-800 tracking-wide">
            {lang === 'te'
              ? 'తెలుగు వాయిస్ AI సలహాదారు'
              : lang === 'en'
                ? 'Telugu & English Voice AI Advisor'
                : 'తెలుగు వాయిస్ AI సలహాదారు · Voice AI'}
          </p>

          <div className="my-4 relative flex items-center justify-center">
            <div className="absolute -inset-3 rounded-full bg-amber-400/18" aria-hidden="true" />
            <button
              type="button"
              onClick={onOpenVoiceMic}
              aria-label="Speak your farming question"
              className="relative w-26 h-26 sm:w-28 sm:h-28 rounded-full bg-gradient-to-b from-amber-400 to-amber-600 text-white shadow-lg shadow-amber-600/30 hover:from-amber-400 hover:to-amber-700 active:scale-95 transition-all duration-150 flex flex-col items-center justify-center gap-0.5 border-4 border-amber-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 cursor-pointer"
            >
              <VoiceSpeakIcon className="w-12 h-12 sm:w-13 sm:h-13" />
              <span className="text-[11px] font-extrabold tracking-tight leading-none">
                {lang === 'en' ? 'SPEAK' : 'మాట్లాడండి'}
              </span>
            </button>
          </div>

          <h2 className="text-base sm:text-lg font-bold text-[#0F241B]">
            <BilingualText
              lang={lang}
              te="మైక్ నొక్కి మీ సందేహం అడగండి"
              en="Tap Mic & Ask About Any Crop"
              enClassName="text-xs font-medium text-[#465B51] mt-0.5"
            />
          </h2>
          <p className="mt-1.5 text-xs text-[#465B51] max-w-xs">
            {lang === 'te'
              ? 'పంటలు, వాతావరణం, ఎరువులపై తక్కువ ఖర్చు సలహా వినండి'
              : lang === 'en'
                ? 'Simple, empathetic advice on crops, weather & fertilizers with audio playback'
                : 'పంటలు, వాతావరణం & ఎరువులు · With one-tap audio playback'}
          </p>
        </section>
      </div>

      {/* Large Pictorial Icon-Driven 2×2 Action Cards */}
      <section aria-labelledby="modules-heading">
        <div className="flex items-baseline justify-between mb-3 px-1">
          <h2 id="modules-heading" className="text-base sm:text-lg font-bold text-[#0F241B]">
            <BilingualText
              lang={lang}
              te="రైతు సేవలు"
              en="Farm Services"
              inline
              enClassName="text-sm text-[#465B51]"
            />
          </h2>
          <span className="text-xs text-[#465B51]">
            {lang === 'te' ? '4 ముఖ్య విభాగాలు' : lang === 'en' ? '4 core tools' : '4 tools'}
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {actionCards.map((card) => {
            const CardIcon = card.Icon;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onNavigate(card.id)}
                className="group text-left bg-white border border-[#E1E8DF] hover:border-emerald-400 rounded-2xl p-4 sm:p-5 flex flex-col justify-between min-h-[172px] sm:min-h-[186px] transition-all duration-150 hover:shadow-md active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 cursor-pointer"
              >
                <div className="flex items-start justify-between w-full">
                  <CardIcon className="w-16 h-16 sm:w-18 sm:h-18 shrink-0 transition-transform duration-150 group-hover:scale-105 drop-shadow-xs" />
                  <ChevronRight className="w-5 h-5 text-[#8A9D93] group-hover:text-emerald-700 group-hover:translate-x-0.5 transition-all mt-1" />
                </div>

                <div className="mt-3.5">
                  <div className="text-[15px] sm:text-base font-bold text-[#0F241B] leading-snug">
                    <BilingualText
                      lang={lang}
                      te={card.titleTe}
                      en={card.titleEn}
                      enClassName="text-xs font-semibold text-emerald-800 mt-0.5"
                    />
                  </div>
                  <p className="mt-1.5 text-xs text-[#465B51] line-clamp-2">
                    {lang === 'te' ? card.subTe : lang === 'en' ? card.subEn : card.subTe}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Compact Profit Ledger Summary Strip */}
      <section className="bg-white border border-[#E1E8DF] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <ProfitLedgerIcon className="w-14 h-14 shrink-0" />
          <div>
            <div className="text-xs font-medium text-[#465B51]">
              {lang === 'te'
                ? `మొత్తం నికర లాభం (${ledgerRecords.length} సీజన్లు)`
                : lang === 'en'
                  ? `Total Net Profit (${ledgerRecords.length} Seasons)`
                  : `మొత్తం నికర లాభం · Net Profit (${ledgerRecords.length} Seasons)`}
            </div>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mt-0.5">
              <span className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-emerald-800">
                {formatINR(totalProfit)}
              </span>
              {latestRecord && (
                <span className="text-xs text-[#465B51]">
                  {latestRecord.season} · {lang === 'en' ? latestRecord.cropEn : latestRecord.cropTe}
                </span>
              )}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('ledger')}
          className="min-h-[44px] px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {lang === 'te'
            ? 'పంట మార్పిడి సలహా చూడండి'
            : lang === 'en'
              ? 'View Rotation Plan'
              : 'పంట మార్పిడి · Rotation Plan'}
        </button>
      </section>
    </div>
  );
}
