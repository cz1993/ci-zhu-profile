const symbols = {
  location: <><path d="M20 10c0 5.5-8 12-8 12S4 15.5 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/></>,
  message: <path d="M21 11.5a9 9 0 0 1-9 9 9.5 9.5 0 0 1-4.4-1L3 21l1.5-4.7a9 9 0 1 1 16.5-4.8Z"/>,
  linkedin: <path fill="currentColor" stroke="none" d="M20.45 2A1.54 1.54 0 0 1 22 3.52v16.96A1.54 1.54 0 0 1 20.45 22H3.55A1.54 1.54 0 0 1 2 20.48V3.52A1.54 1.54 0 0 1 3.55 2ZM8 9.5H5v9.6h3ZM6.5 4.75a1.74 1.74 0 1 0 0 3.48 1.74 1.74 0 0 0 0-3.48ZM19.1 13.8c0-2.67-.6-4.53-3.65-4.53-1.45 0-2.44.8-2.84 1.55h-.04V9.5H9.72v9.6h2.98v-4.75c0-1.23.24-2.43 1.78-2.43 1.5 0 1.55 1.4 1.55 2.51v4.67h3.07Z"/>,
  github: <path fill="currentColor" stroke="none" d="M12 .8a11.4 11.4 0 0 0-3.6 22.22c.57.11.78-.24.78-.55v-2.14c-3.18.69-3.85-1.35-3.85-1.35-.52-1.32-1.27-1.67-1.27-1.67-1.03-.71.08-.69.08-.69 1.15.08 1.75 1.18 1.75 1.18 1.01 1.74 2.67 1.24 3.32.95.1-.74.4-1.24.73-1.53-2.54-.29-5.21-1.26-5.21-5.64 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.14 1.17a10.8 10.8 0 0 1 5.72 0c2.18-1.48 3.14-1.17 3.14-1.17.62 1.57.23 2.73.11 3.02.73.8 1.18 1.82 1.18 3.07 0 4.39-2.68 5.35-5.22 5.63.41.35.78 1.05.78 2.12v3.14c0 .31.2.67.78.55A11.4 11.4 0 0 0 12 .8Z"/>,
  reset: <path d="M4 11a8 8 0 1 1 2 6M4 4v7h7"/>,
  expand: <path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>,
  endorse: <path d="M5 10h2l4-6q3-3 3 1l-1 4h6q3 0 2 4l-2 6q-.3 2-3 2H7V10M3 10h4v11H3z"/>,
  comment: <path d="M20 12a8 8 0 0 1-12 7l-5 1 1-5a8.5 8.5 0 1 1 16-3Z"/>,
  previous: <path d="m15 6-6 6 6 6"/>,
  next: <path d="m9 6 6 6-6 6"/>,
  search: <><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></>,
  pause: <path d="M8.5 5v14M15.5 5v14" strokeWidth="3.4"/>,
  play: <path d="m6.5 4 13 8-13 8Z" fill="currentColor"/>,
  team: <><circle cx="9" cy="7" r="4"/><path d="M2 21v-2a6 6 0 016-6h2a6 6 0 016 6v2M16 3a4 4 0 010 8m2 3a5 5 0 014 5v2"/></>,
  systems: <><ellipse cx="12" cy="5.5" rx="8.5" ry="3.5"/><path d="M3.5 5.5v13c0 4.7 17 4.7 17 0v-13M3.5 12c0 4.7 17 4.7 17 0"/></>,
  agents: <><rect x="3" y="6" width="18" height="15" rx="4"/><path d="M12 3v3M8 11v2m8-2v2M9 17h6M1 11v5m22-5v5"/></>,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></>,
  moon: <path d="M21 13.6A9.2 9.2 0 0 1 10.4 3a9.2 9.2 0 1 0 10.6 10.6Z"/>,
  cost: <><path d="M2 5 9 12l4-4 9 9m-7 0h7v-7"/><path d="M3 20h18"/></>,
  deployment: <><path d="M14 2 3 14h7l-1 8 12-13h-8l1-7Z"/></>,
  decision: <><circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2.5"/></>,
  menu: <path d="M3 7h18M3 16h18"/>,
  close: <path d="m5 5 14 14M19 5 5 19"/>,
  book: <><path d="M4 19V5a2 2 0 0 1 2-2h14v18H6a2 2 0 0 1 0-4h14M8 7h8M8 11h5"/></>,
};

export function Icon({ name, size = 20 }: { name: keyof typeof symbols; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{symbols[name]}</svg>;
}
