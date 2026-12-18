import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Droplets,
  PhoneCall,
  ShieldAlert,
  ShieldCheck,
  Sliders,
} from 'lucide-react';
import {
  EMERGENCY_CONTACTS,
  GHS_HAZARDS,
  WATER_QUALITY_STANDARDS,
} from '../data/safetyAndLabData.ts';
import { GhsPictogram } from './GhsPictogram.tsx';

interface SafetyAndQcViewProps {
  mode: 'safety' | 'qc_env';
}

export function SafetyAndQcView({ mode }: SafetyAndQcViewProps) {
  // QC Calibration Simulator state
  const [refWeight, setRefWeight] = useState('100.0000');
  const [measuredWeight, setMeasuredWeight] = useState('100.0004');
  const [phSlopePct, setPhSlopePct] = useState('98.4');

  // Environmental Water Quality Testing Simulator state
  const [waterPh, setWaterPh] = useState('7.2');
  const [turbidity, setTurbidity] = useState('1.8');
  const [dissolvedOxygen, setDissolvedOxygen] = useState('6.8');
  const [nitrate, setNitrate] = useState('14.0');

  if (mode === 'safety') {
    return (
      <div className="space-y-10">
        <div className="border-b border-slate-200 pb-4">
          <h1 className="text-2xl font-bold text-[#0B1F3A]">
            Chemical Safety Center &amp; GHS Training
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Globally Harmonized System (GHS) hazard symbols, Personal Protective Equipment (PPE), chemical spill protocols, and regional emergency guidance.
          </p>
        </div>

        {/* All 9 GHS Pictograms */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-[#0B1F3A]">
            1. Globally Harmonized System (GHS) Hazard Symbols
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {GHS_HAZARDS.map((h) => (
              <div
                key={h.code}
                className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <GhsPictogram code={h.code} size="md" showLabel={false} />
                  <div className="flex-1">
                    <div className="text-xs font-mono text-slate-500">{h.code}</div>
                    <h3 className="text-sm font-bold text-[#0B1F3A]">{h.title}</h3>
                  </div>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">{h.meaning}</p>
                <div className="text-xs text-slate-500">
                  <strong>Examples:</strong> {h.examples}
                </div>
                <div className="pt-2 border-t border-slate-100 text-xs text-emerald-800">
                  <strong>Prevention:</strong> {h.requiredAction}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PPE & Chemical Spill Response */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
            <img
              src="/src/assets/images/module_safety_ppe_1797571398937.jpg"
              alt="Chemical personal protective equipment set including coat, goggles, and nitrile gloves"
              referrerPolicy="no-referrer"
              className="h-48 w-full object-cover border-b border-slate-200"
            />
            <div className="p-6 space-y-3">
              <h2 className="text-lg font-bold text-[#0B1F3A]">
                2. Personal Protective Equipment (PPE) &amp; Exposure Prevention
              </h2>
              <ul className="space-y-2 text-xs text-slate-700">
                <li>• <strong>Eye &amp; Face Protection:</strong> ANSI Z87.1 indirect-vent splash goggles for all liquid reagent transfers; add face shield for concentrated acids/bases.</li>
                <li>• <strong>Hand Protection:</strong> Match glove polymer to chemical (nitrile for general/salts/dilute acids; butyl/neoprene for concentrated corrosives and ketones).</li>
                <li>• <strong>Engineering Controls First:</strong> Always prioritize certified chemical fume hoods over relying solely on respirators.</li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
              <h2 className="text-lg font-bold text-[#0B1F3A]">
                3. Five-Step Chemical Spill Response Procedure
              </h2>
            </div>
            <div className="space-y-3">
              {[
                {
                  step: 'Step 01 — Alert & Evacuate',
                  desc: 'Warn nearby personnel immediately. If volatile toxic gases or large flammable spills occur, evacuate the room, close doors, and pull emergency ventilation.',
                },
                {
                  step: 'Step 02 — Consult the SDS',
                  desc: 'Check Section 2 (Hazards), Section 6 (Accidental Release Measures), and Section 8 (PPE) before approaching any chemical spill.',
                },
                {
                  step: 'Step 03 — Don Appropriate PPE',
                  desc: 'Never attempt cleanup without chemical-resistant gloves, splash goggles, lab coat, and respiratory protection if required.',
                },
                {
                  step: 'Step 04 — Contain & Absorb Safely',
                  desc: 'Dike spill perimeter with compatible absorbent pillows/vermiculite. Neutralize dilute acid/base spills only if trained and equipped.',
                },
                {
                  step: 'Step 05 — Decontaminate & Document',
                  desc: 'Collect contaminated absorbents in labeled hazardous waste bags, wash hands thoroughly, and log the incident with your institution’s EHS officer.',
                },
              ].map((item) => (
                <div key={item.step} className="border border-slate-200 rounded-lg p-3">
                  <div className="text-xs font-bold text-[#0B1F3A]">{item.step}</div>
                  <p className="text-xs text-slate-600 mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Country-by-Country Emergency Contacts */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <PhoneCall className="w-5 h-5 text-[#059669]" />
            <h2 className="text-lg font-bold text-[#0B1F3A]">
              4. Emergency Contact Guidance by Country
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 text-slate-500">
                <tr>
                  <th className="py-2 pr-4 font-semibold">Country / Region</th>
                  <th className="py-2 pr-4 font-semibold">Authority / Service</th>
                  <th className="py-2 pr-4 font-semibold">Emergency Numbers</th>
                  <th className="py-2 font-semibold">Guidance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {EMERGENCY_CONTACTS.map((c) => (
                  <tr key={c.country}>
                    <td className="py-3 pr-4 font-bold text-[#0B1F3A] whitespace-nowrap">{c.country}</td>
                    <td className="py-3 pr-4 text-slate-700">{c.agency}</td>
                    <td className="py-3 pr-4 font-mono font-semibold text-rose-700 whitespace-nowrap">{c.phone}</td>
                    <td className="py-3 text-slate-600">{c.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    );
  }

  // Quality Control & Environmental Chemistry View
  const refW = parseFloat(refWeight) || 100;
  const measW = parseFloat(measuredWeight) || 0;
  const absErr = Math.abs(measW - refW);
  const balanceInSpec = absErr <= 0.001;
  const slopeVal = parseFloat(phSlopePct) || 0;
  const phInSpec = slopeVal >= 95 && slopeVal <= 102;

  const phVal = parseFloat(waterPh) || 7;
  const turbVal = parseFloat(turbidity) || 0;
  const doVal = parseFloat(dissolvedOxygen) || 0;
  const no3Val = parseFloat(nitrate) || 0;

  return (
    <div className="space-y-10">
      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-2xl font-bold text-[#0B1F3A]">
          Chemical Quality Control &amp; Environmental Chemistry
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Analytical calibration verification, documentation traceability, WHO/Rwanda water quality thresholds, and sustainable chemical waste management.
        </p>
      </div>

      {/* Quality Control Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex items-center gap-2">
            <Sliders className="w-5 h-5 text-[#059669]" />
            <h2 className="text-lg font-bold text-[#0B1F3A]">
              Instrument Calibration &amp; QA Check (ISO/IEC 17025)
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Certified E2 Weight (g)
              </label>
              <input
                type="number"
                step="0.0001"
                value={refWeight}
                onChange={(e) => setRefWeight(e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Observed Balance Reading (g)
              </label>
              <input
                type="number"
                step="0.0001"
                value={measuredWeight}
                onChange={(e) => setMeasuredWeight(e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg"
              />
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-500">Analytical Balance Deviation (Max ±0.0010 g)</div>
              <div className="text-lg font-bold font-mono tabular-nums text-[#0B1F3A]">
                ±{absErr.toFixed(4)} g
              </div>
            </div>
            <div className={`inline-flex items-center gap-1.5 text-xs font-bold ${balanceInSpec ? 'text-emerald-700' : 'text-rose-700'}`}>
              {balanceInSpec ? <CheckCircle2 className="w-4 h-4" /> : <ShieldAlert className="w-4 h-4" />}
              <span>{balanceInSpec ? 'Pass (In Tolerance)' : 'Out of Spec — Recalibrate'}</span>
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-200">
            <label className="block text-xs font-medium text-slate-700">
              pH Electrode Calibration Slope (% Nernstian, valid 95.0% – 102.0%)
            </label>
            <div className="flex items-center gap-4">
              <input
                type="number"
                step="0.1"
                value={phSlopePct}
                onChange={(e) => setPhSlopePct(e.target.value)}
                className="w-32 px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg"
              />
              <span className={`text-xs font-bold ${phInSpec ? 'text-emerald-700' : 'text-rose-700'}`}>
                {phInSpec ? 'Slope Verified (Acceptable)' : 'Replace buffer or clean junction'}
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <img
            src="/src/assets/images/module_quality_control_1797571400735.jpg"
            alt="Analytical quality control workbench with calibration standards and logbook"
            referrerPolicy="no-referrer"
            className="h-48 w-full object-cover border-b border-slate-200"
          />
          <div className="p-6 space-y-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#059669]" />
              <h2 className="text-lg font-bold text-[#0B1F3A]">
                Laboratory Documentation &amp; Traceability Principles
              </h2>
            </div>
            <ul className="space-y-2 text-xs text-slate-700">
              <li>• <strong>ALCOA+ Data Integrity:</strong> Records must be Attributable, Legible, Contemporaneous, Original, and Accurate.</li>
              <li>• <strong>Reagent Lot Traceability:</strong> Record manufacturer, lot number, expiration date, and preparer initials on every standard flask.</li>
              <li>• <strong>Quality Assurance vs. Quality Control:</strong> QA prevents defects through SOPs and training; QC detects variance through blanks, duplicates, and spike recoveries.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Environmental Chemistry Water Quality Section */}
      <section className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Droplets className="w-5 h-5 text-[#059669]" />
              <h2 className="text-lg font-bold text-[#0B1F3A]">
                Water Quality Sample Evaluator
              </h2>
            </div>
            <p className="text-xs text-slate-600">
              Test sample parameters against WHO and Rwanda Standards Board (RSB) drinking &amp; surface water limits.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Sample pH (6.5–8.5)</label>
                <input
                  type="number"
                  step="0.1"
                  value={waterPh}
                  onChange={(e) => setWaterPh(e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Turbidity NTU (≤5.0)</label>
                <input
                  type="number"
                  step="0.1"
                  value={turbidity}
                  onChange={(e) => setTurbidity(e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Dissolved O₂ mg/L (≥5.0)</label>
                <input
                  type="number"
                  step="0.1"
                  value={dissolvedOxygen}
                  onChange={(e) => setDissolvedOxygen(e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Nitrate mg/L (≤50)</label>
                <input
                  type="number"
                  step="0.5"
                  value={nitrate}
                  onChange={(e) => setNitrate(e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg"
                />
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2 text-xs">
              <div className="font-bold text-[#0B1F3A]">Automated Compliance Assessment</div>
              <div className="grid grid-cols-2 gap-2 font-mono">
                <div className={phVal >= 6.5 && phVal <= 8.5 ? 'text-emerald-700' : 'text-rose-700'}>
                  pH: {phVal >= 6.5 && phVal <= 8.5 ? 'Compliant' : 'Out of Range'}
                </div>
                <div className={turbVal <= 5.0 ? 'text-emerald-700' : 'text-rose-700'}>
                  Turbidity: {turbVal <= 5.0 ? 'Compliant' : 'Exceeds Limit'}
                </div>
                <div className={doVal >= 5.0 ? 'text-emerald-700' : 'text-rose-700'}>
                  DO: {doVal >= 5.0 ? 'Healthy' : 'Hypoxic Risk'}
                </div>
                <div className={no3Val <= 50 ? 'text-emerald-700' : 'text-rose-700'}>
                  Nitrate: {no3Val <= 50 ? 'Compliant' : 'Exceeds Limit'}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#0B1F3A]">
              Environmental Monitoring Benchmarks &amp; Sustainable Waste Practices
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 text-slate-500">
                  <tr>
                    <th className="py-2 pr-3 font-semibold">Parameter</th>
                    <th className="py-2 pr-3 font-semibold">Limit</th>
                    <th className="py-2 pr-3 font-semibold">Analytical Method</th>
                    <th className="py-2 font-semibold">Impact</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {WATER_QUALITY_STANDARDS.map((w) => (
                    <tr key={w.parameter}>
                      <td className="py-2.5 pr-3 font-semibold text-[#0B1F3A]">{w.parameter}</td>
                      <td className="py-2.5 pr-3 font-mono text-emerald-700 whitespace-nowrap">{w.whoRwandaLimit}</td>
                      <td className="py-2.5 pr-3 text-slate-700">{w.typicalMethod}</td>
                      <td className="py-2.5 text-slate-600">{w.environmentalImpact}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
