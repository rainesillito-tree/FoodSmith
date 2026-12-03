import type { ReactNode } from "react";

type P = { className?: string };

function Svg({ className = "h-6 w-6", children, viewBox = "0 0 24 24" }: P & { children: ReactNode; viewBox?: string }) {
  return (
    <svg
      viewBox={viewBox}
      className={`${className} shrink-0`}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const Leaf = (p: P) => (
  <Svg {...p}><path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14" /><path d="M5 19c3-5 6-8 10-10" /></Svg>
);
export const Sprout = (p: P) => (
  <Svg {...p}><path d="M12 21v-9" /><path d="M12 13c0-4 3-6 7-6 0 4-3 6-7 6z" /><path d="M12 15c0-3-2-5-6-5 0 3 2 5 6 5z" /></Svg>
);
export const PlusCircle = (p: P) => (
  <Svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 8v8M8 12h8" /></Svg>
);
export const Person = (p: P) => (
  <Svg {...p}><circle cx="12" cy="8" r="4" /><path d="M4.5 20c.8-4 3.8-6 7.5-6s6.7 2 7.5 6" /></Svg>
);
export const UserIcon = (p: P) => (
  <Svg {...p}><circle cx="12" cy="8.5" r="3.6" /><path d="M5 19.5c.8-3.6 3.5-5.4 7-5.4s6.2 1.8 7 5.4" /></Svg>
);
export const Lock = (p: P) => (
  <Svg {...p}><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></Svg>
);
export const Tag = (p: P) => (
  <Svg {...p}><path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z" /><circle cx="7.5" cy="7.5" r="1.4" /></Svg>
);
export const Calendar = (p: P) => (
  <Svg {...p}><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4" /></Svg>
);
export const Pin = (p: P) => (
  <Svg {...p}><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.3" /></Svg>
);
export const Back = (p: P) => (
  <Svg {...p}><path d="M19 12H5M11 6l-6 6 6 6" /></Svg>
);
export const Pencil = (p: P) => (
  <Svg {...p}><path d="M4 20l1-4L16.5 4.5a2 2 0 0 1 3 3L8 19z" /><path d="M14 7l3 3" /></Svg>
);
export const Chevron = (p: P) => (
  <Svg {...p}><path d="M9 6l6 6-6 6" /></Svg>
);
export const Chat = (p: P) => (
  <Svg {...p}><path d="M4 5h16v11H9l-5 4z" /></Svg>
);
export const CameraLeaf = ({ className = "h-14 w-14" }: P) => (
  <Svg className={className} viewBox="0 0 64 64">
    <rect x="6" y="18" width="40" height="30" rx="5" /><path d="M16 18l3-6h14l3 6" /><circle cx="26" cy="33" r="8" /><circle cx="40" cy="25" r="1.2" />
    <path d="M40 56c0-9 6-15 16-16 0 10-6 16-15 16-.4 0-.7 0-1-.1z" /><path d="M40 56c3-6 7-10 12-13" />
  </Svg>
);
export const GrowIcon = ({ className = "h-14 w-14" }: P) => (
  <Svg className={className} viewBox="0 0 64 64">
    <path d="M32 50V30" /><path d="M32 32c0-8 6-13 15-13 0 9-6 14-15 13z" /><path d="M32 38c0-7-5-11-13-11 0 8 5 12 13 11z" /><path d="M18 50c4-3 9-3 14 0 5-3 10-3 14 0" />
  </Svg>
);
export const JarIcon = ({ className = "h-14 w-14" }: P) => (
  <Svg className={className} viewBox="0 0 64 64">
    <rect x="18" y="8" width="28" height="9" rx="2" /><path d="M20 17c-4 3-6 6-6 12v22a6 6 0 0 0 6 6h24a6 6 0 0 0 6-6V29c0-6-2-9-6-12" />
    <path d="M32 50V38m0 0c0-5 3-8 8-8 0 5-3 8-8 8zm0 4c0-4-3-6-7-6 0 4 3 6 7 6z" />
  </Svg>
);
export const HandsIcon = ({ className = "h-14 w-14" }: P) => (
  <Svg className={className} viewBox="0 0 64 64">
    <path d="M32 30s-9-5.5-9-12a5.5 5.5 0 0 1 9-4.2A5.5 5.5 0 0 1 41 18c0 6.5-9 12-9 12z" />
    <path d="M10 34c0 10 6 18 14 22l8-1M54 34c0 10-6 18-14 22" /><path d="M10 34c-1-4 3-6 5-3l5 9M54 34c1-4-3-6-5-3l-5 9" />
  </Svg>
);
