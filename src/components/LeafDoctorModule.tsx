import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Loader2,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { APP_IMAGES } from '../data/seedData';
import { fileToBase64, imageUrlToBase64, type AudioState } from '../lib/audio';
import type { LangMode, LeafDiagnosis } from '../types';
import { AudioPlayButton } from './AudioPlayButton';
import { BilingualText } from './BilingualBlock';
import {
  CameraPhotoIcon,
  CropPictogram,
  GalleryPhotoIcon,
  LeafDoctorIcon,
  NeemOrganicIcon,
  SprayBottleIcon,
} from './FarmIcons';

interface LeafDoctorModuleProps {
  lang: LangMode;
  district: string;
  audio: AudioState;
}

const CROP_HINTS: Array<{
  id: string;
  te: string;
  en: string;
  iconKind: 'auto' | 'chilli' | 'tomato' | 'paddy' | 'cotton' | 'groundnut';
}> = [
  { id: 'Auto-detect', te: 'ఆటో గుర్తింపు', en: 'Auto-detect', iconKind: 'auto' },
  { id: 'Chilli', te: 'మిర్చి', en: 'Chilli', iconKind: 'chilli' },
  { id: 'Tomato', te: 'టమాటా', en: 'Tomato', iconKind: 'tomato' },
  { id: 'Paddy', te: 'వరి', en: 'Paddy', iconKind: 'paddy' },
  { id: 'Cotton', te: 'పత్తి', en: 'Cotton', iconKind: 'cotton' },
  { id: 'Groundnut', te: 'వేరుశనగ', en: 'Groundnut', iconKind: 'groundnut' },
];

export function LeafDoctorModule({ lang, district, audio }: LeafDoctorModuleProps) {
  const [cropHint, setCropHint] = useState('Auto-detect');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState('image/jpeg');
  const [diagnosis, setDiagnosis] = useState<LeafDiagnosis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const cameraInputRef = useRef<HTMLInputElement | null>(null);
  const uploadInputRef = useRef<HTMLInputElement | null>(null);

  const runDiagnosis = async (b64: string, mime: string, hint = cropHint) => {
    setError(null);
    setIsAnalyzing(true);
    audio.stop();
    try {
      const res = await fetch('/api/leaf-doctor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: b64,
          mimeType: mime,
          cropHint: hint,
          district,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not diagnose the leaf photo.');
      }
      setDiagnosis(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Leaf diagnosis failed.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFileChange = async (file?: File) => {
    if (!file) return;
    setError(null);
    try {
      const res = await fileToBase64(file);
      setPreviewUrl(res.previewUrl);
      setImageBase64(res.base64);
      setMimeType(res.mimeType);
      setDiagnosis(null);
      await runDiagnosis(res.base64, res.mimeType);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load image.');
    }
  };

  const handleSamplePhoto = async () => {
    setError(null);
    try {
      const res = await imageUrlToBase64(APP_IMAGES.sampleLeaf);
      setPreviewUrl(res.previewUrl);
      setImageBase64(res.base64);
      setMimeType(res.mimeType);
      setCropHint('Tomato');
      setDiagnosis(null);
      await runDiagnosis(res.base64, res.mimeType, 'Tomato');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load sample photo.');
    }
  };

  const severityMeta = (sev: string) => {
    const s = sev.toLowerCase();
    if (s.includes('healthy')) {
      return { icon: CheckCircle2, color: 'text-emerald-700 bg-emerald-50 border-emerald-200' };
    }
    if (s.includes('high') || s.includes('severe')) {
      return { icon: ShieldAlert, color: 'text-red-700 bg-red-50 border-red-200' };
    }
    return { icon: AlertTriangle, color: 'text-amber-800 bg-amber-50 border-amber-200' };
  };

  const audioScriptTe = diagnosis
    ? `పంట: ${diagnosis.cropTe}. వ్యాధి: ${diagnosis.diseaseTe}. ${diagnosis.summaryTe}. సహజ నివారణ: ${diagnosis.organicRemedies
        .map((r) => `${r.titleTe}: ${r.stepsTe}`)
        .join('. ')}. రసాయన మందులు: ${diagnosis.chemicalTreatments
        .map((c) => `${c.nameTe}, మోతాదు ${c.dosageTe}, అంచనా ధర ${c.priceInr}`)
        .join('. ')}.`
    : '';

  const audioScriptEn = diagnosis
    ? `Crop: ${diagnosis.cropEn}. Diagnosis: ${diagnosis.diseaseEn}. ${diagnosis.summaryEn}. Natural remedies: ${diagnosis.organicRemedies
        .map((r) => `${r.titleEn}: ${r.stepsEn}`)
        .join('. ')}. Chemical options: ${diagnosis.chemicalTreatments
        .map((c) => `${c.nameEn}, dosage ${c.dosageEn}, estimated price ${c.priceInr}`)
        .join('. ')}.`
    : '';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pb-6">
      {/* Upload & Capture Column */}
      <div className="lg:col-span-5 space-y-4">
        <div className="bg-white border border-[#E1E8DF] rounded-3xl p-5 space-y-4">
          <div>
            <h2 className="text-lg font-bold text-[#0F241B]">
              <BilingualText
                lang={lang}
                te="ఆకు వ్యాధి డాక్టర్"
                en="Leaf Disease Doctor"
                enClassName="text-xs font-medium text-[#465B51] mt-0.5"
              />
            </h2>
            <p className="text-xs text-[#465B51] mt-1">
              {lang === 'te'
                ? 'వ్యాధి సోకిన ఆకు స్పష్టమైన ఫోటో తీయండి లేదా అప్‌లోడ్ చేయండి.'
                : lang === 'en'
                  ? 'Capture or upload a clear daylight photo of an affected leaf.'
                  : 'ఆకు ఫోటో తీయండి · Capture or upload a clear daylight leaf photo.'}
            </p>
          </div>

          {/* Crop hint selector */}
          <div>
            <div className="text-xs font-semibold text-[#465B51] mb-2">
              {lang === 'te' ? 'పంట ఎంచుకోండి (ఐచ్ఛికం)' : lang === 'en' ? 'Crop (Optional)' : 'పంట · Crop'}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {CROP_HINTS.map((c) => {
                const active = cropHint === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCropHint(c.id)}
                    className={`min-h-[40px] px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border inline-flex items-center gap-1.5 ${
                      active
                        ? 'bg-emerald-700 text-white border-emerald-700'
                        : 'bg-[#F6F8F5] text-[#284035] border-[#DCE5D9] hover:border-emerald-400'
                    }`}
                  >
                    <CropPictogram kind={c.iconKind} className="w-5 h-5 shrink-0" />
                    <span>{lang === 'te' ? c.te : lang === 'en' ? c.en : `${c.te} · ${c.en}`}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Preview Box */}
          <div className="relative rounded-2xl overflow-hidden border border-[#DCE5D9] bg-[#F2F6F0] aspect-[4/3] flex items-center justify-center">
            {previewUrl ? (
              <img
                src={previewUrl}
                alt="Selected leaf for disease diagnosis"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="p-6 text-center space-y-2">
                <LeafDoctorIcon className="w-16 h-16 mx-auto" />
                <p className="text-sm font-semibold text-[#0F241B]">
                  {lang === 'te' ? 'ఆకు ఫోటో ఇక్కడ కనిపిస్తుంది' : 'Leaf Photo Preview'}
                </p>
                <p className="text-xs text-[#465B51]">
                  {lang === 'te'
                    ? 'సూర్యకాంతిలో ఆకును దగ్గరగా తీయండి'
                    : 'Hold camera steady 15 cm from the leaf in natural light'}
                </p>
              </div>
            )}

            {isAnalyzing && (
              <div className="absolute inset-0 bg-[#071A12]/70 backdrop-blur-xs flex flex-col items-center justify-center text-white p-4 text-center gap-2.5">
                <Loader2 className="w-8 h-8 animate-spin text-amber-300" />
                <div className="text-sm font-bold">
                  {lang === 'te'
                    ? 'ఆకు వ్యాధిని పరీక్షిస్తున్నాం...'
                    : 'Diagnosing leaf disease & remedies...'}
                </div>
              </div>
            )}
          </div>

          {/* Primary Capture / Upload Actions */}
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(e) => void handleFileChange(e.target.files?.[0])}
          />
          <input
            ref={uploadInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => void handleFileChange(e.target.files?.[0])}
          />

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              disabled={isAnalyzing}
              onClick={() => cameraInputRef.current?.click()}
              className="min-h-[54px] px-4 py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
            >
              <CameraPhotoIcon className="w-7 h-7 shrink-0" />
              <span>{lang === 'te' ? 'ఫోటో తీయండి' : 'Take Photo'}</span>
            </button>

            <button
              type="button"
              disabled={isAnalyzing}
              onClick={() => uploadInputRef.current?.click()}
              className="min-h-[54px] px-4 py-3 rounded-2xl bg-white hover:bg-[#F6F8F5] text-[#0F241B] border border-[#CBD8C7] font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
            >
              <GalleryPhotoIcon className="w-7 h-7 shrink-0" />
              <span>{lang === 'te' ? 'గ్యాలరీ' : 'Upload'}</span>
            </button>
          </div>

          <button
            type="button"
            disabled={isAnalyzing}
            onClick={handleSamplePhoto}
            className="w-full min-h-[46px] px-4 py-2.5 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-950 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
          >
            <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              {lang === 'te'
                ? 'నమూనా టమాటా ఆకు ఫోటోతో పరీక్షించండి'
                : lang === 'en'
                  ? 'Try Sample Blight Leaf Photo'
                  : 'నమూనా ఆకు ఫోటో · Try Sample Leaf Photo'}
            </span>
          </button>

          {imageBase64 && !isAnalyzing && (
            <button
              type="button"
              onClick={() => void runDiagnosis(imageBase64, mimeType)}
              className="w-full min-h-[44px] px-4 py-2 rounded-xl border border-emerald-200 text-emerald-800 hover:bg-emerald-50 text-xs font-semibold transition-colors cursor-pointer"
            >
              {lang === 'te' ? 'మళ్లీ విశ్లేషించండి' : 'Re-analyze Photo'}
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

      {/* Diagnosis Results Column */}
      <div className="lg:col-span-7 space-y-4">
        {!diagnosis ? (
          <div className="bg-white border border-[#E1E8DF] rounded-3xl p-6 sm:p-8 flex flex-col justify-center min-h-[340px]">
            <h3 className="text-base sm:text-lg font-bold text-[#0F241B]">
              <BilingualText
                lang={lang}
                te="మీకు లభించే నివేదిక"
                en="What Your Diagnosis Includes"
                enClassName="text-xs font-medium text-[#465B51] mt-0.5"
              />
            </h3>
            <div className="mt-5 space-y-4 text-sm text-[#354B41]">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 font-mono text-xs font-bold">
                  01
                </div>
                <div>
                  <div className="font-semibold text-[#0F241B]">
                    {lang === 'te' ? 'సహజ / సేంద్రీయ నివారణలు' : 'Natural & Organic Remedies'}
                  </div>
                  <p className="text-xs text-[#465B51] mt-0.5">
                    {lang === 'te'
                      ? 'వేప నూనె, పుల్లని మజ్జిగ, ట్రైకోడెర్మా వంటి తక్కువ ఖర్చు పద్ధతులు'
                      : 'Low-cost Neem oil, fermented buttermilk spray, and bio-fungicide steps'}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 font-mono text-xs font-bold">
                  02
                </div>
                <div>
                  <div className="font-semibold text-[#0F241B]">
                    {lang === 'te' ? 'రసాయన మందులు & మార్కెట్ ధరలు (₹)' : 'Chemical Pesticides with Indian Prices (₹)'}
                  </div>
                  <p className="text-xs text-[#465B51] mt-0.5">
                    {lang === 'te'
                      ? 'లీటరు నీటికి సరైన మోతాదు మరియు స్థానిక దుకాణ అంచనా ధర'
                      : 'Exact dosage per liter of water, estimated ₹ market price, and safety notes'}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0 font-mono text-xs font-bold">
                  03
                </div>
                <div>
                  <div className="font-semibold text-[#0F241B]">
                    {lang === 'te' ? 'ఒక్క ట్యాప్‌లో తెలుగు / ఇంగ్లీష్ ఆడియో' : 'One-Tap Audio Readout'}
                  </div>
                  <p className="text-xs text-[#465B51] mt-0.5">
                    {lang === 'te'
                      ? 'మొత్తం వ్యాధి వివరణ మరియు మందుల మోతాదును స్పష్టంగా వినండి'
                      : 'Listen to the full diagnosis and dosage aloud in Telugu or English'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Summary Header Card */}
            <div className="bg-white border border-[#E1E8DF] rounded-3xl p-5 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="text-xs font-medium text-[#465B51]">
                    <BilingualText lang={lang} te={diagnosis.cropTe} en={diagnosis.cropEn} inline />
                  </div>
                  <h3 className="text-xl font-bold text-[#0F241B] mt-1">
                    <BilingualText
                      lang={lang}
                      te={diagnosis.diseaseTe}
                      en={diagnosis.diseaseEn}
                      enClassName="text-sm font-semibold text-emerald-800 mt-0.5"
                    />
                  </h3>
                </div>

                {(() => {
                  const meta = severityMeta(diagnosis.severity);
                  const SevIcon = meta.icon;
                  return (
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold ${meta.color}`}>
                      <SevIcon className="w-4 h-4 shrink-0" />
                      <span>
                        {lang === 'te'
                          ? diagnosis.severityTe
                          : lang === 'en'
                            ? diagnosis.severityEn
                            : `${diagnosis.severityTe} · ${diagnosis.severityEn}`}
                      </span>
                    </div>
                  );
                })()}
              </div>

              <div className="text-sm text-[#243B31] leading-relaxed space-y-1.5">
                {(lang === 'te' || lang === 'both') && <p className="font-medium">{diagnosis.summaryTe}</p>}
                {(lang === 'en' || lang === 'both') && (
                  <p className={lang === 'both' ? 'text-xs text-[#465B51]' : ''}>{diagnosis.summaryEn}</p>
                )}
              </div>

              <AudioPlayButton
                id={`leaf-diag-${diagnosis.diseaseEn}`}
                textTe={audioScriptTe}
                textEn={audioScriptEn}
                langMode={lang}
                audio={audio}
                variant="gold"
              />
            </div>

            {/* Natural / Organic Remedies */}
            <div className="bg-white border border-[#E1E8DF] rounded-3xl p-5 space-y-3.5">
              <div className="flex items-center gap-2.5 text-emerald-800">
                <NeemOrganicIcon className="w-9 h-9 shrink-0" />
                <h4 className="text-base font-bold">
                  <BilingualText
                    lang={lang}
                    te="సహజ / సేంద్రీయ నివారణలు (తక్కువ ఖర్చు)"
                    en="Natural & Organic Remedies"
                    inline
                    enClassName="text-xs font-semibold text-emerald-700"
                  />
                </h4>
              </div>

              <div className="divide-y divide-[#EBF0E9]">
                {diagnosis.organicRemedies.map((rem, idx) => (
                  <div key={idx} className="py-3.5 first:pt-1 last:pb-0 space-y-1.5">
                    <div className="flex items-baseline justify-between gap-3">
                      <div className="font-bold text-sm text-[#0F241B]">
                        <BilingualText
                          lang={lang}
                          te={rem.titleTe}
                          en={rem.titleEn}
                          enClassName="text-xs font-semibold text-emerald-800 mt-0.5"
                        />
                      </div>
                      <span className="font-mono tabular-nums text-xs font-semibold text-emerald-800 whitespace-nowrap shrink-0">
                        {rem.costInr}
                      </span>
                    </div>
                    <div className="text-xs sm:text-sm text-[#354B41] leading-relaxed space-y-1">
                      {(lang === 'te' || lang === 'both') && <p>{rem.stepsTe}</p>}
                      {(lang === 'en' || lang === 'both') && (
                        <p className={lang === 'both' ? 'text-xs text-[#556B60]' : ''}>{rem.stepsEn}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chemical Treatments with Indian Market Prices */}
            <div className="bg-white border border-[#E1E8DF] rounded-3xl p-5 space-y-3.5">
              <div className="flex items-center gap-2.5 text-amber-800">
                <SprayBottleIcon className="w-9 h-9 shrink-0" />
                <h4 className="text-base font-bold">
                  <BilingualText
                    lang={lang}
                    te="రసాయన మందులు & అంచనా ధరలు (₹)"
                    en="Chemical Pesticides & Market Prices (₹)"
                    inline
                    enClassName="text-xs font-semibold text-amber-700"
                  />
                </h4>
              </div>

              <div className="divide-y divide-[#EBF0E9]">
                {diagnosis.chemicalTreatments.map((chem, idx) => (
                  <div key={idx} className="py-3.5 first:pt-1 last:pb-0 space-y-2">
                    <div className="flex items-baseline justify-between gap-3">
                      <div className="font-bold text-sm text-[#0F241B]">
                        <BilingualText
                          lang={lang}
                          te={chem.nameTe}
                          en={chem.nameEn}
                          enClassName="text-xs font-semibold text-[#465B51] mt-0.5"
                        />
                      </div>
                      <span className="font-mono tabular-nums text-sm font-bold text-amber-800 whitespace-nowrap shrink-0">
                        {chem.priceInr}
                      </span>
                    </div>
                    <div className="text-xs sm:text-sm text-[#284035]">
                      <span className="font-semibold">
                        {lang === 'te' ? 'మోతాదు: ' : lang === 'en' ? 'Dosage: ' : 'మోతాదు / Dosage: '}
                      </span>
                      <BilingualText lang={lang} te={chem.dosageTe} en={chem.dosageEn} inline />
                    </div>
                    <div className="text-xs text-[#556B60]">
                      <span className="font-semibold text-amber-900">
                        {lang === 'te' ? 'జాగ్రత్త: ' : lang === 'en' ? 'Safety: ' : 'జాగ్రత్త / Safety: '}
                      </span>
                      <BilingualText lang={lang} te={chem.safetyTe} en={chem.safetyEn} inline />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Prevention Note */}
            <div className="bg-[#EEF5EE] border border-[#D4E4D4] rounded-2xl p-4 text-xs sm:text-sm text-[#173626] space-y-1">
              <div className="font-bold">
                {lang === 'te'
                  ? 'ముందస్తు జాగ్రత్తలు'
                  : lang === 'en'
                    ? 'Next 14 Days Prevention'
                    : 'ముందస్తు జాగ్రత్తలు · Prevention'}
              </div>
              {(lang === 'te' || lang === 'both') && <p>{diagnosis.preventionTe}</p>}
              {(lang === 'en' || lang === 'both') && (
                <p className={lang === 'both' ? 'text-xs text-[#3C5849]' : ''}>{diagnosis.preventionEn}</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
