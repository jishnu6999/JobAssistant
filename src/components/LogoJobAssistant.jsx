import React from "react";

/**
 * Simple inline SVG logo for JobAssistant.ai
 * - size: square px for the emblem
 */
export default function LogoJobAssistant({ size = 40 }) {
  const s = size;
  return (
    <svg
      width={s}
      height={s}
      viewBox="0 0 64 64"
      role="img"
      aria-label="JobAssistant.ai logo"
    >
      <defs>
        <linearGradient id="jaGrad" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="50%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#22C55E" />
        </linearGradient>
        <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="0.6" />
        </filter>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#jaGrad)" />
      <rect x="2" y="2" width="60" height="60" rx="14" fill="white" opacity="0.08" />
      <g filter="url(#soft)">
        <path
          d="M18 20h6v16c0 6-4 10-10 10h-2v-6h2c2.2 0 4-1.8 4-4V20z"
          fill="#0F172A"
        />
        <path
          d="M30 44l10-24h6l10 24h-6l-2-5.2H38.2L36 44h-6zm10.8-10.3h8.4L45 26.8l-4.2 6.9z"
          fill="#0F172A"
        />
      </g>
    </svg>
  );
}
