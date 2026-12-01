import React from "react";

type P = { size?: number; className?: string };

function base(size = 22) {
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
}

export const IconHome = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M3 11.5 12 4l9 7.5" /><path d="M5.5 10.5V20h13v-9.5" /><path d="M9.5 20v-5h5v5" /></svg>
);
export const IconBook = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M5 3.5h13A1.5 1.5 0 0 1 19.5 5v14A1.5 1.5 0 0 1 18 20.5H5z" /><path d="M5 3.5v17" /><path d="M8.5 8h7M8.5 12h5" /></svg>
);
export const IconPen = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19l-4 1z" /><path d="M14.5 6.5l3 3" /></svg>
);
export const IconVault = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><rect x="3.5" y="4" width="17" height="4.5" rx="1" /><path d="M5 8.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19V8.5" /><path d="M10 12.5h4" /></svg>
);
export const IconFlame = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M12 3.5c.8 3-1.8 4.6-3 6.2C7.7 11.4 7 12.8 7 14.5A5 5 0 0 0 17 14.5c0-1.5-.6-2.7-1.4-4-.5 1-1.2 1.7-2.1 2.2.3-3-.3-6.4-1.5-9.2z" /></svg>
);
export const IconGear = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><circle cx="12" cy="12" r="3.2" /><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.2 5.2l2.1 2.1M16.7 16.7l2.1 2.1M18.8 5.2l-2.1 2.1M7.3 16.7l-2.1 2.1" /></svg>
);
export const IconSigma = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M17.5 4.5H7l6 7.5-6 7.5h10.5" /></svg>
);
export const IconCards = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><rect x="3" y="6" width="13" height="14" rx="2" /><path d="M8 6V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-1" /></svg>
);
export const IconSearch = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><circle cx="11" cy="11" r="6.5" /><path d="M16 16 21 21" /></svg>
);
export const IconCopy = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
);
export const IconCheck = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M4 12.5 9.5 18 20 6.5" /></svg>
);
export const IconX = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M5 5l14 14M19 5L5 19" /></svg>
);
export const IconArrow = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M4 12h15M13 6l6 6-6 6" /></svg>
);
export const IconSpark = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4L12 3z" /><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z" /></svg>
);
export const IconCamera = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M4 8h3l2-2.5h6L17 8h3a1.5 1.5 0 0 1 1.5 1.5V19A1.5 1.5 0 0 1 20 20.5H4A1.5 1.5 0 0 1 2.5 19V9.5A1.5 1.5 0 0 1 4 8z" /><circle cx="12" cy="13.5" r="3.5" /></svg>
);
export const IconClock = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>
);
export const IconPlane = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M21 3.5 10.2 14.3M21 3.5l-6.8 17-3.9-6.2L4 10.4l17-6.9z" /></svg>
);
