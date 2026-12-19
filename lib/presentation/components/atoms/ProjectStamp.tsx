import type { ReactNode } from "react";

// All the lines share a dash cycle, so an illustration only needs one transition.
function engraving(ink: string, lines: string) {
  return {
    ink,
    artwork: (
      <g className="plate-lines">
        <path
          pathLength="1"
          strokeLinejoin="round"
          strokeLinecap="round"
          d={lines}
        />
      </g>
    ),
  };
}

// A small collection of printing plates. The key is the stable project ID,
// so sorting or translating projects keeps their original artwork.
function plate(id: string): { ink: string; artwork: ReactNode } {
  switch (id) {
    case "semiya":
      return engraving(
        "#2648df",
        Array.from(
          { length: 10 },
          (_, i) =>
            `M16 ${75 + 4 * i} C35 ${74 + 4 * i} 35 ${36 + 6 * i} 56 ${49 + 5 * i} S79 ${75 + 2 * i} 104 ${18 + 5 * i}`,
        ).join(" "),
      );
    case "brandscope":
      return engraving(
        "#126553",
        Array.from(
          { length: 6 },
          (_, i) =>
            `M${16 + i * 5} 98 V58 a${31 - i * 5} ${31 - i * 5} 0 0 1 ${62 - i * 10} 0 V98 M${104 - i * 5} 36 V76 a${31 - i * 5} ${31 - i * 5} 0 0 1 ${-62 + i * 10} 0 V36`,
        ).join(" "),
      );
    case "leads-hub":
      return engraving(
        "#80452d",
        Array.from(
          { length: 9 },
          (_, i) =>
            `M${15 + i * 4} ${32 + i * 9} q${45 - i * 4} -22 ${90 - i * 8} 0 q${-45 + i * 4} 22 ${-90 + i * 8} 0Z`,
        ).join(" "),
      );
    case "quiz-studio":
      return engraving(
        "#6c42a3",
        "M60 17 81 38 60 59 39 38Z M60 25 73 38 60 51 47 38Z M60 33 65 38 60 43 55 38Z M60 59V69H32V77 M60 69H88V77 M14 95 32 77 50 95 32 113Z M22 95 32 85 42 95 32 105Z M70 95 88 77 106 95 88 113Z M78 95 88 85 98 95 88 105Z",
      );
    case "eateasily-crm":
      return engraving(
        "#23465b",
        Array.from(
          { length: 5 },
          (_, i) =>
            `M${14 + i * 4} 67 a${30 - i * 4} ${44 - i * 4} 0 1 0 ${60 - i * 8} 0 a${30 - i * 4} ${44 - i * 4} 0 1 0 ${-60 + i * 8} 0 M${46 + i * 4} 67 a${30 - i * 4} ${44 - i * 4} 0 1 0 ${60 - i * 8} 0 a${30 - i * 4} ${44 - i * 4} 0 1 0 ${-60 + i * 8} 0`,
        ).join(" "),
      );
    case "assistant":
      return {
        ink: "#9b3455",
        artwork: (
          <g className="rosette">
            {Array.from({ length: 8 }, (_, i) => (
              <path
                key={i}
                transform={`rotate(${i * 45} 60 67)`}
                d="M60 18 Q61 48 87 49 Q66 52 60 65 Q44 43 60 18Z"
              />
            ))}
          </g>
        ),
      };
    case "instagram-brain":
      return engraving(
        "#633ba7",
        Array.from(
          { length: 7 },
          (_, i) =>
            `M${25 + i * 4} ${22 + i * 7} L${103 - i * 8} 67 ${25 + i * 4} ${112 - i * 7} Z`,
        ).join(" "),
      );
    case "hamresan":
      return engraving(
        "#2452bb",
        "M15 37H105V97H15Z M15 37 60 74 105 37 M15 44 60 81 105 44 M15 51 60 88 105 51 M15 97 46 70 M105 97 74 70 M15 90 42 67 M105 90 78 67 M25 97 50 74 M95 97 70 74 M24 37 60 67 96 37 M33 37 60 60 87 37 M42 37 60 53 78 37 M51 37 60 46 69 37",
      );
    case "1":
      return {
        ink: "#2648df",
        artwork: (
          <g className="plate-lines">
            {Array.from({ length: 13 }, (_, i) => (
              <path
                pathLength="1"
                key={i}
                d={`M13 ${44 + i * 4} C46 ${42 + i * 4} 44 ${-6 + i * 5} 65 ${40 + i * 4} S81 ${91 + i * 3} 107 ${55 + i * 4}`}
              />
            ))}
          </g>
        ),
      };
    case "eateasily":
      return {
        ink: "#b33721",
        artwork: (
          <g className="rosette">
            {Array.from({ length: 12 }, (_, i) => (
              <ellipse
                key={i}
                cx="60"
                cy="67"
                rx="43"
                ry="17"
                transform={`rotate(${i * 15} 60 67)`}
              />
            ))}
          </g>
        ),
      };
    case "7":
      return {
        ink: "#136550",
        artwork: (
          <g className="plate-lines">
            {Array.from({ length: 8 }, (_, i) => (
              <path
                pathLength="1"
                key={i}
                d={`M60 ${19 + i * 7} 103 ${43 + i * 7} 60 ${67 + i * 7} 17 ${43 + i * 7}Z`}
              />
            ))}
          </g>
        ),
      };
    case "galaxy-phone":
      return engraving(
        "#35418b",
        "M43 20H77Q87 20 87 30V104Q87 114 77 114H43Q33 114 33 104V30Q33 20 43 20Z M38 35H82V99H38Z M54 27H66 M52 106H68 M46 46H56V56H46Z M64 46H74V56H64Z M46 64H56V74H46Z M64 64H74V74H64Z M46 89H74 M26 46Q13 59 26 72 M21 40Q2 59 21 78 M94 46Q107 59 94 72 M99 40Q118 59 99 78",
      );
    case "8":
      return {
        ink: "#8b4b1f",
        artwork: (
          <g transform="translate(60 67)">
            <circle r="41" />
            <circle r="32" strokeWidth="5" strokeDasharray="1.5 3.53" />
            <circle r="5" fill="currentColor" />
            <path
              className="watch-hands"
              d="M-19 -13 0 0 15 -20"
              strokeWidth="4"
            />
            <path d="M0 0 24 11 M-15 -39 V-51h30v12 M-15 39v12h30V39" />
          </g>
        ),
      };
    case "9":
      return {
        ink: "#6737ae",
        artwork: (
          <g className="rosette">
            {Array.from({ length: 11 }, (_, i) => (
              <ellipse
                key={i}
                cx={43 + i * 3.5}
                cy={48 + i * 4}
                rx="28"
                ry="22"
                transform={`rotate(-36 ${43 + i * 3.5} ${48 + i * 4})`}
              />
            ))}
          </g>
        ),
      };
    case "10":
      return {
        ink: "#a7324c",
        artwork: (
          <g className="rosette">
            {Array.from({ length: 10 }, (_, i) => (
              <rect
                key={i}
                width={81 - i * 5}
                height={81 - i * 5}
                x={19.5 + i * 2.5}
                y={26.5 + i * 2.5}
                transform={`rotate(${i * 6} 60 67)`}
              />
            ))}
          </g>
        ),
      };
    default:
      return {
        ink: "#244057",
        artwork: (
          <g className="rosette">
            {Array.from({ length: 9 }, (_, i) => (
              <circle
                key={i}
                cx={33 + (i % 3) * 27}
                cy={40 + Math.floor(i / 3) * 27}
                r="11"
                strokeWidth={2 + (i % 3) * 2}
              />
            ))}
          </g>
        ),
      };
  }
}

export function ProjectStamp({ id }: { id: string }) {
  const { ink, artwork } = plate(id);
  return (
    <span className="project-art" aria-hidden="true">
      <span className="mini-print perforated" style={{ backgroundColor: ink }}>
        <svg
          viewBox="0 0 120 134"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <rect x="7" y="7" width="106" height="120" strokeWidth="1.3" />
          {artwork}
        </svg>
      </span>
    </span>
  );
}
