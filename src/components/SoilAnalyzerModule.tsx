import {
  AlertCircle,
  Loader2,
  MapPin,
  Sparkles,
  Sprout,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { APP_IMAGES } from '../data/seedData';
import { fileToBase64, imageUrlToBase64, type AudioState } from '../lib/audio';
import { DISTRICTS } from '../lib/i18n';
import type { LangMode, SoilReport } from '../types';
import { AudioPlayButton } from './AudioPlayButton';
import { BilingualText } from './BilingualBlock';
import {
  CameraPhotoIcon,
  DripWaterIcon,
  GalleryPhotoIcon,
  SoilCropIcon,
} from './FarmIcons';

interface SoilAnalyzerModuleProps {
  lang: LangMode;
  district: string;
  onDistrictChange: (district: string) => void;
  audio: AudioState;
}

const SEASONS = [
  { id: 'Kharif', te: 'ఖరీఫ్ (వానాకాలం)', en: 'Kharif (Monsoon)' },
  { id: 'Rabi', te: 'రబీ (యాసంగి)', en: 'Rabi (Winter)' },
  { id: 'Summer', te: 'వేసవి', en: 'Summer' },
];

const WATER_SOURCES = [
  { id: 'Borewell', te: 'బోరు నీరు', en: 'Borewell' },
  { id: 'Rainfed', te: 'వర్షాధారం', en: 'Rainfed' },
  { id: 'Canal', te: 'కాలువ నీరు', en: 'Canal' },
  { id: 'Drip', te: 'డ్రిప్ సాగు', en: 'Drip System' },
];

export function SoilAnalyzerModule({
  lang,
  district,
  onDistrictChange,
  audio,
}: SoilAnalyzerModuleProps) {
  const [season, setSeason] = useState('Kharif');
  const [waterSource, setWaterSource] = useState('Borewell');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState('image/jpeg');
  const [report, setReport] = useState<SoilReport | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const cameraRef = useRef<HTMLInputElement | null>(null);
  const uploadRef = useRef<HTMLInputElement | null>(null);

  const analyzeSoil = async (b64: string, mime: string) => {
    setError(null);
    setIsAnalyzing(true);
    audio.stop();
    try {
      const res = await fetch('/api/soil-test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: b64,
          mimeType: mime,
          district,
          season,
          waterSource,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not analyze soil photo.');
      }
      setReport(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Soil analysis failed.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFile = async (file?: File) => {
    if (!file) return;
    setError(null);
    try {
      const res = await fileToBase64(file);
      setPreviewUrl(res.previewUrl);
      setImageBase64(res.base64);
      setMimeType(res.mimeType);
      setReport(null);
      await analyzeSoil(res.base64, res.mimeType);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load soil image.');
    }
  };

  const handleSampleSoil = async () => {
    setError(null);
    try {
      const res = await imageUrlToBase64(APP_IMAGES.sampleSoil);
      setPreviewUrl(res.previewUrl);
      setImageBase64(res.base64);
      setMimeType(res.mimeType);
      setReport(null);
      await analyzeSoil(res.base64, res.mimeType);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load sample soil photo.');
    }
  };

  const audioTe = report
    ? `మీ మట్టి రకం: ${report.soilTypeTe}. అంచనా పీహెచ్ ${report.phEstimate}. ${report.summaryTe}. టాప్ నాలుగు లాభదాయక పంటలు: ${report.topCrops
        .map((c) => `${c.cropTe}, అంచనా లాభం ${c.expectedProfitPerAcreInr}`)
        .join('. ')}. నీటి పారుదల: ${report.irrigationTe}`
    : '';

  const audioEn = report
    ? `Soil type identified: ${report.soilTypeEn}, estimated pH ${report.phEstimate}. ${report.summaryEn}. Top four profitable crops: ${report.topCrops
        .map((c) => `${c.cropEn}, expected net profit ${c.expectedProfitPerAcreInr}`)
        .join('. ')}. Irrigation advice: ${report.irrigationEn}`
    : '';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pb-6">
      {/* Soil Photo & Region Input Column */}
      <div className="lg:col-span-5 space-y-4">
        <div className="bg-white border border-[#E1E8DF] rounded-3xl p-5 space-y-4">
          <div>
            <h2 className="text-lg font-bold text-[#0F241B]">
              <BilingualText
                lang={lang}
                te="మట్టి పరీక్ష & పంటల సూచన"
                en="Soil Test & Crop Suitability"
                enClassName="text-xs font-medium text-[#465B51] mt-0.5"
              />
            </h2>
            <p className="text-xs text-[#465B51] mt-1">
              {lang === 'te'
                ? 'పైపొర మట్టి ఫోటో & మీ జిల్లాను ఎంచుకొని టాప్ 4 లాభదాయక పంటలను తెలుసుకోండి.'
                : 'Upload topsoil photo with your district for soil type, top 4 crops, fertilizer & irrigation advice.'}
            </p>
          </div>

          {/* District / Region selector */}
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-[#465B51] mb-1.5">
                {lang === 'te' ? 'జిల్లా / ప్రాంతం' : lang === 'en' ? 'District / Region' : 'జిల్లా · District'}
              </label>
              <div className="relative flex items-center">
                <MapPin className="w-4 h-4 text-emerald-700 absolute left-3.5 pointer-events-none" />
                <select
                  value={district}
                  onChange={(e) => onDistrictChange(e.target.value)}
                  className="w-full min-h-[46px] pl-10 pr-4 rounded-xl bg-[#F6F8F5] border border-[#D4DFD1] text-sm font-medium text-[#0F241B] focus:outline-none focus:border-emerald-600"
                >
                  {DISTRICTS.map((d) => (
                    <option key={d.id} value={d.id}>
                      {lang === 'te' ? d.te : lang === 'en' ? d.en : `${d.te} — ${d.en}`}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs font-semibold text-[#465B51] mb-1.5">
                  {lang === 'te' ? 'సీజన్' : 'Season'}
                </label>
                <select
                  value={season}
                  onChange={(e) => setSeason(e.target.value)}
                  className="w-full min-h-[44px] px-3 rounded-xl bg-[#F6F8F5] border border-[#D4DFD1] text-xs font-semibold text-[#0F241B] focus:outline-none focus:border-emerald-600"
                >
                  {SEASONS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {lang === 'te' ? s.te : s.en}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#465B51] mb-1.5">
                  {lang === 'te' ? 'నీటి వనరు' : 'Water Source'}
                </label>
                <select
                  value={waterSource}
                  onChange={(e) => setWaterSource(e.target.value)}
                  className="w-full min-h-[44px] px-3 rounded-xl bg-[#F6F8F5] border border-[#D4DFD1] text-xs font-semibold text-[#0F241B] focus:outline-none focus:border-emerald-600"
                >
                  {WATER_SOURCES.map((w) => (
                    <option key={w.id} value={w.id}>
                      {lang === 'te' ? w.te : w.en}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Soil Photo Preview */}
          <div className="relative rounded-2xl overflow-hidden border border-[#DCE5D9] bg-[#F4F2EC] aspect-[4/3] flex items-center justify-center">
            {previewUrl ? (
              <img
                src={previewUrl}
                alt="Topsoil sample for agricultural analysis"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="p-6 text-center space-y-2">
                <SoilCropIcon className="w-16 h-16 mx-auto" />
                <p className="text-sm font-semibold text-[#0F241B]">
                  {lang === 'te' ? 'పైపొర మట్టి ఫోటో' : 'Topsoil Photo Preview'}
                </p>
                <p className="text-xs text-[#465B51]">
                  {lang === 'te'
                    ? '2 అంగుళాల లోతు తడిలేని మట్టిని పగటి వెలుతురులో తీయండి'
                    : 'Photograph loose topsoil in natural daylight'}
                </p>
              </div>
            )}

            {isAnalyzing && (
              <div className="absolute inset-0 bg-[#071A12]/70 backdrop-blur-xs flex flex-col items-center justify-center text-white p-4 text-center gap-2.5">
                <Loader2 className="w-8 h-8 animate-spin text-amber-300" />
                <div className="text-sm font-bold">
                  {lang === 'te'
                    ? 'మట్టి రకం & టాప్ 4 పంటలను విశ్లేషిస్తున్నాం...'
                    : 'Analyzing soil texture & top 4 profitable crops...'}
                </div>
              </div>
            )}
          </div>

          <input
            ref={cameraRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(e) => void handleFile(e.target.files?.[0])}
          />
          <input
            ref={uploadRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => void handleFile(e.target.files?.[0])}
          />

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              disabled={isAnalyzing}
              onClick={() => cameraRef.current?.click()}
              className="min-h-[54px] px-4 py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
            >
              <CameraPhotoIcon className="w-7 h-7 shrink-0" />
              <span>{lang === 'te' ? 'మట్టి ఫోటో' : 'Capture Soil'}</span>
            </button>

            <button
              type="button"
              disabled={isAnalyzing}
              onClick={() => uploadRef.current?.click()}
              className="min-h-[54px] px-4 py-3 rounded-2xl bg-white hover:bg-[#F6F8F5] text-[#0F241B] border border-[#CBD8C7] font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
            >
              <GalleryPhotoIcon className="w-7 h-7 shrink-0" />
              <span>{lang === 'te' ? 'అప్‌లోడ్' : 'Upload'}</span>
            </button>
          </div>

          <button
            type="button"
            disabled={isAnalyzing}
            onClick={handleSampleSoil}
            className="w-full min-h-[46px] px-4 py-2.5 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-950 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
          >
            <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              {lang === 'te'
                ? 'నమూనా ఎర్ర ఇసుక మట్టితో పరీక్షించండి'
                : lang === 'en'
                  ? 'Try Sample Red Sandy Loam Soil'
                  : 'నమూనా ఎర్ర మట్టి · Try Sample Red Soil'}
            </span>
          </button>

          {imageBase64 && !isAnalyzing && (
            <button
              type="button"
              onClick={() => void analyzeSoil(imageBase64, mimeType)}
              className="w-full min-h-[44px] px-4 py-2 rounded-xl border border-emerald-200 text-emerald-800 hover:bg-emerald-50 text-xs font-semibold transition-colors cursor-pointer"
            >
              {lang === 'te' ? 'జిల్లా మార్పుతో మళ్లీ పరీక్షించండి' : 'Re-analyze with Current District'}
            </button>
          )}

          {error && (
            <div className="rounded-xl bg-red-50 border border-red-200 p-3 flex items-start gap-2 text-xs text-red-800">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}
        </div>
      </div>

      {/* Soil Analysis Output Column */}
      <div className="lg:col-span-7 space-y-4">
        {!report ? (
          <div className="bg-white border border-[#E1E8DF] rounded-3xl p-6 sm:p-8 flex flex-col justify-center min-h-[360px] space-y-4">
            <h3 className="text-base sm:text-lg font-bold text-[#0F241B]">
              <BilingualText
                lang={lang}
                te="మట్టి విశ్లేషణలో మీకు లభించే వివరాలు"
                en="Soil & Crop Suitability Output"
                enClassName="text-xs font-medium text-[#465B51] mt-0.5"
              />
            </h3>
            <p className="text-sm text-[#465B51] leading-relaxed">
              {lang === 'te'
                ? 'మీ పొలం మట్టి ఫోటోను అప్‌లోడ్ చేస్తే, అది ఎర్ర ఇసుక నేల లేదా నల్ల రేగడి నేల అని గుర్తించి, మీ జిల్లాలో అత్యధిక లాభం ఇచ్చే టాప్ 4 పంటలు, ఎరువుల షెడ్యూల్ మరియు నీటి పారుదల విధానాన్ని సూచిస్తుంది.'
                : 'Upload or test a sample topsoil photo to identify soil type (Red Sandy Loam, Black Cotton Soil, Alluvial Loam), estimated pH, the top 4 highest-profit crops per acre, fertilizer schedule, and ideal irrigation method.'}
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="rounded-2xl bg-[#F6F8F5] border border-[#E1E8DF] p-3.5">
                <div className="text-xs font-semibold text-emerald-800">
                  {lang === 'te' ? 'టాప్ 4 పంటలు' : 'Top 4 Profitable Crops'}
                </div>
                <p className="text-xs text-[#465B51] mt-1">
                  {lang === 'te' ? 'ఎకరాకు అంచనా నికర ఆదాయం ₹' : 'Expected net profit per acre in ₹'}
                </p>
              </div>
              <div className="rounded-2xl bg-[#F6F8F5] border border-[#E1E8DF] p-3.5">
                <div className="text-xs font-semibold text-amber-800">
                  {lang === 'te' ? 'ఎరువులు & నీటి పారుదల' : 'Fertilizer & Irrigation'}
                </div>
                <p className="text-xs text-[#465B51] mt-1">
                  {lang === 'te' ? 'దశల వారీ ఎరువులు & డ్రిప్ సూచన' : 'Stage-wise NPK + organic & drip plan'}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Soil Identity & Properties */}
            <div className="bg-white border border-[#E1E8DF] rounded-3xl p-5 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="text-xs font-medium text-[#465B51]">
                    {district} · {season}
                  </div>
                  <h3 className="text-xl font-bold text-[#0F241B] mt-1">
                    <BilingualText
                      lang={lang}
                      te={report.soilTypeTe}
                      en={report.soilTypeEn}
                      enClassName="text-sm font-semibold text-emerald-800 mt-0.5"
                    />
                  </h3>
                </div>
                <AudioPlayButton
                  id={`soil-report-${report.soilTypeEn}`}
                  textTe={audioTe}
                  textEn={audioEn}
                  langMode={lang}
                  audio={audio}
                  variant="gold"
                  compact
                />
              </div>

              <div className="grid grid-cols-3 gap-3 pt-1">
                <div className="rounded-2xl bg-[#F6F8F5] border border-[#E1E8DF] p-3">
                  <div className="text-[11px] text-[#465B51]">
                    {lang === 'te' ? 'అంచనా pH' : 'Est. pH'}
                  </div>
                  <div className="text-base font-bold font-mono tabular-nums text-[#0F241B] mt-0.5">
                    {report.phEstimate}
                  </div>
                </div>
                <div className="rounded-2xl bg-[#F6F8F5] border border-[#E1E8DF] p-3">
                  <div className="text-[11px] text-[#465B51]">
                    {lang === 'te' ? 'నీటి నిల్వ' : 'Drainage'}
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#0F241B] mt-0.5 leading-tight">
                    {lang === 'te' ? report.drainageTe : report.drainageEn}
                  </div>
                </div>
                <div className="rounded-2xl bg-[#F6F8F5] border border-[#E1E8DF] p-3">
                  <div className="text-[11px] text-[#465B51]">
                    {lang === 'te' ? 'సేంద్రీయ సారం' : 'Organic Matter'}
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#0F241B] mt-0.5 leading-tight">
                    {lang === 'te' ? report.organicMatterTe : report.organicMatterEn}
                  </div>
                </div>
              </div>

              <div className="text-sm text-[#243B31] leading-relaxed space-y-1">
                {(lang === 'te' || lang === 'both') && <p className="font-medium">{report.summaryTe}</p>}
                {(lang === 'en' || lang === 'both') && (
                  <p className={lang === 'both' ? 'text-xs text-[#465B51]' : ''}>{report.summaryEn}</p>
                )}
              </div>
            </div>

            {/* Top 4 Most Profitable Crops */}
            <div className="bg-white border border-[#E1E8DF] rounded-3xl p-5 space-y-3.5">
              <div className="flex items-center gap-2 text-emerald-800">
                <Sprout className="w-5 h-5 shrink-0" />
                <h4 className="text-base font-bold">
                  <BilingualText
                    lang={lang}
                    te="టాప్ 4 అత్యధిక లాభదాయక పంటలు"
                    en="Top 4 Most Profitable Crops"
                    inline
                    enClassName="text-xs font-semibold text-emerald-700"
                  />
                </h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {report.topCrops.slice(0, 4).map((crop, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-[#FAFBF9] border border-[#DCE5D9] p-4 flex flex-col justify-between space-y-2.5"
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-emerald-700">0{idx + 1}.</span>
                        <span className="font-mono tabular-nums text-xs text-[#465B51]">
                          {crop.durationDays}
                        </span>
                      </div>
                      <div className="mt-1 font-bold text-base text-[#0F241B]">
                        <BilingualText
                          lang={lang}
                          te={crop.cropTe}
                          en={crop.cropEn}
                          enClassName="text-xs font-semibold text-emerald-800 mt-0.5"
                        />
                      </div>
                      <div className="mt-2 font-mono tabular-nums text-sm font-bold text-amber-800">
                        {crop.expectedProfitPerAcreInr}{' '}
                        <span className="text-[11px] font-sans font-normal text-[#465B51]">
                          {lang === 'te' ? '/ ఎకరా' : '/ acre'}
                        </span>
                      </div>
                    </div>

                    <div className="text-xs text-[#3A4F45] leading-relaxed pt-2 border-t border-[#E8EFE6] space-y-1">
                      {(lang === 'te' || lang === 'both') && <p>{crop.reasonTe}</p>}
                      {(lang === 'en' || lang === 'both') && (
                        <p className={lang === 'both' ? 'text-[11px] text-[#556B60]' : ''}>{crop.reasonEn}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Fertilizer Schedule & Irrigation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white border border-[#E1E8DF] rounded-3xl p-5 space-y-3">
                <h4 className="text-sm font-bold text-[#0F241B]">
                  <BilingualText
                    lang={lang}
                    te="ఎరువుల సూచనలు"
                    en="Fertilizer Schedule Tips"
                    enClassName="text-xs font-medium text-[#465B51] mt-0.5"
                  />
                </h4>
                <div className="divide-y divide-[#EBF0E9]">
                  {report.fertilizerTips.map((tip, i) => (
                    <div key={i} className="py-2.5 first:pt-0 last:pb-0 space-y-1">
                      <div className="text-xs font-bold text-emerald-800">
                        <BilingualText lang={lang} te={tip.stageTe} en={tip.stageEn} inline />
                      </div>
                      <p className="text-xs text-[#354B41] leading-relaxed">
                        {lang === 'te' ? tip.adviceTe : lang === 'en' ? tip.adviceEn : `${tip.adviceTe} (${tip.adviceEn})`}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-[#E1E8DF] rounded-3xl p-5 space-y-3">
                <div className="flex items-center gap-2.5 text-emerald-800">
                  <DripWaterIcon className="w-9 h-9 shrink-0" />
                  <h4 className="text-sm font-bold text-[#0F241B]">
                    <BilingualText
                      lang={lang}
                      te="నీటి పారుదల విధానం"
                      en="Recommended Irrigation"
                      inline
                      enClassName="text-xs font-medium text-[#465B51]"
                    />
                  </h4>
                </div>
                <div className="text-xs sm:text-sm text-[#354B41] leading-relaxed space-y-1.5">
                  {(lang === 'te' || lang === 'both') && <p>{report.irrigationTe}</p>}
                  {(lang === 'en' || lang === 'both') && (
                    <p className={lang === 'both' ? 'text-xs text-[#556B60]' : ''}>{report.irrigationEn}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
