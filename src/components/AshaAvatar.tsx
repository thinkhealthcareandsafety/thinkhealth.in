// Think Health Assistant mark: the brand's speech-bubble tag holding a heartbeat, on a blue disc.
export default function AshaAvatar({ size = 36, online = false }: { size?: number; online?: boolean }) {
  return (
    <span style={{ position: "relative", display: "inline-block", width: size, height: size, flexShrink: 0 }} aria-hidden="true">
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
        <defs>
          <linearGradient id="tha-g" x1="6" y1="4" x2="42" y2="46" gradientUnits="userSpaceOnUse">
            <stop stopColor="#22B0EC" />
            <stop offset="1" stopColor="#0068A0" />
          </linearGradient>
          <linearGradient id="tha-s" x1="24" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fff" stopOpacity=".35" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle cx="24" cy="24" r="24" fill="url(#tha-g)" />
        <circle cx="24" cy="24" r="23.5" stroke="url(#tha-s)" />
        <path d="M14.5 14h19a4 4 0 0 1 4 4v10.5a4 4 0 0 1-4 4H22l-6.2 4.6a.8.8 0 0 1-1.3-.65V32.5a4 4 0 0 1-4-4V18a4 4 0 0 1 4-4Z" fill="#fff" />
        <path d="M15.5 23.6h4.2l1.9-3.9 3 7.4 2.1-4.6h5.8" stroke="#0086C4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M37 9.2l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8Z" fill="#fff" />
      </svg>
      {online && (
        <span style={{ position: "absolute", right: 0, bottom: 0, width: size * 0.28, height: size * 0.28, borderRadius: "50%", background: "#22C55E", boxShadow: "0 0 0 2px #fff" }} />
      )}
    </span>
  );
}
