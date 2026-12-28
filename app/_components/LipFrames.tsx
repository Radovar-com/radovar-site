"use client";

import { useState } from "react";

type Frame = { frame: number; v14: number; v15: number };

const base = process.env.BASE_PATH || "";
const src = (version: number, frame: number) => `${base}/media/research/buddy/v${version}-${frame}.webp`;

/** The same instant in two renders, moved by hand one frame at a time. Nothing plays on its own. */
export function LipFrames({ frames, start }: { frames: Frame[]; start: number }) {
  const [index, setIndex] = useState(frames.findIndex(item => item.frame === start));
  const now = frames[index];
  const values = { 14: now.v14, 15: now.v15 };
  const label = `Frame ${now.frame.toLocaleString("en-US")}`;
  return (
    <figure className="lips">
      <div className="lips__pair">
        {([14, 15] as const).map(version => (
          <div key={version}>
            <p><span>Version {version}</span><strong>{values[version].toFixed(2)} px</strong></p>
            <img src={src(version, now.frame)} alt={`Close-up of the AI portrait's lips in version ${version}, ${label.toLowerCase()}`} width={672} height={420} />
          </div>
        ))}
      </div>
      <div className="lips__controls">
        <button type="button" onClick={() => setIndex(index - 1)} disabled={index === 0} aria-label="Previous frame">←</button>
        <input type="range" min={0} max={frames.length - 1} value={index} onChange={event => setIndex(Number(event.target.value))} aria-label="Frame" aria-valuetext={`${label}. Version 14, ${now.v14.toFixed(2)} pixels. Version 15, ${now.v15.toFixed(2)} pixels.`} />
        <button type="button" onClick={() => setIndex(index + 1)} disabled={index === frames.length - 1} aria-label="Next frame">→</button>
        <span className="lips__now">{label}</span>
      </div>
      <figcaption>Move one frame at a time: 1/60 of a second per step. The number is the estimated gap between the inner edges of the lips, in pixels of the original 512 × 512 image. Both versions received the same speech instructions.</figcaption>
    </figure>
  );
}
