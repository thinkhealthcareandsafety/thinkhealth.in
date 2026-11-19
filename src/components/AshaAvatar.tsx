// Asha, the Think Health assistant: a heart with a heartbeat line, in brand blue.
export default function AshaAvatar({ size = 36, online = false }: { size?: number; online?: boolean }) {
  return (
    <span style={{ position: "relative", display: "inline-block", width: size, height: size, flexShrink: 0 }} aria-hidden="true">
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
        <defs>
          <linearGradient id="asha-g" x1="8" y1="4" x2="42" y2="46" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1AA3E0" />
            <stop offset="1" stopColor="#006FA3" />
          </linearGradient>
        </defs>
        <circle cx="24" cy="24" r="24" fill="url(#asha-g)" />
        <path d="M24 35.5s-11-6.6-11-14.2A6.3 6.3 0 0 1 24 17.6a6.3 6.3 0 0 1 11 3.7c0 7.6-11 14.2-11 14.2Z" fill="#fff" />
        <path d="M14.5 25.2h5.2l2.1-4.4 3.2 8.2 2.3-5.1h6.2" stroke="#0086C4" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {online && (
        <span style={{ position: "absolute", right: 0, bottom: 0, width: size * 0.28, height: size * 0.28, borderRadius: "50%", background: "#22C55E", boxShadow: "0 0 0 2px var(--midnight)" }} />
      )}
    </span>
  );
}
