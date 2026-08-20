/**
 * VYR — the VYR UP mascot.
 * An original character: a rounded river-pebble body, a tall curved antenna
 * ending in a signal dot, a wide observant eye and a small notch mouth.
 * Silhouette stays recognizable at 20px (logo) and 200px (hero).
 */
export type MascotState =
  | "idle"
  | "curious"
  | "analysing"
  | "thinking"
  | "discovery"
  | "cheer"
  | "success"
  | "alert"
  | "error"
  | "celebrate";

const EYES: Record<MascotState, { ry: number; cy: number; shift: number }> = {
  idle: { ry: 7, cy: 0, shift: 0 },
  curious: { ry: 8.5, cy: -1, shift: 2.5 },
  analysing: { ry: 4, cy: 0, shift: 3 },
  thinking: { ry: 3, cy: 1, shift: -3 },
  discovery: { ry: 9.5, cy: -1.5, shift: 0 },
  cheer: { ry: 6, cy: 0, shift: 0 },
  success: { ry: 2.5, cy: -2, shift: 0 },
  alert: { ry: 9, cy: 0, shift: 0 },
  error: { ry: 3, cy: 2, shift: 0 },
  celebrate: { ry: 2.5, cy: -2, shift: 0 },
};

function Mouth({ state }: { state: MascotState }) {
  switch (state) {
    case "success":
    case "celebrate":
    case "cheer":
      return <path d="M44 66 q8 9 16 0" fill="none" strokeWidth="3.4" strokeLinecap="round" />;
    case "error":
      return <path d="M44 70 q8 -8 16 0" fill="none" strokeWidth="3.4" strokeLinecap="round" />;
    case "alert":
      return <ellipse cx="52" cy="68" rx="4.5" ry="5.5" fill="none" strokeWidth="3" />;
    case "thinking":
    case "analysing":
      return <path d="M45 67 h13" fill="none" strokeWidth="3.4" strokeLinecap="round" />;
    default:
      return <path d="M45 66 q7 6 13 0" fill="none" strokeWidth="3.4" strokeLinecap="round" />;
  }
}

export function Mascot({
  state = "idle",
  size = 96,
  className = "",
  float = false,
}: {
  state?: MascotState;
  size?: number;
  className?: string;
  float?: boolean;
}) {
  const eye = EYES[state] ?? EYES.idle;
  const label = `Vyr, mascotte VYR UP (${state})`;
  return (
    <svg
      viewBox="0 0 104 116"
      width={size}
      height={(size * 116) / 104}
      role="img"
      aria-label={label}
      className={`${float ? "animate-float" : ""} ${className}`}
    >
      <defs>
        <linearGradient id="vyr-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="oklch(0.83 0.11 74)" />
          <stop offset="58%" stopColor="oklch(0.63 0.15 40)" />
          <stop offset="100%" stopColor="oklch(0.5 0.11 350)" />
        </linearGradient>
      </defs>
      {/* antenna */}
      <path
        d="M52 34 C50 22 58 16 66 12"
        fill="none"
        stroke="oklch(0.42 0.05 45)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle
        cx="68"
        cy="10"
        r="6.5"
        fill="oklch(0.79 0.13 76)"
        stroke="oklch(0.3 0.03 55)"
        strokeWidth="2.5"
      />
      {/* body: pebble with a soft flat base */}
      <path
        d="M52 30 C77 30 92 48 92 70 C92 92 76 104 52 104 C28 104 12 92 12 70 C12 48 27 30 52 30 Z"
        fill="url(#vyr-body)"
        stroke="oklch(0.28 0.03 50)"
        strokeWidth="3.2"
      />
      {/* little arms */}
      <path
        d="M12 76 q-8 4 -9 12"
        fill="none"
        stroke="oklch(0.28 0.03 50)"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d={state === "celebrate" ? "M92 70 q10 -8 12 -18" : "M92 76 q8 4 9 12"}
        fill="none"
        stroke="oklch(0.28 0.03 50)"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* face plate */}
      <ellipse cx="52" cy="60" rx="30" ry="26" fill="oklch(0.975 0.014 84)" opacity="0.94" />
      <g stroke="oklch(0.24 0.03 52)" fill="oklch(0.24 0.03 52)">
        <ellipse cx={40 + eye.shift} cy={54 + eye.cy} rx="4.2" ry={eye.ry} />
        <ellipse cx={64 + eye.shift} cy={54 + eye.cy} rx="4.2" ry={eye.ry} />
        <Mouth state={state} />
      </g>
      {(state === "celebrate" || state === "success") && (
        <g fill="oklch(0.79 0.13 76)">
          <circle cx="16" cy="34" r="3" />
          <circle cx="90" cy="40" r="2.4" />
          <circle cx="78" cy="24" r="2" />
        </g>
      )}
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <Mascot size={30} state="idle" />
      <span className="font-display text-xl font-semibold tracking-tight">
        VYR<span className="text-clay"> UP</span>
      </span>
    </span>
  );
}