type P = { size?: number | string; color?: string; width?: number };

const base = (size: number | string, color: string, width: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: color,
  strokeWidth: width,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});

export const IconSearch = ({ size = 18, color = "currentColor", width = 2 }: P) => (
  <svg {...base(size, color, width)}><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
);
export const IconCart = ({ size = 18, color = "currentColor", width = 2 }: P) => (
  <svg {...base(size, color, width)}><path d="M3 4h2l2.4 11h11.2L21 7H6.2" /><circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /></svg>
);
export const IconChat = ({ size = 20, color = "currentColor", width = 2 }: P) => (
  <svg {...base(size, color, width)}><path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.3-4.4A9 9 0 1 1 21 12z" /></svg>
);
export const IconTruck = ({ size = 28, color = "currentColor", width = 1.8 }: P) => (
  <svg {...base(size, color, width)}><path d="M2 6h12v10H2zM14 9h4l4 4v3h-8z" /><circle cx="6" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></svg>
);
export const IconKit = ({ size = 28, color = "currentColor", width = 1.8 }: P) => (
  <svg {...base(size, color, width)}><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V4h8v3M3 12h18" /></svg>
);
export const IconTools = ({ size = 28, color = "currentColor", width = 1.8 }: P) => (
  <svg {...base(size, color, width)}><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z" /></svg>
);
export const IconAlert = ({ size = 36, color = "currentColor", width = 1.8 }: P) => (
  <svg {...base(size, color, width)}><path d="M12 3l10 18H2z" /><path d="M12 10v5M12 18v.5" /></svg>
);
export const IconArrow = ({ size = 18, color = "currentColor", width = 2.4 }: P) => (
  <svg {...base(size, color, width)}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const IconCheck = ({ size = 16, color = "currentColor", width = 2.4 }: P) => (
  <svg {...base(size, color, width)}><path d="M5 12l5 5 9-10" /></svg>
);
export const IconShelf = ({ size = 28, color = "currentColor", width = 1.8 }: P) => (
  <svg {...base(size, color, width)}><path d="M4 4h16v16H4zM4 10h16M4 15h16" /></svg>
);
export const IconFactory = ({ size = 28, color = "currentColor", width = 1.8 }: P) => (
  <svg {...base(size, color, width)}><path d="M3 21h18M5 21V9l7-5 7 5v12M10 21v-6h4v6" /></svg>
);
export const IconStar = ({ size = 40 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 0l1.6 10.4L24 12l-10.4 1.6L12 24l-1.6-10.4L0 12l10.4-1.6z" fill="#E7A371" />
  </svg>
);
