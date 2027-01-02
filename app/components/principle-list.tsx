"use client";

import { useState } from "react";
import { principles } from "@/app/content";

// One icon per principle, in the same order as the content.
const icons = [
  <><path d="M6 4h12v17H6z" /><path d="M9.5 2.5h5v3h-5zM9 11h6M9 15h6" /></>,
  <><path d="M3 17a9 9 0 0 1 18 0" /><path d="m12 17 4-6M3 17h2M19 17h2M12 8v2" /></>,
  <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5M8 11.5l2-2 1.5 1.5L14 8.5" /></>,
  <><circle cx="12" cy="12" r="9" /><path d="M8.5 7.5h7M8.5 10.5h7M8.5 7.5h2a3 3 0 0 1 0 6h-2l5 4" /></>,
  <><path d="M11 4a8.5 8.5 0 1 0 9 9h-9z" /><path d="M15 2.5A7 7 0 0 1 21.5 9H15z" /></>,
  <><circle cx="8" cy="7.5" r="3" /><circle cx="17" cy="9" r="2.5" /><path d="M2.5 20v-2a5.5 5.5 0 0 1 11 0v2M15.5 14.7A4.5 4.5 0 0 1 21.5 19v1" /></>,
  <><path d="M3 3v18h18" /><path d="m6.5 16 4-5 3.5 3 6-8M20 10V6h-4" /></>,
];

// Wide screens: a list of titles on the left, joined to the open text on the right.
// Small screens: every principle is an open card, so a plain title replaces the button.
export default function PrincipleList() {
  const [open, setOpen] = useState(0);

  return (
    <div className="wrap principles">
      {principles.map(({ title, text }, index) => (
        <div className="principle" data-open={open === index || undefined} key={title}>
          <h3>
            <button
              aria-controls={`principle-${index}`}
              aria-disabled={open === index || undefined}
              aria-expanded={open === index}
              id={`principle-title-${index}`}
              onClick={() => setOpen(index)}
              type="button"
            >
              {title}
            </button>
            <span className="principle-title">{title}</span>
          </h3>
          <div
            aria-labelledby={`principle-title-${index}`}
            className="principle-text"
            id={`principle-${index}`}
            role="region"
          >
            <span aria-hidden="true" className="principle-icon">
              <svg viewBox="0 0 24 24">{icons[index]}</svg>
            </span>
            <p>{text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
