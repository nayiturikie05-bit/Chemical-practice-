import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Droplets,
  FlaskConical,
  RotateCcw,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import { LAB_EQUIPMENT_CATALOG } from '../data/safetyAndLabData.ts';
import type { LabEquipment, LabLogEntry } from '../types/chemistry.ts';

interface VirtualLabViewProps {
  labLogs: LabLogEntry[];
  onAddLabLog: (entry: Omit<LabLogEntry, 'id' | 'recordedAt'>) => void;
}

type AnalyteType = 'hcl' | 'acetic';
type IndicatorType = 'phenolphthalein' | 'methyl_orange';

function computeTitrationPh(analyte: AnalyteType, volumeNaohMl: number): number {
  const va = 25.0; // mL
  const ca = 0.1; // M
  const cb = 0.1; // M
  const vb = Math.max(0, Math.min(50, volumeNaohMl));
  const totalVol = va + vb;

  const molesAcid = va * ca; // mmol (2.5 mmol)
  const molesBase = vb * cb; // mmol

  if (analyte === 'hcl') {
    if (Math.abs(molesAcid - molesBase) < 1e-6) {
      return 7.0;
    }
    if (molesAcid > molesBase) {
      const hConc = (molesAcid - molesBase) / totalVol;
      return Math.max(0, Math.min(14, -Math.log10(hConc)));
    }
    const ohConc = (molesBase - molesAcid) / totalVol;
    const pOh = -Math.log10(ohConc);
    return Math.max(0, Math.min(14, 14 - pOh));
  } else {
    // Weak acid CH3COOH (pKa = 4.76) titrated with 0.100 M NaOH
    const pKa = 4.76;
    const ka = Math.pow(10, -pKa);
    if (vb === 0) {
      const hInit = Math.sqrt(ka * ca);
      return -Math.log10(hInit);
    }
    if (Math.abs(molesAcid - molesBase) < 1e-4) {
      const cSalt = molesAcid / totalVol;
      const kb = 1e-14 / ka;
      const ohEq = Math.sqrt(kb * cSalt);
      return 14 + Math.log10(ohEq);
    }
    if (molesBase < molesAcid) {
      const acidRem = molesAcid - molesBase;
      const conjBase = molesBase;
      return pKa + Math.log10(conjBase / acidRem);
    }
    const excessOh = (molesBase - molesAcid) / totalVol;
    return 14 + Math.log10(excessOh);
  }
}

function getIndicatorColor(indicator: IndicatorType, ph: number): { fill: string; label: string } {
  if (indicator === 'phenolphthalein') {
    if (ph < 8.2) return { fill: 'rgba(226, 232, 240, 0.55)', label: 'Colorless (Acidic / Neutral)' };
    if (ph <= 9.6) return { fill: 'rgba(244, 114, 182, 0.45)', label: 'Faint Persistent Pink (Endpoint)' };
    return { fill: 'rgba(219, 39, 119, 0.72)', label: 'Deep Magenta (Over-titrated)' };
  }
  if (ph < 3.1) return { fill: 'rgba(239, 68, 68, 0.65)', label: 'Red (Acidic)' };
  if (ph <= 4.4) return { fill: 'rgba(245, 158, 11, 0.65)', label: 'Orange Transition Zone' };
  return { fill: 'rgba(250, 204, 21, 0.65)', label: 'Yellow (Basic / Above Transition)' };
}

export function VirtualLabView({ labLogs, onAddLabLog }: VirtualLabViewProps) {
  const [subTab, setSubTab] = useState<'titration' | 'equipment'>('titration');
  const [analyte, setAnalyte] = useState<AnalyteType>('hcl');
  const [indicator, setIndicator] = useState<IndicatorType>('phenolphthalein');
  const [volumeAdded, setVolumeAdded] = useState<number>(0);
  const [ppeChecked, setPpeChecked] = useState({
    goggles: true,
    gloves: true,
    coat: true,
  });
  const [observationNote, setObservationNote] = useState('');
  const [logSavedFlash, setLogSavedFlash] = useState(false);

  const [selectedEquipment, setSelectedEquipment] = useState<LabEquipment>(LAB_EQUIPMENT_CATALOG[0]);

  const currentPh = useMemo(() => computeTitrationPh(analyte, volumeAdded), [analyte, volumeAdded]);
  const colorState = useMemo(() => getIndicatorColor(indicator, currentPh), [indicator, currentPh]);
  const allPpeVerified = ppeChecked.goggles && ppeChecked.gloves && ppeChecked.coat;

  // Build SVG titration curve path up to 50 mL (theoretical reference + live point)
  const curvePoints = useMemo(() => {
    const pts: string[] = [];
    for (let v = 0; v <= 50; v += 0.5) {
      const ph = computeTitrationPh(analyte, v);
      const x = 40 + (v / 50) * 320;
      const y = 190 - (ph / 14) * 160;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [analyte]);

  const liveX = 40 + (volumeAdded / 50) * 320;
  const liveY = 190 - (currentPh / 14) * 160;

  const handleSaveObservation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!allPpeVerified) return;
    onAddLabLog({
      experimentTitle:
        analyte === 'hcl'
          ? 'Strong Acid (0.100 M HCl) vs 0.100 M NaOH Titration'
          : 'Weak Acid (0.100 M CH3COOH) vs 0.100 M NaOH Titration',
      measuredValue: `V(NaOH) = ${volumeAdded.toFixed(2)} mL · pH ${currentPh.toFixed(2)}`,
      observation:
        observationNote.trim() ||
        `Indicator (${indicator.replace('_', ' ')}) showed ${colorState.label}.`,
      safetyVerified: true,
    });
    setObservationNote('');
    setLogSavedFlash(true);
    setTimeout(() => setLogSavedFlash(false), 2500);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0B1F3A]">
            Laboratory Practice Training &amp; Virtual Lab
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Safe simulated volumetric titration, real-time pH curves, glassware precision standards, and sample documentation.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 self-start">
          <button
            type="button"
            onClick={() => setSubTab('titration')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              subTab === 'titration' ? 'bg-white text-[#0B1F3A] shadow-xs' : 'text-slate-600 hover:text-[#0B1F3A]'
            }`}
          >
            Virtual Titration Bench
          </button>
          <button
            type="button"
            onClick={() => setSubTab('equipment')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              subTab === 'equipment' ? 'bg-white text-[#0B1F3A] shadow-xs' : 'text-slate-600 hover:text-[#0B1F3A]'
            }`}
          >
            Equipment &amp; Calibration
          </button>
        </div>
      </div>

      {subTab === 'titration' && (
        <div className="space-y-8">
          <div className="bg-amber-50/70 border border-amber-200 rounded-lg p-3.5 flex items-center gap-3 text-xs text-amber-950">
            <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0" />
            <span>
              <strong>Educational Simulation Notice:</strong> Virtual experiments teach stoichiometry, endpoint recognition, and safe observation habits. Physical acid-base work requires qualified instructor supervision.
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Interactive Apparatus & Live pH Curve Stage */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <div className="text-xs font-mono text-slate-500">Live Simulation Readout</div>
                  <div className="text-lg font-bold text-[#0B1F3A]">
                    25.00 mL Analyte + {volumeAdded.toFixed(2)} mL Titrant (0.100 M NaOH)
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-500">Electrode pH</div>
                  <div className="text-2xl font-bold font-mono tabular-nums text-[#059669]">
                    {currentPh.toFixed(2)}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                {/* Burette & Flask SVG Apparatus */}
                <div className="md:col-span-5 flex flex-col items-center bg-slate-50 border border-slate-200 rounded-xl p-4">
                  <svg viewBox="0 0 180 280" className="w-44 h-64" role="img" aria-label="Titration burette and Erlenmeyer flask">
                    {/* Stand */}
                    <rect x="20" y="252" width="140" height="8" rx="2" fill="#0B1F3A" />
                    <rect x="34" y="18" width="6" height="236" fill="#334155" />
                    <rect x="34" y="64" width="54" height="5" fill="#475569" />

                    {/* Burette Glass Tube */}
                    <rect x="82" y="14" width="16" height="122" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
                    {/* Remaining Titrant Liquid */}
                    <rect
                      x="84"
                      y={16 + (volumeAdded / 50) * 105}
                      width="12"
                      height={Math.max(4, 118 - (volumeAdded / 50) * 105)}
                      fill="#BAE6FD"
                    />
                    {/* Burette tick marks */}
                    {[30, 50, 70, 90, 110].map((y) => (
                      <line key={y} x1="82" y1={y} x2="88" y2={y} stroke="#475569" strokeWidth="1" />
                    ))}
                    {/* Stopcock */}
                    <rect x="77" y="136" width="26" height="7" rx="2" fill="#059669" />
                    <polygon points="88,143 92,143 90,156" fill="#64748B" />

                    {/* Erlenmeyer Flask */}
                    <path
                      d="M80 166 L100 166 L100 188 L126 238 C128 244 123 249 116 249 L64 249 C57 249 52 244 54 238 L80 188 Z"
                      fill="#FFFFFF"
                      stroke="#334155"
                      strokeWidth="2"
                    />
                    {/* Flask Solution Color */}
                    <path
                      d="M69 212 L111 212 L124 238 C125 243 121 247 115 247 L65 247 C59 247 55 243 56 238 Z"
                      fill={colorState.fill}
                    />
                  </svg>
                  <div className="text-xs font-medium text-slate-700 text-center mt-2">
                    {colorState.label}
                  </div>
                </div>

                {/* Real-time pH Titration Curve */}
                <div className="md:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#0B1F3A]">pH vs. Titrant Volume (mL)</span>
                    <span className="font-mono text-slate-500">Equivalence: 25.00 mL</span>
                  </div>
                  <svg viewBox="0 0 380 220" className="w-full h-52">
                    {/* Grid lines */}
                    {[0, 3.5, 7, 10.5, 14].map((phTick) => {
                      const y = 190 - (phTick / 14) * 160;
                      return (
                        <g key={phTick}>
                          <line x1="40" y1={y} x2="360" y2={y} stroke="#CBD5E1" strokeDasharray="3 3" strokeWidth="1" />
                          <text x="10" y={y + 4} fontSize="10" fill="#64748B" fontFamily="monospace">
                            {phTick}
                          </text>
                        </g>
                      );
                    })}
                    {[0, 12.5, 25, 37.5, 50].map((vTick) => {
                      const x = 40 + (vTick / 50) * 320;
                      return (
                        <g key={vTick}>
                          <line x1={x} y1="30" x2={x} y2="190" stroke="#E2E8F0" strokeWidth="1" />
                          <text x={x - 10} y="208" fontSize="10" fill="#64748B" fontFamily="monospace">
                            {vTick}
                          </text>
                        </g>
                      );
                    })}
                    {/* Axes */}
                    <line x1="40" y1="30" x2="40" y2="190" stroke="#0F172A" strokeWidth="1.5" />
                    <line x1="40" y1="190" x2="360" y2="190" stroke="#0F172A" strokeWidth="1.5" />

                    {/* Titration Curve */}
                    <polyline
                      fill="none"
                      stroke="#0B1F3A"
                      strokeWidth="2.5"
                      points={curvePoints}
                    />
                    {/* Live Operating Point */}
                    <line x1={liveX} y1="30" x2={liveX} y2="190" stroke="#059669" strokeDasharray="2 2" strokeWidth="1" />
                    <circle cx={liveX} cy={liveY} r="5.5" fill="#059669" stroke="#FFFFFF" strokeWidth="2" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Right Control & Documentation Deck */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Analyte Solution (25.00 mL)
                    </label>
                    <select
                      value={analyte}
                      onChange={(e) => {
                        setAnalyte(e.target.value as AnalyteType);
                        setVolumeAdded(0);
                      }}
                      className="w-full px-3 py-2 text-xs font-medium border border-slate-300 rounded-lg bg-white"
                    >
                      <option value="hcl">0.100 M HCl (Strong Acid)</option>
                      <option value="acetic">0.100 M CH3COOH (Weak Acid)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      pH Indicator
                    </label>
                    <select
                      value={indicator}
                      onChange={(e) => setIndicator(e.target.value as IndicatorType)}
                      className="w-full px-3 py-2 text-xs font-medium border border-slate-300 rounded-lg bg-white"
                    >
                      <option value="phenolphthalein">Phenolphthalein (8.2–10.0)</option>
                      <option value="methyl_orange">Methyl Orange (3.1–4.4)</option>
                    </select>
                  </div>
                </div>

                {/* Burette Volume Slider */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700">Burette Delivery Volume</span>
                    <span className="font-mono font-bold text-[#0B1F3A] tabular-nums">
                      {volumeAdded.toFixed(2)} mL
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={50}
                    step={0.05}
                    value={volumeAdded}
                    onChange={(e) => setVolumeAdded(parseFloat(e.target.value))}
                    className="w-full accent-[#059669]"
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    {[
                      { delta: 0.05, label: '+0.05 mL (1 drop)' },
                      { delta: 0.5, label: '+0.50 mL' },
                      { delta: 2.0, label: '+2.00 mL' },
                      { delta: 5.0, label: '+5.00 mL' },
                    ].map((btn) => (
                      <button
                        key={btn.label}
                        type="button"
                        onClick={() => setVolumeAdded((v) => Math.min(50, Number((v + btn.delta).toFixed(2))))}
                        className="px-2.5 py-1.5 text-xs font-mono font-medium rounded-md border border-slate-300 bg-white hover:bg-slate-50 cursor-pointer"
                      >
                        {btn.label}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setVolumeAdded(0)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md border border-slate-300 text-slate-700 hover:bg-slate-100 cursor-pointer ml-auto"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset</span>
                    </button>
                  </div>
                </div>

                {/* PPE Checklist */}
                <div className="border-t border-slate-200 pt-4 space-y-2">
                  <div className="text-xs font-bold text-[#0B1F3A]">Pre-Log PPE Verification</div>
                  <div className="flex flex-wrap gap-3 text-xs text-slate-700">
                    {[
                      { key: 'goggles', label: 'Splash Goggles' },
                      { key: 'gloves', label: 'Nitrile Gloves' },
                      { key: 'coat', label: 'Lab Coat' },
                    ].map((item) => (
                      <label key={item.key} className="inline-flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={ppeChecked[item.key as keyof typeof ppeChecked]}
                          onChange={(e) =>
                            setPpeChecked((prev) => ({
                              ...prev,
                              [item.key]: e.target.checked,
                            }))
                          }
                          className="accent-[#059669]"
                        />
                        <span>{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sample Observation Logger */}
              <form onSubmit={handleSaveObservation} className="border-t border-slate-200 pt-4 space-y-2.5">
                <label className="block text-xs font-bold text-[#0B1F3A]">
                  Record Sample Observation to Lab Notebook
                </label>
                <input
                  type="text"
                  value={observationNote}
                  onChange={(e) => setObservationNote(e.target.value)}
                  placeholder="Optional note (e.g., faint pink persisted 30 seconds at 25.00 mL)..."
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                />
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="submit"
                    disabled={!allPpeVerified}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#059669] hover:bg-[#047857] disabled:bg-slate-300 text-white text-xs font-semibold cursor-pointer"
                  >
                    <ClipboardCheck className="w-4 h-4" />
                    <span>Log Measurement</span>
                  </button>
                  {logSavedFlash && (
                    <span className="text-xs font-semibold text-emerald-700">Saved to notebook</span>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* Recorded Lab Logs Table */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <h2 className="text-base font-bold text-[#0B1F3A]">Recorded Laboratory Observations</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 text-slate-500">
                  <tr>
                    <th className="py-2 pr-4 font-semibold">Timestamp</th>
                    <th className="py-2 pr-4 font-semibold">Experiment</th>
                    <th className="py-2 pr-4 font-semibold">Measurement</th>
                    <th className="py-2 font-semibold">Observation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {labLogs.map((log) => (
                    <tr key={log.id}>
                      <td className="py-2.5 pr-4 font-mono text-slate-500 whitespace-nowrap">{log.recordedAt}</td>
                      <td className="py-2.5 pr-4 font-medium text-[#0B1F3A]">{log.experimentTitle}</td>
                      <td className="py-2.5 pr-4 font-mono text-emerald-700 whitespace-nowrap">{log.measuredValue}</td>
                      <td className="py-2.5 text-slate-600">{log.observation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {subTab === 'equipment' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
            {LAB_EQUIPMENT_CATALOG.map((item) => {
              const active = selectedEquipment.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedEquipment(item)}
                  className={`w-full text-left p-4 transition-colors cursor-pointer ${
                    active ? 'bg-emerald-50/70' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="text-xs font-mono text-slate-500">{item.category}</div>
                  <div className="text-sm font-bold text-[#0B1F3A] mt-0.5">{item.name}</div>
                  <div className="text-xs font-mono text-emerald-700 mt-1">{item.precision}</div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 lg:p-8 space-y-5">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <div className="text-xs font-mono text-slate-500">{selectedEquipment.category}</div>
                <h2 className="text-2xl font-bold text-[#0B1F3A] mt-0.5">{selectedEquipment.name}</h2>
              </div>
              <span className="text-xs font-mono font-semibold text-emerald-700 whitespace-nowrap">
                {selectedEquipment.precision}
              </span>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-bold text-[#0B1F3A] flex items-center gap-1.5">
                <FlaskConical className="w-4 h-4 text-[#059669]" />
                <span>Primary Laboratory Function</span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">{selectedEquipment.purpose}</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-1.5">
              <div className="text-xs font-bold text-[#0B1F3A] flex items-center gap-1.5">
                <Wrench className="w-4 h-4 text-[#059669]" />
                <span>Calibration &amp; Precision Rule</span>
              </div>
              <p className="text-sm text-slate-700">{selectedEquipment.calibrationRule}</p>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold text-[#0B1F3A] flex items-center gap-1.5">
                <Droplets className="w-4 h-4 text-[#059669]" />
                <span>Safe Operating Checklist</span>
              </div>
              <ul className="space-y-2">
                {selectedEquipment.safetyChecklist.map((step) => (
                  <li key={step} className="text-sm text-slate-700 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
