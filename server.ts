import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const isProd = process.env.NODE_ENV === 'production';

function getAI(apiVersion?: string): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured. Please check Settings > Secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    ...(apiVersion ? { apiVersion } : {}),
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function formatGeminiError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes('GEMINI_API_KEY is not configured')) {
    return { status: 500, message: raw };
  }
  if (raw.includes('403') || raw.includes('PERMISSION_DENIED') || raw.includes('API_KEY_INVALID')) {
    return {
      status: 403,
      message: 'Gemini API key error. Please verify your API key in Settings > Secrets.',
    };
  }
  if (raw.includes('429') || raw.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      message: 'Rate limit reached. Please wait a moment and try again.',
    };
  }
  return { status: 500, message: raw || 'Unexpected AI service error.' };
}

async function withRetry<T>(fn: () => Promise<T>, retries = 2): Promise<T> {
  let lastErr: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      const msg = err instanceof Error ? err.message : String(err);
      const retryable = msg.includes('503') || msg.includes('500') || msg.includes('DEADLINE_EXCEEDED');
      if (!retryable || attempt === retries) {
        throw err;
      }
      await new Promise((r) => setTimeout(r, 400 * (attempt + 1)));
    }
  }
  throw lastErr;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '18mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  // 1. Telugu Voice & Chat AI Advisor
  app.post('/api/advisor', async (req: Request, res: Response) => {
    try {
      const { message, history = [], district = 'Warangal, Telangana' } = req.body ?? {};
      if (!message || typeof message !== 'string' || !message.trim()) {
        res.status(400).json({ error: 'Please provide a farming question.' });
        return;
      }

      const ai = getAI();
      const recentContext = Array.isArray(history)
        ? history
            .slice(-6)
            .map((h: { role?: string; text?: string }) => `${h.role === 'user' ? 'Farmer' : 'Advisor'}: ${h.text ?? ''}`)
            .join('\n')
        : '';

      const prompt = [
        `Farmer District/Region: ${district}`,
        recentContext ? `Recent conversation:\n${recentContext}` : '',
        `Farmer's current question: ${message.trim()}`,
      ]
        .filter(Boolean)
        .join('\n\n');

      const response = await withRetry(() =>
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: prompt,
          config: {
            systemInstruction:
              'You are KISAN-AGRO-AI, a warm, empathetic, practical agricultural advisor helping rural Indian farmers in Telangana and Andhra Pradesh. Give simple, actionable, low-cost advice in plain everyday Telugu (using respectful village-friendly Telugu like "రైతు సోదరా") AND simple plain English. Prioritize organic/low-cost remedies first, mention Indian market estimates in ₹ when relevant, and keep each answer concise (3-5 short clear sentences) so it sounds natural when spoken aloud.',
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                replyTe: {
                  type: Type.STRING,
                  description: 'Warm, simple, actionable farming advice in natural spoken Telugu.',
                },
                replyEn: {
                  type: Type.STRING,
                  description: 'Matching simple, clear farming advice in plain English.',
                },
                quickTipTe: {
                  type: Type.STRING,
                  description: 'One short 1-sentence low-cost action takeaway in Telugu.',
                },
                quickTipEn: {
                  type: Type.STRING,
                  description: 'One short 1-sentence low-cost action takeaway in English.',
                },
              },
              required: ['replyTe', 'replyEn', 'quickTipTe', 'quickTipEn'],
            },
          },
        })
      );

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json(parsed);
    } catch (err) {
      const { status, message } = formatGeminiError(err);
      res.status(status).json({ error: message });
    }
  });

  // 2. Leaf Disease Doctor (Multimodal Vision)
  app.post('/api/leaf-doctor', async (req: Request, res: Response) => {
    try {
      const { imageBase64, mimeType = 'image/jpeg', cropHint = 'Auto-detect', district = 'Warangal, Telangana' } =
        req.body ?? {};
      if (!imageBase64 || typeof imageBase64 !== 'string') {
        res.status(400).json({ error: 'Please upload or capture a leaf photo.' });
        return;
      }

      const ai = getAI();
      const imagePart = {
        inlineData: {
          mimeType,
          data: imageBase64,
        },
      };

      const textPart = {
        text: `Analyze this plant leaf photo from a farm in ${district}. Crop hint from farmer: ${cropHint}.
Identify the crop, diagnose any leaf disease/pest damage (or confirm healthy), rate severity (Healthy, Low, Medium, High), and provide:
1) 2 practical low-cost Natural/Organic Remedies (e.g., Neem oil 1500 ppm, sour buttermilk spray, trichoderma, garlic-chilli extract) with step-by-step dosage.
2) 2 effective Indian-market Chemical Pesticides/Fungicides with dosage per liter of water and realistic estimated Indian market price in ₹ (e.g. "₹280 – ₹360 / 250g").
3) Short preventive guidance for next 2 weeks.
Write both natural farmer-friendly Telugu AND clear plain English for every field.`,
      };

      const response = await withRetry(() =>
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: { parts: [imagePart, textPart] },
          config: {
            systemInstruction:
              'You are an expert Indian plant pathologist helping rural farmers. Be accurate, practical, safety-conscious, and use clear everyday Telugu and English.',
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                cropTe: { type: Type.STRING },
                cropEn: { type: Type.STRING },
                diseaseTe: { type: Type.STRING },
                diseaseEn: { type: Type.STRING },
                severity: {
                  type: Type.STRING,
                  description: 'One of: Healthy, Low, Medium, High',
                },
                severityTe: { type: Type.STRING },
                severityEn: { type: Type.STRING },
                summaryTe: { type: Type.STRING },
                summaryEn: { type: Type.STRING },
                organicRemedies: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      titleTe: { type: Type.STRING },
                      titleEn: { type: Type.STRING },
                      stepsTe: { type: Type.STRING },
                      stepsEn: { type: Type.STRING },
                      costInr: { type: Type.STRING },
                    },
                    required: ['titleTe', 'titleEn', 'stepsTe', 'stepsEn', 'costInr'],
                  },
                },
                chemicalTreatments: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      nameTe: { type: Type.STRING },
                      nameEn: { type: Type.STRING },
                      dosageTe: { type: Type.STRING },
                      dosageEn: { type: Type.STRING },
                      priceInr: { type: Type.STRING },
                      safetyTe: { type: Type.STRING },
                      safetyEn: { type: Type.STRING },
                    },
                    required: ['nameTe', 'nameEn', 'dosageTe', 'dosageEn', 'priceInr', 'safetyTe', 'safetyEn'],
                  },
                },
                preventionTe: { type: Type.STRING },
                preventionEn: { type: Type.STRING },
              },
              required: [
                'cropTe',
                'cropEn',
                'diseaseTe',
                'diseaseEn',
                'severity',
                'severityTe',
                'severityEn',
                'summaryTe',
                'summaryEn',
                'organicRemedies',
                'chemicalTreatments',
                'preventionTe',
                'preventionEn',
              ],
            },
          },
        })
      );

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json(parsed);
    } catch (err) {
      const { status, message } = formatGeminiError(err);
      res.status(status).json({ error: message });
    }
  });

  // 3. Soil Test & Crop Suitability Analyzer (Multimodal Vision)
  app.post('/api/soil-test', async (req: Request, res: Response) => {
    try {
      const {
        imageBase64,
        mimeType = 'image/jpeg',
        district = 'Warangal, Telangana',
        season = 'Kharif',
        waterSource = 'Borewell',
      } = req.body ?? {};
      if (!imageBase64 || typeof imageBase64 !== 'string') {
        res.status(400).json({ error: 'Please upload or capture a topsoil photo.' });
        return;
      }

      const ai = getAI();
      const imagePart = {
        inlineData: {
          mimeType,
          data: imageBase64,
        },
      };

      const textPart = {
        text: `Analyze this topsoil photo from ${district} for the ${season} season with ${waterSource} irrigation.
Identify the Indian soil type (e.g., Red Sandy Loam, Black Cotton Soil, Alluvial Loam, Clay Loam), estimate pH range, drainage quality, organic matter level, and recommend:
1) Exactly the Top 4 most profitable suitable crops for this soil & district, with realistic expected net profit per acre in ₹ (e.g. "₹45,000 – ₹62,000"), duration in days, and clear localized reason.
2) 3 practical stage-wise fertilizer tips (basal organic + NPK balance).
3) Best irrigation method & watering interval.
Provide natural Telugu and simple English for all descriptive fields.`,
      };

      const response = await withRetry(() =>
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: { parts: [imagePart, textPart] },
          config: {
            systemInstruction:
              'You are a senior Indian soil scientist and Krishi Vigyan Kendra agronomist advising farmers in Telangana and Andhra Pradesh. Provide grounded, realistic crop profitability figures in Indian Rupees (₹) and easy-to-follow Telugu and English advice.',
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                soilTypeTe: { type: Type.STRING },
                soilTypeEn: { type: Type.STRING },
                phEstimate: { type: Type.STRING },
                drainageTe: { type: Type.STRING },
                drainageEn: { type: Type.STRING },
                organicMatterTe: { type: Type.STRING },
                organicMatterEn: { type: Type.STRING },
                summaryTe: { type: Type.STRING },
                summaryEn: { type: Type.STRING },
                topCrops: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      cropTe: { type: Type.STRING },
                      cropEn: { type: Type.STRING },
                      expectedProfitPerAcreInr: { type: Type.STRING },
                      durationDays: { type: Type.STRING },
                      reasonTe: { type: Type.STRING },
                      reasonEn: { type: Type.STRING },
                    },
                    required: [
                      'cropTe',
                      'cropEn',
                      'expectedProfitPerAcreInr',
                      'durationDays',
                      'reasonTe',
                      'reasonEn',
                    ],
                  },
                },
                fertilizerTips: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      stageTe: { type: Type.STRING },
                      stageEn: { type: Type.STRING },
                      adviceTe: { type: Type.STRING },
                      adviceEn: { type: Type.STRING },
                    },
                    required: ['stageTe', 'stageEn', 'adviceTe', 'adviceEn'],
                  },
                },
                irrigationTe: { type: Type.STRING },
                irrigationEn: { type: Type.STRING },
              },
              required: [
                'soilTypeTe',
                'soilTypeEn',
                'phEstimate',
                'drainageTe',
                'drainageEn',
                'organicMatterTe',
                'organicMatterEn',
                'summaryTe',
                'summaryEn',
                'topCrops',
                'fertilizerTips',
                'irrigationTe',
                'irrigationEn',
              ],
            },
          },
        })
      );

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json(parsed);
    } catch (err) {
      const { status, message } = formatGeminiError(err);
      res.status(status).json({ error: message });
    }
  });

  // 4. Farm Crop & Profit History AI Rotation Advisor
  app.post('/api/ledger-advisor', async (req: Request, res: Response) => {
    try {
      const { records = [], district = 'Warangal, Telangana' } = req.body ?? {};
      if (!Array.isArray(records) || records.length === 0) {
        res.status(400).json({ error: 'Please add at least one crop season record first.' });
        return;
      }

      const ai = getAI();
      const summaryLines = records
        .map(
          (r: {
            season: string;
            crop: string;
            disease: string;
            cost: number;
            revenue: number;
          }) =>
            `- ${r.season}: Crop=${r.crop}, Disease=${r.disease || 'None'}, Cost=₹${r.cost}, Revenue=₹${r.revenue}, NetProfit=₹${r.revenue - r.cost}`
        )
        .join('\n');

      const response = await withRetry(() =>
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: `Farmer District: ${district}\nMulti-year seasonal ledger:\n${summaryLines}\n\nAnalyze repeating diseases/pests, investment-to-profit ratios, soil nutrient exhaustion, and recommend the optimal next season crop rotation + intercropping plan to break pest cycles and maximize net profit in ₹.`,
          config: {
            systemInstruction:
              'You are an experienced Indian farm economics and crop rotation specialist. Give empathetic, practical, high-profit rotation advice in natural Telugu and simple English.',
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                headlineTe: { type: Type.STRING },
                headlineEn: { type: Type.STRING },
                diseasePatternTe: { type: Type.STRING },
                diseasePatternEn: { type: Type.STRING },
                profitInsightTe: { type: Type.STRING },
                profitInsightEn: { type: Type.STRING },
                recommendedNextCropTe: { type: Type.STRING },
                recommendedNextCropEn: { type: Type.STRING },
                intercropIdeaTe: { type: Type.STRING },
                intercropIdeaEn: { type: Type.STRING },
                expectedMarginLiftTe: { type: Type.STRING },
                expectedMarginLiftEn: { type: Type.STRING },
                actionSteps: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      stepTe: { type: Type.STRING },
                      stepEn: { type: Type.STRING },
                    },
                    required: ['stepTe', 'stepEn'],
                  },
                },
              },
              required: [
                'headlineTe',
                'headlineEn',
                'diseasePatternTe',
                'diseasePatternEn',
                'profitInsightTe',
                'profitInsightEn',
                'recommendedNextCropTe',
                'recommendedNextCropEn',
                'intercropIdeaTe',
                'intercropIdeaEn',
                'expectedMarginLiftTe',
                'expectedMarginLiftEn',
                'actionSteps',
              ],
            },
          },
        })
      );

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json(parsed);
    } catch (err) {
      const { status, message } = formatGeminiError(err);
      res.status(status).json({ error: message });
    }
  });

  // 5. Gemini Text-to-Speech (Telugu & English WAV via gemini-3.8-flash-lite-tts)
  app.post('/api/tts', async (req: Request, res: Response) => {
    try {
      const { text, lang = 'te' } = req.body ?? {};
      if (!text || typeof text !== 'string' || !text.trim()) {
        res.status(400).json({ error: 'Text is required for audio playback.' });
        return;
      }

      const ai = getAI('v1beta');
      const clippedText = text.trim().slice(0, 1200);
      const stylePrompt =
        lang === 'te'
          ? 'Warm, clear, respectful Telugu rural agricultural radio advisor speaking slowly and clearly'
          : 'Warm, clear, friendly Indian agricultural advisor speaking slowly and clearly in English';

      const response = await withRetry(() =>
        ai.models.generateContent({
          model: 'gemini-3.8-flash-lite-tts',
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: clippedText,
                  speechMetadata: {
                    style: stylePrompt,
                  },
                },
              ],
            },
          ],
          config: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: 'Kore' },
              },
            },
          },
        })
      );

      const inlineData = response.candidates?.[0]?.content?.parts?.[0]?.inlineData;
      const base64Audio = inlineData?.data;
      if (!base64Audio) {
        res.status(502).json({ error: 'No audio returned from speech synthesizer.' });
        return;
      }

      res.json({
        audioBase64: base64Audio,
        mimeType: inlineData?.mimeType || 'audio/wav',
      });
    } catch (err) {
      const { status, message } = formatGeminiError(err);
      res.status(status).json({ error: message });
    }
  });

  // 6. Gemini Audio Transcription (Telugu & English via gemini-3.5-transcribe)
  app.post('/api/transcribe', async (req: Request, res: Response) => {
    try {
      const { audioBase64, mimeType = 'audio/webm', langMode = 'both' } = req.body ?? {};
      if (!audioBase64 || typeof audioBase64 !== 'string') {
        res.status(400).json({ error: 'No audio recording provided.' });
        return;
      }

      const ai = getAI('v1beta');
      const langHint =
        langMode === 'te'
          ? 'The speaker is speaking Telugu about Indian farming. Transcribe accurately in Telugu script.'
          : langMode === 'en'
            ? 'The speaker is speaking English about Indian farming. Transcribe accurately in English.'
            : 'The speaker may speak Telugu, English, or Telugu-English mixed farming terms. Transcribe accurately in the exact language spoken.';

      const response = await withRetry(() =>
        ai.models.generateContent({
          model: 'gemini-3.5-transcribe',
          contents: {
            parts: [
              {
                inlineData: {
                  mimeType,
                  data: audioBase64,
                },
              },
              {
                text: `${langHint} Return ONLY the spoken transcript text with no extra commentary.`,
              },
            ],
          },
        })
      );

      const transcript = (response.text ?? '').trim();
      res.json({ transcript });
    } catch (err) {
      const { status, message } = formatGeminiError(err);
      res.status(status).json({ error: message });
    }
  });

  if (isProd) {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`KISAN-AGRO-AI server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
