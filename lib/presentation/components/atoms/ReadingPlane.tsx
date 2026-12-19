import { PaperPlane } from "./PaperPlane";

/** The tip tracks reading progress. Clipping keeps the wake inside the paper. */
export function ReadingPlane() {
  return (
    <div className="flight-window" aria-hidden="true" dir="ltr">
      <div className="flight-course">
        <div className="flight-bearing">
          <svg
            viewBox="0 0 160 42"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              d="M2 25 C22 32 42 13 61 19 S84 34 85 23 C86 9 61 19 75 25 S104 28 121 23"
              strokeWidth="1.7"
              strokeDasharray="4.3 5.5"
            />
            <g
              transform="translate(140 21) rotate(25) scale(.5) translate(-68 -70)"
              fill="var(--header-paper)"
              strokeWidth="4.2"
            >
              <PaperPlane />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
