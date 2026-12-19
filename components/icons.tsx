type P = { size?: number; className?: string };
const s = (n = 18) => ({ width: n, height: n, viewBox: "0 0 24 24" });

export const Arrow = ({ size = 18 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 6l-6 6 6 6" />
  </svg>
);
export const Star = ({ size = 13, className }: P) => (
  <svg {...s(size)} className={className} fill="currentColor"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.6l1-5.8-4.3-4.1 5.9-.9z" /></svg>
);
export const Book = ({ size = 17 }: P) => (
  <svg {...s(size)}><path d="M4 5.5A2 2 0 016 3.5h12v17H6a2 2 0 00-2 2z" /><path d="M4 19.5A2 2 0 016 17.5h12" /></svg>
);
export const Doc = ({ size = 17 }: P) => (
  <svg {...s(size)}><path d="M7 3.5h7l4 4V20a1.5 1.5 0 01-1.5 1.5h-9A1.5 1.5 0 016 20V5A1.5 1.5 0 017.5 3.5z" /><path d="M13.5 3.5V8H18" /><path d="M9 13h6M9 16.5h4" /></svg>
);
export const Mail = ({ size = 17 }: P) => (
  <svg {...s(size)}><path d="M3.5 7.5l8.5 5 8.5-5" /><rect x="3.5" y="5" width="17" height="14" rx="2.5" /></svg>
);
export const Wallet = ({ size = 17 }: P) => (
  <svg {...s(size)}><rect x="3" y="6" width="18" height="13" rx="3" /><path d="M3 10h18" /><circle cx="16.5" cy="14.5" r="1.2" /></svg>
);
export const Check = ({ size = 14 }: P) => (
  <svg {...s(size)}><path d="M5 12.5l4.5 4.5L19 7" /></svg>
);
export const Play = ({ size = 14 }: P) => (
  <svg {...s(size)}><path d="M8 5.5v13l10-6.5z" /></svg>
);
export const Lock = ({ size = 14 }: P) => (
  <svg {...s(size)}><rect x="5" y="10.5" width="14" height="9.5" rx="2.5" /><path d="M8 10.5V8a4 4 0 018 0v2.5" /></svg>
);
export const Dots = ({ size = 17 }: P) => (
  <svg {...s(size)} fill="currentColor"><circle cx="12" cy="5" r="1.7" /><circle cx="12" cy="12" r="1.7" /><circle cx="12" cy="19" r="1.7" /></svg>
);
