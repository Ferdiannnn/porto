const iconPaths = {
  code: <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18" />,
  "up-right": <path d="M6 18 18 6M7 6h11v11" />,
  down: <path d="M12 4v15m-6-6 6 6 6-6" />,
  up: <path d="M12 20V5m-6 6 6-6 6 6" />,
  right: <path d="M4 12h15m-6-6 6 6-6 6" />,
  screen: <><rect x="2.5" y="3.5" width="19" height="14" rx="2" /><path d="M8 21h8m-4-3.5V21" /></>,
  phone: <><rect x="6" y="2" width="12" height="20" rx="2.5" /><path d="M11 18h2" /></>,
  mail: <><rect x="2.5" y="4.5" width="19" height="15" rx="2" /><path d="m3 6 9 7 9-7" /></>,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  copy: <><rect x="8" y="8" width="13" height="13" rx="2" /><path d="M16 8V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v9c0 1.1.9 2 2 2h3" /></>,
};

export function Icon({ name, size = 20 }: { name: keyof typeof iconPaths; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {iconPaths[name]}
    </svg>
  );
}

const techMarks = {
  Laravel: (
    <g fill="none" stroke="#ff645e" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m2 5 5.5-3L13 5v11l5.5-3.1V7L24 4v11l-11 6-11-6V5Z" transform="translate(-1 1)" />
      <path d="m1 6 5.5 3L12 6M6.5 9v10m11-11-5.5 3 5.5 3 5.5-3m-5.5-3 5.5 3M12 17v5" />
    </g>
  ),
  Flutter: (
    <>
      <path fill="#65d1ff" d="M14 2h7.5L8 15.5l-3.8-3.8Zm.2 10h7.4l-6 6-3.7-3.7Z" />
      <path fill="#27a7e9" d="m11.9 14.3 3.7 3.7-3.7 3.7L8.2 18Z" />
      <path fill="#0873b4" d="m15.6 18 5.9 5.8h-7.4l-2.2-2.1Z" />
    </>
  ),
  "Next.js": (
    <g fill="none" stroke="#f3f4ed" strokeWidth="1.4">
      <circle cx="12" cy="12" r="10" />
      <path d="M8 16V8l10 12m-2-12v5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  ),
  "Express.js": <path fill="none" stroke="#dcddd5" strokeWidth="1.4" strokeLinecap="round" d="M2 12h9v-1a4 4 0 0 0-8 0v2a4.2 4.2 0 0 0 7.8 2m3-7 8 9m0-9-8 9" />,
  "REST API": (
    <g fill="none" stroke="#b8f46d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 3H7a2 2 0 0 0-2 2v4c0 2-1 3-3 3 2 0 3 1 3 3v4a2 2 0 0 0 2 2h2m6-18h2a2 2 0 0 1 2 2v4c0 2 1 3 3 3-2 0-3 1-3 3v4a2 2 0 0 1-2 2h-2" />
    </g>
  ),
};

export function TechMark({ technology }: { technology: keyof typeof techMarks }) {
  return <svg width="23" height="23" viewBox="0 0 24 24" aria-hidden="true">{techMarks[technology]}</svg>;
}
