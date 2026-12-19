import { PaperPlane } from "./PaperPlane";

/** Two arcs keep the lower half of the postal seal upright. */
export function Postmark({ name, role }: { name: string; role: string }) {
  return (
    <svg
      aria-hidden="true"
      className="postmark"
      viewBox="0 0 262 136"
      fill="none"
      stroke="currentColor"
    >
      <defs>
        <path id="seal-top" d="M22 68a46 46 0 0 1 92 0" />
        <path id="seal-bottom" d="M13 68a55 55 0 0 0 110 0" />
      </defs>
      <g transform="rotate(-16 68 68)">
        <circle cx="68" cy="68" r="63" strokeWidth="2.6" />
        <circle cx="68" cy="68" r="59.5" />
        <circle cx="68" cy="68" r="40" strokeWidth="1.7" />
        <circle cx="68" cy="68" r="36.5" />
        <g
          fill="currentColor"
          stroke="none"
          fontWeight="800"
          textAnchor="middle"
        >
          <text fontSize="13.8" letterSpacing="2">
            <textPath href="#seal-top" startOffset="50%">
              {name.toUpperCase()}
            </textPath>
          </text>
          <text fontSize="11.6" letterSpacing="1.4">
            <textPath href="#seal-bottom" startOffset="50%">
              {role.toUpperCase()}
            </textPath>
          </text>
          <circle cx="18" cy="65" r="2.6" />
          <circle cx="118" cy="65" r="2.6" />
        </g>
        <g
          className="seal-plane"
          transform="rotate(10 68 68)"
          strokeWidth="2.8"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <PaperPlane />
        </g>
      </g>
      <g className="seal-waves" strokeWidth="2.4" strokeLinecap="round">
        {[42, 55, 68, 81, 94].map((y) => (
          <path
            key={y}
            pathLength="1"
            d={`M139 ${y}c24 -16 39 15 64 -1s36 11 56 1`}
          />
        ))}
      </g>
    </svg>
  );
}
