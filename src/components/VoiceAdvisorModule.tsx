import { AlertCircle, Loader2, Send, Square } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { QUICK_ADVISOR_PROMPTS } from '../data/seedData';
import type { AudioState } from '../lib/audio';
import type { ChatMessage, LangMode } from '../types';
import { AudioPlayButton } from './AudioPlayButton';
import { BilingualText } from './BilingualBlock';
import { CropPictogram, KisanLogoIcon, VoiceSpeakIcon } from './FarmIcons';

interface VoiceAdvisorModuleProps {
  lang: LangMode;
  district: string;
  audio: AudioState;
  initialPrompt?: string | null;
  onClearInitialPrompt?: () => void;
  autoStartVoice?: boolean;
  onConsumedAutoStart?: () => void;
}

const WELCOME_MSG: ChatMessage = {
  id: 'welcome-advisor',
  role: 'assistant',
  replyTe:
    'నమస్కారం రైతు సోదరా! నేను మీ కిసాన్-ఆగ్రో-AI సలహాదారుడిని. పంట వ్యాధులు, ఎరువుల మోతాదు, వాతావరణం లేదా తక్కువ ఖర్చు సేంద్రీయ పద్ధతుల గురించి తెలుగులో గానీ ఇంగ్లీషులో గానీ అడగండి.',
  replyEn:
    'Namaskaram! I am your KISAN-AGRO-AI farming advisor. Tap the golden microphone or type below to ask about crops, weather, fertilizers, or low-cost organic remedies.',
  quickTipTe: 'కింద ఉన్న బంగారు మైక్ నొక్కి నేరుగా తెలుగులో మాట్లాడండి.',
  quickTipEn: 'Tap the golden microphone below to speak directly in Telugu or English.',
  timestamp: 'Ready',
};

export function VoiceAdvisorModule({
  lang,
  district,
  audio,
  initialPrompt,
  onClearInitialPrompt,
  autoStartVoice,
  onConsumedAutoStart,
}: VoiceAdvisorModuleProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MSG]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending]);

  const sendQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || isSending) return;

    setError(null);
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      userText: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setIsSending(true);

    try {
      const historyPayload = nextMessages.slice(-6).map((m) => ({
        role: m.role,
        text: m.role === 'user' ? m.userText : m.replyEn || m.replyTe,
      }));

      const res = await fetch('/api/advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historyPayload,
          district,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Unable to get farming advice right now.');
      }

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        replyTe: data.replyTe,
        replyEn: data.replyEn,
        quickTipTe: data.quickTipTe,
        quickTipEn: data.quickTipEn,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  useEffect(() => {
    if (initialPrompt) {
      void sendQuestion(initialPrompt);
      onClearInitialPrompt?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPrompt]);

  const stopRecording = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
    setRecordSeconds(0);
  };

  const startRecording = async () => {
    setError(null);
    audio.stop();

    if (!navigator.mediaDevices?.getUserMedia) {
      setError(
        lang === 'te'
          ? 'ఈ బ్రౌజర్‌లో మైక్రోఫోన్ అందుబాటులో లేదు. దయచేసి కింద టైప్ చేయండి.'
          : 'Microphone is unavailable in this browser. Please type your question below.'
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
        ? 'audio/webm;codecs=opus'
        : MediaRecorder.isTypeSupported('audio/webm')
          ? 'audio/webm'
          : 'audio/mp4';

      const recorder = new MediaRecorder(stream, { mimeType });
      mediaRecorderRef.current = recorder;
      chunksRef.current = [];

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };

      recorder.onstop = async () => {
        stream.getTracks().forEach((track) => track.stop());
        const blob = new Blob(chunksRef.current, { type: mimeType });
        if (blob.size < 400) return;

        setIsTranscribing(true);
        try {
          const base64 = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
              const s = String(reader.result || '');
              resolve(s.includes(',') ? s.split(',')[1] : s);
            };
            reader.onerror = () => reject(new Error('Failed to read voice recording.'));
            reader.readAsDataURL(blob);
          });

          const res = await fetch('/api/transcribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              audioBase64: base64,
              mimeType: mimeType.split(';')[0],
              langMode: lang,
            }),
          });
          const data = await res.json();
          if (!res.ok) {
            throw new Error(data.error || 'Could not transcribe voice recording.');
          }
          if (data.transcript) {
            await sendQuestion(data.transcript);
          } else {
            setError(
              lang === 'te'
                ? 'మాట స్పష్టంగా వినిపించలేదు. మళ్లీ ప్రయత్నించండి.'
                : 'Could not hear clearly. Please try speaking again.'
            );
          }
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Transcription failed.');
        } finally {
          setIsTranscribing(false);
        }
      };

      recorder.start();
      setIsRecording(true);
      setRecordSeconds(0);
      timerRef.current = window.setInterval(() => {
        setRecordSeconds((s) => {
          if (s >= 25) {
            stopRecording();
            return 0;
          }
          return s + 1;
        });
      }, 1000);
    } catch {
      setError(
        lang === 'te'
          ? 'మైక్రోఫోన్ అనుమతి ఇవ్వండి లేదా కింద ఉన్న ప్రశ్నలను నొక్కండి.'
          : 'Microphone permission was denied. You can still type or tap a quick question below.'
      );
    }
  };

  useEffect(() => {
    if (autoStartVoice) {
      onConsumedAutoStart?.();
      void startRecording();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStartVoice]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
      }
    };
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pb-6">
      {/* Left / Top Voice Command Panel */}
      <div className="lg:col-span-4 space-y-4">
        <div className="bg-white border border-[#E1E8DF] rounded-3xl p-5 text-center">
          <h2 className="text-lg font-bold text-[#0F241B]">
            <BilingualText
              lang={lang}
              te="తెలుగు వాయిస్ & చాట్ సలహాదారు"
              en="Telugu Voice & Chat Advisor"
              enClassName="text-xs font-medium text-[#465B51] mt-0.5"
            />
          </h2>
          <p className="text-xs text-[#465B51] mt-1">{district}</p>

          <div className="my-5 flex flex-col items-center">
            <button
              type="button"
              disabled={isTranscribing || isSending}
              onClick={isRecording ? stopRecording : startRecording}
              aria-label={isRecording ? 'Stop recording' : 'Start voice recording'}
              className={`w-24 h-24 rounded-full flex flex-col items-center justify-center gap-1 font-bold text-white transition-all duration-150 border-4 focus-visible:outline-none focus-visible:ring-4 cursor-pointer disabled:opacity-60 ${
                isRecording
                  ? 'bg-red-600 border-red-200 shadow-lg shadow-red-600/30 scale-105 focus-visible:ring-red-400'
                  : 'bg-gradient-to-b from-amber-400 to-amber-600 border-amber-100 shadow-lg shadow-amber-600/25 hover:to-amber-700 active:scale-95 focus-visible:ring-amber-400'
              }`}
            >
              {isTranscribing ? (
                <Loader2 className="w-8 h-8 animate-spin" />
              ) : isRecording ? (
                <Square className="w-7 h-7 fill-current" />
              ) : (
                <VoiceSpeakIcon className="w-11 h-11" />
              )}
              <span className="text-[11px] font-bold">
                {isTranscribing
                  ? lang === 'en'
                    ? 'READING'
                    : 'వింటుంది'
                  : isRecording
                    ? `0:${String(recordSeconds).padStart(2, '0')}`
                    : lang === 'en'
                      ? 'SPEAK'
                      : 'మాట్లాడండి'}
              </span>
            </button>

            <p className="mt-3 text-xs font-medium text-[#465B51]">
              {isRecording
                ? lang === 'te'
                  ? 'మాట్లాడండి... పూర్తయ్యాక మళ్లీ నొక్కండి'
                  : 'Listening... tap the red button when done'
                : isTranscribing
                  ? lang === 'te'
                    ? 'మీ మాటను అర్థం చేసుకుంటున్నాం...'
                    : 'Understanding your voice...'
                  : lang === 'te'
                    ? 'మైక్ నొక్కి తెలుగు లేదా ఇంగ్లీషులో అడగండి'
                    : lang === 'en'
                      ? 'Tap the golden mic to speak in Telugu or English'
                      : 'మైక్ నొక్కి మాట్లాడండి · Tap mic to speak'}
            </p>
          </div>

          <div className="pt-4 border-t border-[#EBF0E9] text-left">
            <div className="text-xs font-semibold text-[#465B51] mb-2.5">
              {lang === 'te'
                ? 'త్వరిత ప్రశ్నలు (నొక్కండి)'
                : lang === 'en'
                  ? 'Quick Tap Questions'
                  : 'త్వరిత ప్రశ్నలు · Quick Questions'}
            </div>
            <div className="space-y-2">
              {QUICK_ADVISOR_PROMPTS.map((q, idx) => {
                const kindList: Array<'chilli' | 'fertilizer' | 'cotton' | 'rain'> = [
                  'chilli',
                  'fertilizer',
                  'cotton',
                  'rain',
                ];
                return (
                  <button
                    key={q.id}
                    type="button"
                    disabled={isSending}
                    onClick={() => sendQuestion(lang === 'en' ? q.en : q.te)}
                    className="w-full text-left px-3 py-2.5 min-h-[48px] rounded-xl bg-[#F6F8F5] hover:bg-emerald-50 border border-[#E1E8DF] hover:border-emerald-300 text-xs font-medium text-[#0F241B] transition-colors cursor-pointer disabled:opacity-50 flex items-center gap-2.5"
                  >
                    <span className="w-8 h-8 rounded-lg bg-white border border-[#E1E8DF] flex items-center justify-center shrink-0">
                      <CropPictogram kind={kindList[idx] || 'auto'} className="w-6 h-6" />
                    </span>
                    <BilingualText
                      lang={lang}
                      te={q.te}
                      en={q.en}
                      enClassName="text-[11px] text-[#465B51] mt-0.5"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Right / Main Conversation Feed */}
      <div className="lg:col-span-8 flex flex-col bg-white border border-[#E1E8DF] rounded-3xl overflow-hidden min-h-[480px]">
        <div className="flex-1 p-4 sm:p-5 space-y-4 overflow-y-auto max-h-[58vh] lg:max-h-[62vh]">
          {messages.map((msg) => {
            if (msg.role === 'user') {
              return (
                <div key={msg.id} className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-emerald-700 text-white px-4 py-3 text-sm">
                    <p className="leading-relaxed">{msg.userText}</p>
                    <div className="text-[11px] text-emerald-100/80 mt-1 text-right">{msg.timestamp}</div>
                  </div>
                </div>
              );
            }

            return (
              <div key={msg.id} className="flex justify-start">
                <div className="max-w-[94%] sm:max-w-[88%] rounded-2xl rounded-bl-sm bg-[#F6F8F5] border border-[#E1E8DF] p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#465B51]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-800">
                      <KisanLogoIcon className="w-5 h-5" />
                      {lang === 'te' ? 'కిసాన్ AI సలహా' : 'KISAN-AGRO-AI'}
                    </span>
                    <span>{msg.timestamp}</span>
                  </div>

                  <div className="text-sm sm:text-[15px] text-[#0F241B] leading-relaxed space-y-2">
                    {(lang === 'te' || lang === 'both') && msg.replyTe && (
                      <p className="font-medium leading-relaxed">{msg.replyTe}</p>
                    )}
                    {(lang === 'en' || lang === 'both') && msg.replyEn && (
                      <p className={lang === 'both' ? 'text-xs sm:text-sm text-[#3A4F45] pt-1 border-t border-[#E1E8DF]' : ''}>
                        {msg.replyEn}
                      </p>
                    )}
                  </div>

                  {(msg.quickTipTe || msg.quickTipEn) && (
                    <div className="rounded-xl bg-amber-50/90 border border-amber-200/80 px-3.5 py-2.5 text-xs text-amber-950">
                      <span className="font-bold">
                        {lang === 'te' ? 'ముఖ్య సూచన: ' : lang === 'en' ? 'Action Tip: ' : 'సూచన / Tip: '}
                      </span>
                      <BilingualText
                        lang={lang}
                        te={msg.quickTipTe || ''}
                        en={msg.quickTipEn || ''}
                        inline
                        enClassName="text-amber-900/80"
                      />
                    </div>
                  )}

                  <div className="pt-1 flex items-center justify-between gap-2">
                    <AudioPlayButton
                      id={`advisor-${msg.id}`}
                      textTe={`${msg.replyTe || ''} ${msg.quickTipTe || ''}`}
                      textEn={`${msg.replyEn || ''} ${msg.quickTipEn || ''}`}
                      langMode={lang}
                      audio={audio}
                      variant="emerald"
                      compact
                    />
                  </div>
                </div>
              </div>
            );
          })}

          {isSending && (
            <div className="flex justify-start">
              <div className="rounded-2xl bg-[#F6F8F5] border border-[#E1E8DF] px-4 py-3 flex items-center gap-2.5 text-sm text-emerald-800 font-medium">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>
                  {lang === 'te'
                    ? 'మీ పంటకు ఉత్తమ సలహా సిద్ధం చేస్తున్నాం...'
                    : 'Preparing practical farming advice...'}
                </span>
              </div>
            </div>
          )}

          {error && (
            <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-red-800">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {audio.error && (
            <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-2.5 flex items-start gap-2 text-xs text-amber-900">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{audio.error}</span>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Bottom Text Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendQuestion(input);
          }}
          className="p-3 sm:p-4 border-t border-[#E1E8DF] bg-[#FAFBF9] flex items-center gap-2.5"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              lang === 'te'
                ? 'తెలుగులో లేదా ఇంగ్లీషులో ప్రశ్న రాయండి...'
                : lang === 'en'
                  ? 'Type your crop, weather, or fertilizer question...'
                  : 'ప్రశ్న రాయండి · Type your question...'
            }
            className="flex-1 min-h-[48px] px-4 rounded-xl bg-white border border-[#D4DFD1] text-sm text-[#0F241B] placeholder:text-[#73877C] focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
          />
          <button
            type="submit"
            disabled={!input.trim() || isSending}
            aria-label="Send question"
            className="min-h-[48px] min-w-[48px] px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline text-sm">{lang === 'te' ? 'పంపు' : 'Ask'}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
