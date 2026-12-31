"use client";

import { useState, type CSSProperties } from "react";

const formatLakhs = (amount: number) =>
  new Intl.NumberFormat("en-IN", { maximumFractionDigits: 1 }).format(amount);

export default function InflationCalculator() {
  const [cost, setCost] = useState(25);
  const [years, setYears] = useState(12);
  const [inflation, setInflation] = useState(6);

  // Compound inflation: today's cost × (1 + yearly rate) ^ number of years.
  const futureCost = cost * (1 + inflation / 100) ** years;
  const yearsLabel = `In ${years} ${years === 1 ? "year" : "years"}`;

  const inputs = [
    { label: "Cost today", display: `₹${cost} lakh`, value: cost, min: 1, max: 200, onChange: setCost },
    { label: "Years from now", display: `${years}`, value: years, min: 1, max: 30, onChange: setYears },
    { label: "Assumed inflation per year", display: `${inflation}%`, value: inflation, min: 0, max: 15, onChange: setInflation },
  ];

  return (
    <div className="calculator">
      <div>
        <h2>What will your<br />goal cost later?</h2>
        {inputs.map(({ label, display, value, min, max, onChange }) => (
          <label className="range" key={label}>
            <span>
              {label}
              <strong>{display}</strong>
            </span>
            <input
              aria-valuetext={display}
              max={max}
              min={min}
              onChange={(event) => onChange(Number(event.target.value))}
              style={{ "--fill": `${((value - min) / (max - min)) * 100}%` } as CSSProperties}
              type="range"
              value={value}
            />
          </label>
        ))}
      </div>
      <div>
        <div aria-hidden="true" className="bars">
          <span style={{ height: `${(cost / futureCost) * 100}%` }} />
          <span />
        </div>
        <div aria-live="polite" className="bar-labels">
          <p>Today<strong>₹{formatLakhs(cost)} lakh</strong></p>
          <p>{yearsLabel}<strong>₹{formatLakhs(futureCost)} lakh</strong></p>
        </div>
        <p className="fine-print">
          An estimate using a steady inflation rate you choose. Actual costs will
          differ. No investment return is assumed.
        </p>
      </div>
    </div>
  );
}
