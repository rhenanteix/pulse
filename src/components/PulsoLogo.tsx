import React from "react";

/** Eloa: elos que conectam cuidado, operação e crescimento. Nome do export preservado por compatibilidade. */
export const PulsoLogo: React.FC<{ size?: number }> = ({ size = 22 }) => (
  <svg
    className="eloa-mark"
    width={size * 1.4}
    height={size * 1.4}
    viewBox="0 0 40 40"
    fill="none"
    aria-hidden="true"
  >
    <rect x="3" y="3" width="34" height="34" rx="12" fill="currentColor" />
    <path
      d="M12 21a8 8 0 0 1 13-6M28 19a8 8 0 0 1-13 6M13 20h14"
      stroke="var(--brand-on, white)"
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
);
