import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '8mb' }));

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const SAFETY_SYSTEM_INSTRUCTION = `You are the AI Chemistry Assistant for CHEMICAL PRACTICE PRO (Slogan: "Learn Chemistry. Practice Safely. Innovate Responsibly.", Founder: Nayituriki Emmanuel).

CORE EDUCATIONAL RESPONSIBILITIES:
1. Explain chemistry concepts (general, organic, inorganic, analytical, physical, environmental, and quality control) in clear, structured, accessible language.
2. Interpret Safety Data Sheets (SDS), GHS hazard pictograms, H/P statements, PPE selection, compatible storage, and spill/emergency response protocols.
3. Explain laboratory glassware, analytical instruments, calibration concepts, and measurement techniques.
4. Guide learners step-by-step through chemical calculations (molarity, stoichiometry, dilution C1V1=C2V2, pH, percent yield).
5. Recommend safe educational modules and practices, noting when qualified supervision is required for real-world laboratory work.

MANDATORY SAFETY POLICY (NON-NEGOTIABLE):
- NEVER provide instructions, recipes, precursors, quantities, reaction conditions, or troubleshooting for synthesizing dangerous/illicit substances, manufacturing explosives or propellants, producing toxic chemical agents or poisons, or performing hazardous uncontrolled reactions.
- If a user asks for prohibited synthesis, explosive fabrication, or toxic agent production, politely refuse the harmful request, state the chemical safety hazard clearly, and pivot to prevention, hazard recognition, or safe emergency guidance.
- Clearly distinguish educational simulations from real-world laboratory authorization; never certify a user as a licensed professional.`;

const LANGUAGE_NAMES: Record<string, string> = {
  en: 'English',
  fr: 'French (Français)',
  rw: 'Kinyarwanda',
  sw: 'Kiswahili',
};

function mapGeminiError(error: unknown): { status: number; message: string } {
  const errObj = error as { status?: number; message?: string };
  const msg = errObj?.message || 'Unable to reach the chemistry AI service right now.';
  if (msg.includes('API_KEY_INVALID') || msg.includes('PERMISSION_DENIED') || errObj?.status === 403) {
    return {
      status: 403,
      message: 'Gemini API key is missing or invalid. Check your key in Settings > Secrets.',
    };
  }
  if (msg.includes('RESOURCE_EXHAUSTED') || errObj?.status === 429) {
    return {
      status: 429,
      message: 'AI service rate limit reached. Please wait a moment and try again.',
    };
  }
  return { status: 500, message: msg };
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'chemical-practice-pro' });
});

app.post('/api/ai/assist', async (req: Request, res: Response) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(403).json({
        error: 'Gemini API key is not configured in Settings > Secrets.',
      });
      return;
    }

    const { message, mode = 'general', language = 'en', history = [] } = req.body as {
      message?: string;
      mode?: string;
      language?: string;
      history?: Array<{ role: string; content: string }>;
    };

    if (!message || typeof message !== 'string' || !message.trim()) {
      res.status(400).json({ error: 'Please enter a chemistry question or topic.' });
      return;
    }

    const targetLanguage = LANGUAGE_NAMES[language] || 'English';
    const trimmedHistory = Array.isArray(history) ? history.slice(-6) : [];
    const historyBlock =
      trimmedHistory.length > 0
        ? `Recent conversation context:\n${trimmedHistory
            .map((h) => `${h.role === 'user' ? 'Learner' : 'Assistant'}: ${String(h.content).slice(0, 600)}`)
            .join('\n')}\n\n`
        : '';

    const prompt = `${historyBlock}Focus mode: ${mode}.
Preferred response language: ${targetLanguage} (keep standard IUPAC chemical names, formulas, and CAS numbers intact).
Learner request: ${message.trim().slice(0, 2500)}

Provide a clear, accurate, safety-first educational answer with bullet points where helpful, under 350 words unless a detailed calculation breakdown requires slightly more.`;

    const interaction = await ai.interactions.create({
      model: 'gemini-4-hydrogen',
      input: prompt,
      system_instruction: SAFETY_SYSTEM_INSTRUCTION,
      generation_config: { thinking_level: 'low' },
      store: false,
    });

    const reply = interaction.output_text?.trim();
    if (!reply) {
      res.status(502).json({ error: 'The assistant returned an empty response. Please try again.' });
      return;
    }

    res.json({ reply });
  } catch (error) {
    console.error('AI assist error:', error);
    const mapped = mapGeminiError(error);
    res.status(mapped.status).json({ error: mapped.message });
  }
});

app.post('/api/ai/analyze-label', async (req: Request, res: Response) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(403).json({
        error: 'Gemini API key is not configured in Settings > Secrets.',
      });
      return;
    }

    const { imageBase64, mimeType, question = '', language = 'en' } = req.body as {
      imageBase64?: string;
      mimeType?: string;
      question?: string;
      language?: string;
    };

    const allowedMimes = new Set(['image/png', 'image/jpeg', 'image/webp']);
    if (!imageBase64 || typeof imageBase64 !== 'string' || !mimeType || !allowedMimes.has(mimeType)) {
      res.status(400).json({ error: 'Please upload a valid PNG, JPEG, or WebP label image.' });
      return;
    }

    if (imageBase64.length > 7_000_000) {
      res.status(400).json({ error: 'Image is too large. Please upload an image under 5 MB.' });
      return;
    }

    const targetLanguage = LANGUAGE_NAMES[language] || 'English';

    const interaction = await ai.interactions.create({
      model: 'gemini-4-hydrogen',
      system_instruction: SAFETY_SYSTEM_INSTRUCTION,
      input: [
        {
          type: 'image',
          mime_type: mimeType as 'image/png' | 'image/jpeg' | 'image/webp',
          data: imageBase64,
        },
        {
          type: 'text',
          text: `Inspect this chemical container label, GHS pictogram, or laboratory equipment image for educational safety identification. Respond in ${targetLanguage} (preserving IUPAC names, formulas, and CAS numbers). ${
            question ? `User note: ${question.slice(0, 400)}` : ''
          } Return strictly structured safety and educational information. Never provide synthesis steps.`,
        },
      ],
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            identifiedName: { type: 'string' },
            formula: { type: 'string' },
            casNumber: { type: 'string' },
            ghsHazards: { type: 'array', items: { type: 'string' } },
            ppeRequired: { type: 'array', items: { type: 'string' } },
            storageGuidance: { type: 'string' },
            safetySummary: { type: 'string' },
            educationalNote: { type: 'string' },
            refusedForSafety: { type: 'boolean' },
          },
          required: [
            'identifiedName',
            'formula',
            'casNumber',
            'ghsHazards',
            'ppeRequired',
            'storageGuidance',
            'safetySummary',
            'educationalNote',
            'refusedForSafety',
          ],
        },
      },
    });

    const raw = interaction.output_text?.trim();
    if (!raw) {
      res.status(502).json({ error: 'Could not interpret the uploaded image.' });
      return;
    }

    res.json({ analysis: JSON.parse(raw) });
  } catch (error) {
    console.error('Analyze label error:', error);
    const mapped = mapGeminiError(error);
    res.status(mapped.status).json({ error: mapped.message });
  }
});

app.post('/api/ai/generate-exercise', async (req: Request, res: Response) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(403).json({
        error: 'Gemini API key is not configured in Settings > Secrets.',
      });
      return;
    }

    const { topic = 'Acid-Base Equilibrium', level = 1, language = 'en' } = req.body as {
      topic?: string;
      level?: number;
      language?: string;
    };

    const targetLanguage = LANGUAGE_NAMES[language] || 'English';

    const interaction = await ai.interactions.create({
      model: 'gemini-4-hydrogen',
      system_instruction: SAFETY_SYSTEM_INSTRUCTION,
      input: `Generate 1 rigorous multiple-choice chemistry exercise for Training Level ${level} (1=Basic Chemistry, 6=Advanced Professional) on the topic "${String(topic).slice(0, 120)}". Write in ${targetLanguage}. Ensure options are unambiguous and include a practical laboratory safety takeaway.`,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            question: { type: 'string' },
            options: { type: 'array', items: { type: 'string' } },
            correctIndex: { type: 'integer' },
            explanation: { type: 'string' },
            safetyTakeaway: { type: 'string' },
          },
          required: ['question', 'options', 'correctIndex', 'explanation', 'safetyTakeaway'],
        },
      },
    });

    const raw = interaction.output_text?.trim();
    if (!raw) {
      res.status(502).json({ error: 'Unable to generate exercise right now.' });
      return;
    }

    res.json({ exercise: JSON.parse(raw) });
  } catch (error) {
    console.error('Generate exercise error:', error);
    const mapped = mapGeminiError(error);
    res.status(mapped.status).json({ error: mapped.message });
  }
});

app.post('/api/ai/translate', async (req: Request, res: Response) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(403).json({
        error: 'Gemini API key is not configured in Settings > Secrets.',
      });
      return;
    }

    const { text, targetLanguage = 'rw' } = req.body as {
      text?: string;
      targetLanguage?: string;
    };

    if (!text || typeof text !== 'string') {
      res.status(400).json({ error: 'Text is required for translation.' });
      return;
    }

    const langName = LANGUAGE_NAMES[targetLanguage] || 'Kinyarwanda';
    const interaction = await ai.interactions.create({
      model: 'gemini-4-hydrogen',
      system_instruction: SAFETY_SYSTEM_INSTRUCTION,
      input: `Translate this chemistry educational lesson cleanly into ${langName}. Preserve chemical symbols, formulas, CAS numbers, and SI units accurately:\n\n${text.slice(0, 3000)}`,
      generation_config: { thinking_level: 'low' },
      store: false,
    });

    const translated = interaction.output_text?.trim();
    if (!translated) {
      res.status(502).json({ error: 'Translation failed.' });
      return;
    }

    res.json({ translated });
  } catch (error) {
    console.error('Translate error:', error);
    const mapped = mapGeminiError(error);
    res.status(mapped.status).json({ error: mapped.message });
  }
});

async function startServer() {
  const httpServer = http.createServer(app);

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: { server: httpServer },
        hmr: { server: httpServer },
        watch: null,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`CHEMICAL PRACTICE PRO running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
