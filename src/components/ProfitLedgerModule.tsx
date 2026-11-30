import {
  AlertCircle,
  Loader2,
  Plus,
  RefreshCw,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { useState } from 'react';
import type { AudioState } from '../lib/audio';
import { formatINR } from '../lib/i18n';
import type { LangMode, LedgerRecord, RotationAdvice } from '../types';
import { AudioPlayButton } from './AudioPlayButton';
import { BilingualText } from './BilingualBlock';
import { ProfitLedgerIcon, RotationCycleIcon } from './FarmIcons';

interface ProfitLedgerModuleProps {
  lang: LangMode;
  district: string;
  audio: AudioState;
  records: LedgerRecord[];
  onAddRecord: (rec: LedgerRecord) => void;
  onDeleteRecord: (id: string) => void;
}

export function ProfitLedgerModule({
  lang,
  district,
  audio,
  records,
  onAddRecord,
  onDeleteRecord,
}: ProfitLedgerModuleProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [season, setSeason] = useState('Kharif 2026');
  const [cropName, setCropName] = useState('');
  const [diseaseName, setDiseaseName] = useState('');
  const [costInput, setCostInput] = useState('');
  const [revenueInput, setRevenueInput] = useState('');
  const [acresInput, setAcresInput] = useState('2');
  const [formError, setFormError] = useState<string | null>(null);

  const [advice, setAdvice] = useState<RotationAdvice | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const totalCost = records.reduce((s, r) => s + r.cost, 0);
  const totalRevenue = records.reduce((s, r) => s + r.revenue, 0);
  const totalProfit = totalRevenue - totalCost;
  const avgMarginPct = totalRevenue > 0 ? Math.round((totalProfit / totalRevenue) * 100) : 0;

  const handleSaveRecord = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const cost = Number(costInput);
    const revenue = Number(revenueInput);
    const acres = Number(acresInput) || 1;

    if (!season.trim() || !cropName.trim()) {
      setFormError(
        lang === 'te' ? 'సీజన్ మరియు పంట పేరు తప్పనిసరి.' : 'Please enter both season and crop name.'
      );
      return;
    }
    if (!Number.isFinite(cost) || cost < 0 || !Number.isFinite(revenue) || revenue < 0) {
      setFormError(
        lang === 'te' ? 'సరైన పెట్టుబడి మరియు ఆదాయం (₹) నమోదు చేయండి.' : 'Enter valid rupee amounts for cost and revenue.'
      );
      return;
    }

    const newRec: LedgerRecord = {
      id: `rec-${Date.now()}`,
      season: season.trim(),
      cropTe: cropName.trim(),
      cropEn: cropName.trim(),
      diseaseTe: diseaseName.trim() || 'వ్యాధి లేదు',
      diseaseEn: diseaseName.trim() || 'No major disease',
      cost,
      revenue,
      acres,
    };

    onAddRecord(newRec);
    setCropName('');
    setDiseaseName('');
    setCostInput('');
    setRevenueInput('');
    setShowAddForm(false);
  };

  const runRotationAdvisor = async () => {
    if (records.length === 0) return;
    setAiError(null);
    setIsAnalyzing(true);
    audio.stop();
    try {
      const payload = records.map((r) => ({
        season: r.season,
        crop: `${r.cropEn} (${r.cropTe})`,
        disease: `${r.diseaseEn} (${r.diseaseTe})`,
        cost: r.cost,
        revenue: r.revenue,
      }));
      const res = await fetch('/api/ledger-advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ records: payload, district }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not generate crop rotation advice.');
      }
      setAdvice(data);
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'Rotation advisor failed.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const audioTe = advice
    ? `${advice.headlineTe}. వ్యాధి సరళి: ${advice.diseasePatternTe}. వచ్చే సీజన్ ఉత్తమ పంట: ${advice.recommendedNextCropTe}. అంతర పంట సూచన: ${advice.intercropIdeaTe}. ${advice.profitInsightTe}`
    : '';

  const audioEn = advice
    ? `${advice.headlineEn}. Disease pattern: ${advice.diseasePatternEn}. Recommended next crop: ${advice.recommendedNextCropEn}. Intercropping idea: ${advice.intercropIdeaEn}. ${advice.profitInsightEn}`
    : '';

  return (
    <div className="space-y-5 pb-6">
      {/* Header & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-[#0F241B]">
            <BilingualText
              lang={lang}
              te="పంట & లాభాల చరిత్ర ఖాతా"
              en="Farm Crop & Profit History Ledger"
              enClassName="text-xs sm:text-sm font-medium text-[#465B51] mt-0.5"
            />
          </h2>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowAddForm((v) => !v)}
            className="min-h-[46px] px-4 py-2.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {showAddForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            <span>
              {showAddForm
                ? lang === 'te'
                  ? 'మూసివేయి'
                  : 'Close'
                : lang === 'te'
                  ? 'కొత్త సీజన్ చేర్చు'
                  : 'Add Season'}
            </span>
          </button>
        </div>
      </div>

      {/* 4 Summary Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white border border-[#E1E8DF] rounded-2xl p-4">
          <div className="text-xs text-[#465B51] font-medium">
            {lang === 'te' ? 'మొత్తం నికర లాభం' : lang === 'en' ? 'Total Net Profit' : 'నికర లాభం · Net Profit'}
          </div>
          <div
            className={`mt-1.5 text-xl sm:text-2xl font-bold font-mono tabular-nums ${
              totalProfit >= 0 ? 'text-emerald-800' : 'text-red-700'
            }`}
          >
            {formatINR(totalProfit)}
          </div>
        </div>

        <div className="bg-white border border-[#E1E8DF] rounded-2xl p-4">
          <div className="text-xs text-[#465B51] font-medium">
            {lang === 'te' ? 'మొత్తం పెట్టుబడి' : lang === 'en' ? 'Total Investment' : 'పెట్టుబడి · Cost'}
          </div>
          <div className="mt-1.5 text-xl sm:text-2xl font-bold font-mono tabular-nums text-[#0F241B]">
            {formatINR(totalCost)}
          </div>
        </div>

        <div className="bg-white border border-[#E1E8DF] rounded-2xl p-4">
          <div className="text-xs text-[#465B51] font-medium">
            {lang === 'te' ? 'మొత్తం దిగుబడి ఆదాయం' : lang === 'en' ? 'Harvest Revenue' : 'ఆదాయం · Revenue'}
          </div>
          <div className="mt-1.5 text-xl sm:text-2xl font-bold font-mono tabular-nums text-amber-800">
            {formatINR(totalRevenue)}
          </div>
        </div>

        <div className="bg-white border border-[#E1E8DF] rounded-2xl p-4">
          <div className="text-xs text-[#465B51] font-medium">
            {lang === 'te' ? 'సగటు లాభం శాతం' : lang === 'en' ? 'Avg Profit Margin' : 'లాభం % · Margin'}
          </div>
          <div className="mt-1.5 text-xl sm:text-2xl font-bold font-mono tabular-nums text-emerald-700">
            {avgMarginPct}%
          </div>
        </div>
      </div>

      {/* Add Season Form */}
      {showAddForm && (
        <form
          onSubmit={handleSaveRecord}
          className="bg-white border border-emerald-300 rounded-3xl p-5 space-y-4 shadow-xs"
        >
          <div className="text-base font-bold text-[#0F241B]">
            <BilingualText
              lang={lang}
              te="కొత్త సీజన్ పంట వివరాలు నమోదు చేయండి"
              en="Add Seasonal Crop Record"
              inline
              enClassName="text-xs font-medium text-[#465B51]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-[#465B51] mb-1">
                {lang === 'te' ? 'సంవత్సరం / సీజన్' : 'Year / Season'}
              </label>
              <input
                type="text"
                value={season}
                onChange={(e) => setSeason(e.target.value)}
                placeholder="e.g. Kharif 2026"
                className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#F6F8F5] border border-[#D4DFD1] text-sm text-[#0F241B] focus:outline-none focus:border-emerald-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#465B51] mb-1">
                {lang === 'te' ? 'వేసిన పంట' : 'Crop Planted'}
              </label>
              <input
                type="text"
                value={cropName}
                onChange={(e) => setCropName(e.target.value)}
                placeholder={lang === 'te' ? 'ఉదా: కంది / మిర్చి / వరి' : 'e.g. Red Gram, Cotton, Chilli'}
                className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#F6F8F5] border border-[#D4DFD1] text-sm text-[#0F241B] focus:outline-none focus:border-emerald-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#465B51] mb-1">
                {lang === 'te' ? 'ఎదురైన వ్యాధి / పురుగు' : 'Disease / Pest Faced'}
              </label>
              <input
                type="text"
                value={diseaseName}
                onChange={(e) => setDiseaseName(e.target.value)}
                placeholder={lang === 'te' ? 'ఉదా: ఆకు ముడత / ఏమీ లేదు' : 'e.g. Thrips, Wilt, None'}
                className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#F6F8F5] border border-[#D4DFD1] text-sm text-[#0F241B] focus:outline-none focus:border-emerald-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#465B51] mb-1">
                {lang === 'te' ? 'పెట్టుబడి ఖర్చు (₹)' : 'Investment Cost (₹)'}
              </label>
              <input
                type="number"
                min="0"
                value={costInput}
                onChange={(e) => setCostInput(e.target.value)}
                placeholder="32000"
                className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#F6F8F5] border border-[#D4DFD1] text-sm font-mono tabular-nums text-[#0F241B] focus:outline-none focus:border-emerald-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#465B51] mb-1">
                {lang === 'te' ? 'దిగుబడి ఆదాయం (₹)' : 'Harvest Revenue (₹)'}
              </label>
              <input
                type="number"
                min="0"
                value={revenueInput}
                onChange={(e) => setRevenueInput(e.target.value)}
                placeholder="78000"
                className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#F6F8F5] border border-[#D4DFD1] text-sm font-mono tabular-nums text-[#0F241B] focus:outline-none focus:border-emerald-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#465B51] mb-1">
                {lang === 'te' ? 'ఎకరాలు' : 'Acres'}
              </label>
              <input
                type="number"
                step="0.5"
                min="0.5"
                value={acresInput}
                onChange={(e) => setAcresInput(e.target.value)}
                className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#F6F8F5] border border-[#D4DFD1] text-sm font-mono tabular-nums text-[#0F241B] focus:outline-none focus:border-emerald-600"
              />
            </div>
          </div>

          {formError && (
            <div className="text-xs text-red-700 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          <div className="flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-[#CBD8C7] text-xs font-semibold text-[#465B51] hover:bg-[#F6F8F5] cursor-pointer"
            >
              {lang === 'te' ? 'రద్దు' : 'Cancel'}
            </button>
            <button
              type="submit"
              className="min-h-[44px] px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold cursor-pointer"
            >
              {lang === 'te' ? 'ఖాతాలో భద్రపరుచు' : 'Save Record'}
            </button>
          </div>
        </form>
      )}

      {/* Main Split: History Records + AI Crop Rotation Advisor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Seasonal Ledger Records */}
        <div className="lg:col-span-7 bg-white border border-[#E1E8DF] rounded-3xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ProfitLedgerIcon className="w-9 h-9 shrink-0" />
              <h3 className="text-base font-bold text-[#0F241B]">
                {lang === 'te'
                  ? 'గత సీజన్ల పంట రికార్డులు'
                  : lang === 'en'
                    ? 'Multi-Year Seasonal Records'
                    : 'గత సీజన్ల రికార్డులు · Seasonal Records'}
              </h3>
            </div>
            <span className="text-xs font-mono tabular-nums text-[#465B51]">
              {records.length} {lang === 'te' ? 'సీజన్లు' : 'seasons'}
            </span>
          </div>

          {records.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#465B51]">
              {lang === 'te'
                ? 'ఇంకా పంట రికార్డులు లేవు. "కొత్త సీజన్ చేర్చు" నొక్కండి.'
                : 'No crop records yet. Tap "Add Season" above to start tracking.'}
            </div>
          ) : (
            <div className="divide-y divide-[#EBF0E9]">
              {records.map((rec) => {
                const net = rec.revenue - rec.cost;
                return (
                  <div key={rec.id} className="py-4 first:pt-2 last:pb-1 space-y-2.5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-xs text-[#465B51] font-medium">
                          {rec.season} · {rec.acres} {lang === 'te' ? 'ఎకరాలు' : 'acres'}
                        </div>
                        <div className="text-base font-bold text-[#0F241B] mt-0.5">
                          <BilingualText
                            lang={lang}
                            te={rec.cropTe}
                            en={rec.cropEn}
                            inline
                            enClassName="text-xs font-semibold text-emerald-800"
                          />
                        </div>
                        <div className="text-xs text-amber-900 mt-1">
                          <span className="text-[#465B51]">
                            {lang === 'te' ? 'వ్యాధి: ' : 'Disease: '}
                          </span>
                          {lang === 'te' ? rec.diseaseTe : lang === 'en' ? rec.diseaseEn : `${rec.diseaseTe} · ${rec.diseaseEn}`}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onDeleteRecord(rec.id)}
                        aria-label={`Delete ${rec.season} record`}
                        className="min-w-[40px] min-h-[40px] rounded-xl text-[#73877C] hover:text-red-700 hover:bg-red-50 flex items-center justify-center transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-1 text-xs">
                      <div className="rounded-xl bg-[#F6F8F5] px-3 py-2">
                        <div className="text-[11px] text-[#556B60]">{lang === 'te' ? 'ఖర్చు' : 'Cost'}</div>
                        <div className="font-mono tabular-nums font-semibold text-[#0F241B] mt-0.5">
                          {formatINR(rec.cost)}
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#F6F8F5] px-3 py-2">
                        <div className="text-[11px] text-[#556B60]">{lang === 'te' ? 'ఆదాయం' : 'Revenue'}</div>
                        <div className="font-mono tabular-nums font-semibold text-[#0F241B] mt-0.5">
                          {formatINR(rec.revenue)}
                        </div>
                      </div>
                      <div
                        className={`rounded-xl px-3 py-2 ${
                          net >= 0 ? 'bg-emerald-50/90' : 'bg-red-50'
                        }`}
                      >
                        <div className="text-[11px] text-[#556B60]">{lang === 'te' ? 'నికర లాభం' : 'Net Profit'}</div>
                        <div
                          className={`font-mono tabular-nums font-bold mt-0.5 ${
                            net >= 0 ? 'text-emerald-800' : 'text-red-700'
                          }`}
                        >
                          {net >= 0 ? '+' : ''}
                          {formatINR(net)}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* AI Rotation & Disease Pattern Advisor */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white border border-[#E1E8DF] rounded-3xl p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-[#0F241B]">
                  <BilingualText
                    lang={lang}
                    te="AI పంట మార్పిడి సలహాదారు"
                    en="AI Crop Rotation Advisor"
                    enClassName="text-xs font-medium text-[#465B51] mt-0.5"
                  />
                </h3>
                <p className="text-xs text-[#465B51] mt-1">
                  {lang === 'te'
                    ? 'మీ గత వ్యాధులు & లాభాలను బట్టి వచ్చే సీజన్‌లో ఏ పంట వేయాలో AI సూచిస్తుంది.'
                    : 'Analyzes recurring pests & margins in your ledger to plan next season’s optimal rotation.'}
                </p>
              </div>
              <RotationCycleIcon className="w-11 h-11 shrink-0" />
            </div>

            <button
              type="button"
              disabled={isAnalyzing || records.length === 0}
              onClick={runRotationAdvisor}
              className="w-full min-h-[50px] px-4 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-60"
            >
              {isAnalyzing ? (
                <Loader2 className="w-5 h-5 animate-spin shrink-0" />
              ) : advice ? (
                <RefreshCw className="w-4 h-4 shrink-0" />
              ) : (
                <Sparkles className="w-5 h-5 shrink-0" />
              )}
              <span>
                {isAnalyzing
                  ? lang === 'te'
                    ? 'చరిత్రను విశ్లేషిస్తున్నాం...'
                    : 'Analyzing disease & profit history...'
                  : lang === 'te'
                    ? 'వచ్చే సీజన్ పంట మార్పిడి సలహా పొందండి'
                    : lang === 'en'
                      ? 'Analyze History & Recommend Rotation'
                      : 'పంట మార్పిడి సలహా · Get AI Rotation Plan'}
              </span>
            </button>

            {aiError && (
              <div className="rounded-xl bg-red-50 border border-red-200 p-3 text-xs text-red-800 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{aiError}</span>
              </div>
            )}

            {advice && (
              <div className="space-y-4 pt-2 border-t border-[#EBF0E9]">
                <div className="space-y-1.5">
                  <div className="text-base font-bold text-emerald-900">
                    <BilingualText
                      lang={lang}
                      te={advice.headlineTe}
                      en={advice.headlineEn}
                      enClassName="text-xs font-semibold text-emerald-700 mt-0.5"
                    />
                  </div>
                  <AudioPlayButton
                    id="ledger-rotation-audio"
                    textTe={audioTe}
                    textEn={audioEn}
                    langMode={lang}
                    audio={audio}
                    variant="emerald"
                    compact
                  />
                </div>

                {/* Recommended Next Crop Callout */}
                <div className="rounded-2xl bg-emerald-50/80 border border-emerald-200 p-4 space-y-1.5">
                  <div className="text-[11px] font-bold text-emerald-800">
                    {lang === 'te'
                      ? 'వచ్చే సీజన్‌కు సూచించిన ఉత్తమ పంట'
                      : 'Recommended Next Season Crop'}
                  </div>
                  <div className="text-base font-bold text-[#0F241B]">
                    <BilingualText
                      lang={lang}
                      te={advice.recommendedNextCropTe}
                      en={advice.recommendedNextCropEn}
                      enClassName="text-xs font-semibold text-emerald-900 mt-0.5"
                    />
                  </div>
                  <div className="text-xs text-emerald-900 pt-1">
                    <span className="font-semibold">
                      {lang === 'te' ? 'అంతర పంట: ' : 'Intercrop: '}
                    </span>
                    <BilingualText lang={lang} te={advice.intercropIdeaTe} en={advice.intercropIdeaEn} inline />
                  </div>
                  <div className="text-xs font-mono font-semibold text-amber-900 pt-0.5">
                    {lang === 'te' ? advice.expectedMarginLiftTe : advice.expectedMarginLiftEn}
                  </div>
                </div>

                {/* Disease Pattern & Profit Insight */}
                <div className="space-y-2.5 text-xs sm:text-sm text-[#284035]">
                  <div>
                    <div className="font-bold text-[#0F241B]">
                      {lang === 'te' ? 'గుర్తించిన వ్యాధి సరళి' : 'Detected Disease Pattern'}
                    </div>
                    <p className="mt-0.5 leading-relaxed">
                      {lang === 'te'
                        ? advice.diseasePatternTe
                        : lang === 'en'
                          ? advice.diseasePatternEn
                          : `${advice.diseasePatternTe} (${advice.diseasePatternEn})`}
                    </p>
                  </div>

                  <div>
                    <div className="font-bold text-[#0F241B]">
                      {lang === 'te' ? 'లాభాల విశ్లేషణ' : 'Profit Margin Insight'}
                    </div>
                    <p className="mt-0.5 leading-relaxed">
                      {lang === 'te'
                        ? advice.profitInsightTe
                        : lang === 'en'
                          ? advice.profitInsightEn
                          : `${advice.profitInsightTe} (${advice.profitInsightEn})`}
                    </p>
                  </div>
                </div>

                {/* Action Steps */}
                <div className="space-y-2 pt-2 border-t border-[#EBF0E9]">
                  <div className="text-xs font-bold text-[#0F241B]">
                    {lang === 'te' ? 'తదుపరి అడుగులు' : 'Action Checklist'}
                  </div>
                  <ol className="space-y-2">
                    {advice.actionSteps.map((s, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-[#284035]">
                        <span className="font-mono font-bold text-emerald-700 shrink-0">0{idx + 1}.</span>
                        <span>
                          {lang === 'te' ? s.stepTe : lang === 'en' ? s.stepEn : `${s.stepTe} · ${s.stepEn}`}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
