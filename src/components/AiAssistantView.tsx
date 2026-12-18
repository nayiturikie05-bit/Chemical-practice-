import { useEffect, useRef, useState } from 'react';
import {
  ImagePlus,
  Loader2,
  Send,
  ShieldAlert,
  Sparkles,
  Wand2,
} from 'lucide-react';
import type { LanguageCode } from '../types/chemistry.ts';

interface AiAssistantViewProps {
  lang: LanguageCode;
  initialPrompt?: string | null;
  onConsumeInitialPrompt?: () => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

interface LabelAnalysisResult {
  identifiedName: string;
  formula: string;
  casNumber: string;
  ghsHazards: string[];
  ppeRequired: string[];
  storageGuidance: string;
  safetySummary: string;
  educationalNote: string;
  refusedForSafety: boolean;
}

interface GeneratedExercise {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  safetyTakeaway: string;
}

export function AiAssistantView({
  lang,
  initialPrompt,
  onConsumeInitialPrompt,
}: AiAssistantViewProps) {
  const [activeTab, setActiveTab] = useState<'chat' | 'label' | 'exercise'>('chat');
  const [assistMode, setAssistMode] = useState<string>('general');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      role: 'assistant',
      content:
        'Welcome to the CHEMICAL PRACTICE PRO AI Assistant. Ask me to explain chemistry concepts, interpret Safety Data Sheets (SDS), walk through molarity or stoichiometry calculations, explain laboratory glassware, or recommend safe training modules.\n\nSafety Note: I cannot provide instructions for synthesizing dangerous, explosive, or toxic substances.',
    },
  ]);
  const [input, setInput] = useState('');
  const [loadingChat, setLoadingChat] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);

  // Image Label Scanner state
  const [previewDataUrl, setPreviewDataUrl] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [imageMime, setImageMime] = useState<string>('image/jpeg');
  const [imageQuestion, setImageQuestion] = useState('');
  const [analyzingImage, setAnalyzingImage] = useState(false);
  const [imageError, setImageError] = useState<string | null>(null);
  const [labelResult, setLabelResult] = useState<LabelAnalysisResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // AI Exercise Generator state
  const [exTopic, setExTopic] = useState('Acid-Base Neutralization & Dilution');
  const [exLevel, setExLevel] = useState<number>(2);
  const [generatingEx, setGeneratingEx] = useState(false);
  const [exError, setExError] = useState<string | null>(null);
  const [exercise, setExercise] = useState<GeneratedExercise | null>(null);
  const [pickedOption, setPickedOption] = useState<number | null>(null);

  useEffect(() => {
    if (initialPrompt) {
      setActiveTab('chat');
      setInput(initialPrompt);
      onConsumeInitialPrompt?.();
    }
  }, [initialPrompt, onConsumeInitialPrompt]);

  const sendMessage = async (textToSend?: string) => {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed || loadingChat) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    if (!textToSend) setInput('');
    setLoadingChat(true);
    setChatError(null);

    try {
      const resp = await fetch('/api/ai/assist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          mode: assistMode,
          language: lang,
          history: messages.slice(-6).map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setChatError(data.error || 'AI Assistant could not respond.');
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: 'assistant',
            content: data.reply,
          },
        ]);
      }
    } catch {
      setChatError('Unable to reach the server. Please try again.');
    } finally {
      setLoadingChat(false);
    }
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      setImageError('Please select a PNG, JPEG, or WebP image.');
      return;
    }
    if (file.size > 4.5 * 1024 * 1024) {
      setImageError('Please select an image smaller than 4.5 MB.');
      return;
    }
    setImageError(null);
    setLabelResult(null);
    setImageMime(file.type);
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      setPreviewDataUrl(dataUrl);
      const commaIdx = dataUrl.indexOf(',');
      setImageBase64(commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : dataUrl);
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyzeImage = async () => {
    if (!imageBase64 || analyzingImage) return;
    setAnalyzingImage(true);
    setImageError(null);
    try {
      const resp = await fetch('/api/ai/analyze-label', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64,
          mimeType: imageMime,
          question: imageQuestion,
          language: lang,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setImageError(data.error || 'Image analysis failed.');
      } else {
        setLabelResult(data.analysis);
      }
    } catch {
      setImageError('Network error while analyzing label image.');
    } finally {
      setAnalyzingImage(false);
    }
  };

  const handleGenerateExercise = async (e: React.FormEvent) => {
    e.preventDefault();
    setGeneratingEx(true);
    setExError(null);
    setPickedOption(null);
    try {
      const resp = await fetch('/api/ai/generate-exercise', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: exTopic,
          level: exLevel,
          language: lang,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setExError(data.error || 'Could not generate exercise.');
      } else {
        setExercise(data.exercise);
      }
    } catch {
      setExError('Network error while generating exercise.');
    } finally {
      setGeneratingEx(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0B1F3A]">AI Chemistry Assistant</h1>
          <p className="text-sm text-slate-600 mt-1">
            Interactive chemistry tutoring, Safety Data Sheet interpretation, chemical label recognition, and adaptive exercise generation.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 self-start">
          {[
            { id: 'chat', label: 'Chemistry Tutor & SDS' },
            { id: 'label', label: 'Label Image Scanner' },
            { id: 'exercise', label: 'Exercise Generator' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === tab.id ? 'bg-white text-[#0B1F3A] shadow-xs' : 'text-slate-600 hover:text-[#0B1F3A]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Mandatory Safety Policy Banner */}
      <div className="bg-amber-50/70 border border-amber-200 rounded-lg p-3.5 flex items-start gap-3 text-xs text-amber-950">
        <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
        <span>
          <strong>Chemical Safety Guardrail:</strong> The assistant refuses synthesis instructions for dangerous substances, explosives, or toxic agents, and prioritizes hazard prevention, SDS clarity, and qualified laboratory supervision.
        </span>
      </div>

      {activeTab === 'chat' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Quick Modes & Starter Prompts */}
          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#0B1F3A] mb-1.5">
                Assistant Focus Mode
              </label>
              <select
                value={assistMode}
                onChange={(e) => setAssistMode(e.target.value)}
                className="w-full px-3 py-2 text-xs font-medium border border-slate-300 rounded-lg bg-white"
              >
                <option value="general">General Chemistry &amp; Concepts</option>
                <option value="sds">Safety Data Sheet &amp; GHS Hazards</option>
                <option value="calculation">Molarity, Dilution &amp; Stoichiometry</option>
                <option value="equipment">Laboratory Equipment &amp; Calibration</option>
                <option value="recommend">Learning Path Recommendations</option>
              </select>
            </div>

            <div className="space-y-2 border-t border-slate-200 pt-4">
              <div className="text-xs font-bold text-[#0B1F3A]">Sample Educational Prompts</div>
              {[
                'Explain why we always add concentrated sulfuric acid to water (AAA rule) and never water to acid.',
                'Interpret GHS05 and GHS09 hazards for Sodium Hypochlorite and why it must never touch acid.',
                'Walk me through preparing 250 mL of 0.15 M NaOH from solid pellets (M = 40.00 g/mol).',
                'How do I calibrate a benchtop pH meter using pH 4.01, 7.00, and 10.01 buffers?',
              ].map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="w-full text-left p-2.5 rounded-lg border border-slate-200 hover:border-[#059669] hover:bg-emerald-50/40 text-xs text-slate-700 transition-colors cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Workspace */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl flex flex-col h-[560px]">
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-xl px-4 py-3 text-sm whitespace-pre-wrap leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-[#0B1F3A] text-white'
                        : 'bg-slate-50 border border-slate-200 text-slate-800'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {loadingChat && (
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Loader2 className="w-4 h-4 animate-spin text-[#059669]" />
                  <span>Preparing verified chemistry guidance...</span>
                </div>
              )}
              {chatError && (
                <div className="bg-rose-50 border border-rose-200 text-rose-800 rounded-lg p-3 text-xs">
                  {chatError}
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="border-t border-slate-200 p-4 flex items-center gap-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a chemistry, calculation, equipment, or SDS question..."
                className="flex-1 px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#059669]"
              />
              <button
                type="submit"
                disabled={loadingChat || !input.trim()}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#059669] hover:bg-[#047857] disabled:bg-slate-300 text-white text-sm font-semibold cursor-pointer whitespace-nowrap"
              >
                <Send className="w-4 h-4" />
                <span>Ask</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {activeTab === 'label' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#0B1F3A]">
              Permitted Chemical Label &amp; GHS Image Analysis
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Upload a photograph of a chemical reagent bottle label, GHS hazard diamond, or laboratory equipment to identify its chemical name, CAS number, PPE, and storage guidance.
            </p>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleImageSelect}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full py-8 px-4 border border-dashed border-slate-300 hover:border-[#059669] rounded-xl bg-slate-50 flex flex-col items-center justify-center gap-2 text-xs text-slate-600 cursor-pointer"
            >
              <ImagePlus className="w-6 h-6 text-[#059669]" />
              <span className="font-semibold text-[#0B1F3A]">Select PNG, JPEG, or WebP Label Image</span>
              <span>Maximum file size: 4.5 MB</span>
            </button>

            {previewDataUrl && (
              <div className="border border-slate-200 rounded-lg overflow-hidden bg-slate-100">
                <img
                  src={previewDataUrl}
                  alt="Uploaded chemical label preview"
                  className="w-full max-h-56 object-contain"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Optional Safety Question
              </label>
              <input
                type="text"
                value={imageQuestion}
                onChange={(e) => setImageQuestion(e.target.value)}
                placeholder="e.g., What PPE and storage cabinet does this label require?"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
              />
            </div>

            <button
              type="button"
              disabled={!imageBase64 || analyzingImage}
              onClick={handleAnalyzeImage}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#059669] hover:bg-[#047857] disabled:bg-slate-300 text-white text-sm font-semibold cursor-pointer"
            >
              {analyzingImage ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Analyzing Label...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Identify Chemical &amp; Safety Info</span>
                </>
              )}
            </button>

            {imageError && (
              <div className="text-xs text-rose-800 bg-rose-50 border border-rose-200 rounded-lg p-3">
                {imageError}
              </div>
            )}
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#0B1F3A]">Structured Safety Analysis Output</h2>
            {!labelResult ? (
              <div className="py-16 text-center text-sm text-slate-500">
                Upload a permitted chemical label or GHS pictogram and run analysis to view identified chemical identifiers, PPE, and storage guidance.
              </div>
            ) : (
              <div className="space-y-4">
                <div className="border-b border-slate-200 pb-3">
                  <div className="text-xs font-mono text-slate-500">
                    CAS {labelResult.casNumber} · {labelResult.formula}
                  </div>
                  <h3 className="text-xl font-bold text-[#0B1F3A] mt-0.5">
                    {labelResult.identifiedName}
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="border border-slate-200 rounded-lg p-3 space-y-1">
                    <div className="font-bold text-[#0B1F3A]">GHS Hazards</div>
                    <ul className="text-slate-700 space-y-1">
                      {labelResult.ghsHazards.map((g) => (
                        <li key={g}>• {g}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="border border-slate-200 rounded-lg p-3 space-y-1">
                    <div className="font-bold text-[#0B1F3A]">Required PPE</div>
                    <ul className="text-slate-700 space-y-1">
                      {labelResult.ppeRequired.map((p) => (
                        <li key={p}>• {p}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="border border-slate-200 rounded-lg p-3 text-xs space-y-1">
                  <div className="font-bold text-[#0B1F3A]">Storage Guidance</div>
                  <p className="text-slate-700">{labelResult.storageGuidance}</p>
                </div>
                <div className="border border-slate-200 rounded-lg p-3 text-xs space-y-1">
                  <div className="font-bold text-[#0B1F3A]">Safety Summary &amp; Educational Note</div>
                  <p className="text-slate-700">{labelResult.safetySummary}</p>
                  <p className="text-slate-600 pt-1">{labelResult.educationalNote}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'exercise' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleGenerateExercise}
            className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4"
          >
            <div className="flex items-center gap-2">
              <Wand2 className="w-5 h-5 text-[#059669]" />
              <h2 className="text-lg font-bold text-[#0B1F3A]">Generate Practice Exercise</h2>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Chemistry Topic</label>
              <input
                type="text"
                required
                value={exTopic}
                onChange={(e) => setExTopic(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Training Level (1–6)
              </label>
              <select
                value={exLevel}
                onChange={(e) => setExLevel(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
              >
                <option value={1}>Level 1: Basic Chemistry</option>
                <option value={2}>Level 2: Chemical Products &amp; Properties</option>
                <option value={3}>Level 3: Laboratory Fundamentals</option>
                <option value={4}>Level 4: Chemical Safety &amp; Industrial</option>
                <option value={5}>Level 5: Quality Control &amp; Environmental</option>
                <option value={6}>Level 6: Advanced Professional</option>
              </select>
            </div>
            <button
              type="submit"
              disabled={generatingEx}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#059669] hover:bg-[#047857] disabled:bg-slate-300 text-white text-sm font-semibold cursor-pointer"
            >
              {generatingEx ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Generating Question...</span>
                </>
              ) : (
                <span>Generate Adaptive Exercise</span>
              )}
            </button>
            {exError && (
              <div className="text-xs text-rose-800 bg-rose-50 border border-rose-200 rounded-lg p-3">
                {exError}
              </div>
            )}
          </form>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#0B1F3A]">Generated Exercise</h2>
            {!exercise ? (
              <div className="py-12 text-center text-sm text-slate-500">
                Choose a chemistry topic and training level on the left to generate a custom practice problem with safety feedback.
              </div>
            ) : (
              <div className="space-y-4">
                <div className="text-base font-semibold text-[#0B1F3A]">{exercise.question}</div>
                <div className="space-y-2">
                  {exercise.options.map((opt, idx) => {
                    const answered = pickedOption !== null;
                    let cls = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800';
                    if (answered && idx === exercise.correctIndex) {
                      cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                    } else if (answered && idx === pickedOption) {
                      cls = 'border-rose-400 bg-rose-50 text-rose-900';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setPickedOption(idx)}
                        className={`w-full text-left px-4 py-2.5 rounded-lg border text-sm transition-colors cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {pickedOption !== null && (
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-1.5 text-xs">
                    <div className="font-bold text-[#0B1F3A]">
                      {pickedOption === exercise.correctIndex ? 'Correct Answer' : 'Review Explanation'}
                    </div>
                    <p className="text-slate-700">{exercise.explanation}</p>
                    <p className="text-emerald-800 font-medium pt-1">
                      Safety Takeaway: {exercise.safetyTakeaway}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
