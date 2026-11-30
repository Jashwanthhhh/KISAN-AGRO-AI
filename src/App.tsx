import { useEffect, useState, type ComponentType, type SVGProps } from 'react';
import { AgriReelsModule } from './components/AgriReelsModule';
import {
  AgriReelsIcon,
  HomeFarmIcon,
  KisanLogoIcon,
  LeafDoctorIcon,
  ProfitLedgerIcon,
  SoilCropIcon,
  VoiceSpeakIcon,
} from './components/FarmIcons';
import { HomeHub } from './components/HomeHub';
import { LeafDoctorModule } from './components/LeafDoctorModule';
import { ProfitLedgerModule } from './components/ProfitLedgerModule';
import { SoilAnalyzerModule } from './components/SoilAnalyzerModule';
import { VoiceAdvisorModule } from './components/VoiceAdvisorModule';
import { INITIAL_LEDGER_RECORDS } from './data/seedData';
import { useAudioPlayer } from './lib/audio';
import type { LangMode, LedgerRecord, TabId } from './types';

const LEDGER_STORAGE_KEY = 'kisan_agro_ai_ledger_v1';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [lang, setLang] = useState<LangMode>('both');
  const [district, setDistrict] = useState<string>('Warangal, Telangana');
  const [advisorPrompt, setAdvisorPrompt] = useState<string | null>(null);
  const [autoStartVoice, setAutoStartVoice] = useState(false);

  const [ledgerRecords, setLedgerRecords] = useState<LedgerRecord[]>(() => {
    try {
      const saved = localStorage.getItem(LEDGER_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_LEDGER_RECORDS;
  });

  const audio = useAudioPlayer();

  useEffect(() => {
    try {
      localStorage.setItem(LEDGER_STORAGE_KEY, JSON.stringify(ledgerRecords));
    } catch {
      // ignore storage errors
    }
  }, [ledgerRecords]);

  const navigate = (tab: TabId) => {
    if (tab !== activeTab) {
      audio.stop();
      setActiveTab(tab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenVoiceMic = () => {
    audio.stop();
    setAutoStartVoice(true);
    setActiveTab('advisor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAskFromReel = (prompt: string) => {
    audio.stop();
    setAdvisorPrompt(prompt);
    setActiveTab('advisor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems: Array<{
    id: TabId;
    te: string;
    en: string;
    Icon: ComponentType<SVGProps<SVGSVGElement>>;
    isMic?: boolean;
  }> = [
    { id: 'home', te: 'హోమ్', en: 'Home', Icon: HomeFarmIcon },
    { id: 'leaf', te: 'ఆకు', en: 'Leaf', Icon: LeafDoctorIcon },
    { id: 'advisor', te: 'మైక్ AI', en: 'Voice', Icon: VoiceSpeakIcon, isMic: true },
    { id: 'soil', te: 'మట్టి', en: 'Soil', Icon: SoilCropIcon },
    { id: 'ledger', te: 'ఖాతా', en: 'Ledger', Icon: ProfitLedgerIcon },
    { id: 'reels', te: 'వీడియో', en: 'Reels', Icon: AgriReelsIcon },
  ];

  const langOptions: Array<{ id: LangMode; shortLabel: string; fullTitle: string }> = [
    { id: 'te', shortLabel: 'తెలుగు', fullTitle: 'Telugu Only (తెలుగు మాత్రమే)' },
    { id: 'en', shortLabel: 'English', fullTitle: 'English Only' },
    { id: 'both', shortLabel: 'తె + EN', fullTitle: 'Bilingual (తెలుగు + English)' },
  ];

  return (
    <div className="min-h-screen bg-[#F6F8F5] text-[#0F241B] flex flex-col">
      {/* Compact Sticky Top Bar (56px height) */}
      <header className="sticky top-0 z-30 h-14 bg-white/92 backdrop-blur-md border-b border-[#E1E8DF]">
        <div className="max-w-6xl mx-auto h-full px-3.5 sm:px-6 flex items-center justify-between gap-3">
          {/* Zone 1: Single-line Brand Title */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="flex items-center gap-2 text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded-lg py-1"
          >
            <KisanLogoIcon className="w-8 h-8 shrink-0" />
            <span className="font-extrabold text-sm sm:text-base tracking-tight text-emerald-950">
              {lang === 'te' ? 'కిసాన్-ఆగ్రో-AI' : 'KISAN-AGRO-AI'}
            </span>
          </button>

          {/* Zone 2: Desktop Concise Single-Line Nav Links */}
          <nav className="hidden lg:flex items-center gap-5 text-sm font-semibold text-[#465B51]" aria-label="Primary">
            {navItems
              .filter((item) => !item.isMic)
              .map((item) => {
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigate(item.id)}
                    className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors cursor-pointer ${
                      active
                        ? 'text-emerald-800 border-emerald-700'
                        : 'border-transparent hover:text-[#0F241B]'
                    }`}
                  >
                    {lang === 'te' ? item.te : item.en}
                  </button>
                );
              })}
          </nav>

          {/* Zone 3: Seamless 3-Mode Language Switcher */}
          <div
            role="group"
            aria-label="Language mode switcher"
            className="flex items-center gap-0.5 p-1 rounded-xl bg-[#EDF2EC] border border-[#DCE5D9] shrink-0"
          >
            {langOptions.map((opt) => {
              const active = lang === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  title={opt.fullTitle}
                  aria-pressed={active}
                  onClick={() => setLang(opt.id)}
                  className={`min-h-[34px] px-2.5 sm:px-3 py-1 rounded-lg text-[11px] sm:text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-emerald-700 text-white shadow-xs'
                      : 'text-[#354B41] hover:text-[#0F241B]'
                  }`}
                >
                  {opt.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content Area (generous bottom padding for floating dock) */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-3.5 sm:px-6 pt-4 sm:pt-6 pb-24">
        {activeTab === 'home' && (
          <HomeHub
            lang={lang}
            district={district}
            onDistrictChange={setDistrict}
            onNavigate={navigate}
            onOpenVoiceMic={handleOpenVoiceMic}
            ledgerRecords={ledgerRecords}
          />
        )}

        {activeTab === 'advisor' && (
          <VoiceAdvisorModule
            lang={lang}
            district={district}
            audio={audio}
            initialPrompt={advisorPrompt}
            onClearInitialPrompt={() => setAdvisorPrompt(null)}
            autoStartVoice={autoStartVoice}
            onConsumedAutoStart={() => setAutoStartVoice(false)}
          />
        )}

        {activeTab === 'leaf' && (
          <LeafDoctorModule lang={lang} district={district} audio={audio} />
        )}

        {activeTab === 'soil' && (
          <SoilAnalyzerModule
            lang={lang}
            district={district}
            onDistrictChange={setDistrict}
            audio={audio}
          />
        )}

        {activeTab === 'ledger' && (
          <ProfitLedgerModule
            lang={lang}
            district={district}
            audio={audio}
            records={ledgerRecords}
            onAddRecord={(rec) => setLedgerRecords((prev) => [...prev, rec])}
            onDeleteRecord={(id) =>
              setLedgerRecords((prev) => prev.filter((item) => item.id !== id))
            }
          />
        )}

        {activeTab === 'reels' && (
          <AgriReelsModule
            lang={lang}
            audio={audio}
            onAskAdvisor={handleAskFromReel}
          />
        )}
      </main>

      {/* Floating Bottom Navigation Dock with Pictorial Icons */}
      <nav
        aria-label="Bottom Navigation Dock"
        className="fixed bottom-3 left-3 right-3 z-40 max-w-lg mx-auto"
      >
        <div className="bg-white/95 backdrop-blur-md border border-[#D4DFD1] rounded-2xl shadow-lg shadow-emerald-950/10 px-1.5 py-1.5 grid grid-cols-6 items-center gap-0.5">
          {navItems.map((item) => {
            const NavIcon = item.Icon;
            const active = activeTab === item.id;

            if (item.isMic) {
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate('advisor')}
                  aria-label="Voice AI Advisor"
                  className={`min-h-[54px] rounded-xl flex flex-col items-center justify-center gap-0.5 transition-all active:scale-95 cursor-pointer ${
                    active
                      ? 'bg-amber-600 text-white shadow-md shadow-amber-600/30'
                      : 'bg-gradient-to-b from-amber-400 to-amber-500 text-white shadow-sm shadow-amber-500/25 hover:to-amber-600'
                  }`}
                >
                  <NavIcon className="w-7 h-7" />
                  <span className="text-[10px] font-bold leading-none whitespace-nowrap">
                    {lang === 'en' ? item.en : item.te}
                  </span>
                </button>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`min-h-[54px] rounded-xl flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                  active
                    ? 'bg-emerald-50 text-emerald-900 ring-1 ring-emerald-200'
                    : 'text-[#465B51] hover:text-[#0F241B] hover:bg-[#F6F8F5]'
                }`}
              >
                <NavIcon className="w-7 h-7 shrink-0" />
                <span className="text-[10px] font-bold leading-none whitespace-nowrap">
                  {lang === 'en' ? item.en : item.te}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
