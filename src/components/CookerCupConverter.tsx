import { useState } from 'react';
import { RICE, RICE_COOKER_CUP_ML, US_CUP_ML, cupsText, type RiceType } from '../lib/kitchen';
import { Choice, Stat } from './ui';

type Unit = 'cooker' | 'us' | 'grams';
const UNITS: { v: Unit; label: string }[] = [
  { v: 'cooker', label: 'Rice-cooker cups (180 ml)' },
  { v: 'us', label: 'US cups (237 ml)' },
  { v: 'grams', label: 'Grams' },
];
const num = (x: number) => String(Math.round(x * 10) / 10);

/** Uncooked rice in rice-cooker cups, US cups and grams (English only; one amount, three ways). */
export default function CookerCupConverter() {
  const [unit, setUnit] = useState<Unit>('cooker');
  const [amount, setAmount] = useState(3);
  const [type, setType] = useState<RiceType>('white');
  const a = Math.max(0, amount);
  const gPerUs = RICE[type].gPerCup;
  const usCups = unit === 'us' ? a : unit === 'cooker' ? (a * RICE_COOKER_CUP_ML) / US_CUP_ML : a / gPerUs;
  const grams = usCups * gPerUs;
  const cooker = (usCups * US_CUP_ML) / RICE_COOKER_CUP_ML;
  return (
    <div className="calc">
      <div className="calc-inputs">
        <Choice<Unit> label="I have" value={unit} onChange={setUnit} options={UNITS} />
        <div className="field">
          <label className="field-label" htmlFor="cc-amount">Amount of uncooked rice</label>
          <div className="amount">
            <input id="cc-amount" type="number" inputMode="decimal" min={0} step={unit === 'grams' ? 25 : 0.5} value={amount} onChange={(e) => setAmount(Math.max(0, Number(e.target.value) || 0))} />
          </div>
        </div>
        <Choice<RiceType> label="Type of rice" value={type} onChange={setType} options={(Object.keys(RICE) as RiceType[]).map((x) => ({ v: x, label: RICE[x].label }))} />
      </div>
      <div className="calc-result" aria-live="polite">
        <span className="result-kicker">{num(a)} {UNITS.find((u) => u.v === unit)!.label.replace(/ \(.*\)/, '').toLowerCase()} is</span>
        <p className="result-big">{num(cooker)} rice-cooker cups</p>
        <p className="result-sub">{cupsText(usCups)} (US) · {Math.round(grams)} g</p>
        <div className="stats">
          <Stat label="US cups" main={num(usCups)} sub="237 ml each" />
          <Stat label="Grams" main={`${Math.round(grams)} g`} sub="uncooked" />
          <Stat label="Servings" main={`${Math.max(1, Math.round(grams / 85))}–${Math.max(1, Math.round(grams / 50))}`} sub="main to side portions" />
        </div>
        <p className="result-note">Rice-cooker cups are about 25% smaller than US cups. Weights are for {RICE[type].label.toLowerCase()} rice, about {gPerUs} g per US cup.</p>
      </div>
    </div>
  );
}
