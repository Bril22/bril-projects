import type { FlowStep } from "@/content/projects";

const WIDTH = 220;
const HEIGHT = 130;
const COLUMNS = [40, 290, 540];
const ROWS = [150, 350];

const position = (index: number) =>
  index < 3 ? { x: COLUMNS[index], y: ROWS[0] } : { x: COLUMNS[5 - index], y: ROWS[1] };

export function FlowDiagram({ steps, label }: { steps: FlowStep[]; label: string }) {
  return (
    <svg viewBox="0 0 800 600" role="img" aria-label={label} className="h-full w-full">
      <path
        d="M262 215h24m-9-9 9 9-9 9M512 215h24m-9-9 9 9-9 9M650 283v62m-9-9 9 9 9-9M538 415h-24m9-9-9 9 9 9M288 415h-24m9-9-9 9 9 9"
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-paper"
      />
      {steps.map((step, index) => {
        const { x, y } = position(index);
        const words = step.label.split(" ");
        const lines = words.length > 2 ? [words.slice(0, 2).join(" "), words.slice(2).join(" ")] : words;
        return (
          <g key={step.label}>
            <rect
              x={x}
              y={y}
              width={WIDTH}
              height={HEIGHT}
              rx="18"
              strokeWidth="2"
              className={step.highlight ? "fill-accent stroke-accent" : "fill-ink stroke-rule"}
            />
            <text
              x={x + WIDTH / 2}
              y={y + HEIGHT / 2}
              fontSize="30"
              textAnchor="middle"
              className={step.highlight ? "fill-ink" : "fill-paper"}
            >
              {lines.map((line, lineIndex) => (
                <tspan key={line} x={x + WIDTH / 2} dy={lineIndex === 0 ? (lines.length === 1 ? 10 : -7) : 36}>
                  {line}
                </tspan>
              ))}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
