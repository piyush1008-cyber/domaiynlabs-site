"use client";

export function BayoraMeshEmblem() {
  const nodes = [
    { cx: 140, cy: 48, r: 4.5 },
    { cx: 212, cy: 86, r: 5 },
    { cx: 226, cy: 162, r: 4.5 },
    { cx: 174, cy: 224, r: 5 },
    { cx: 98, cy: 220, r: 4.5 },
    { cx: 56, cy: 152, r: 5 },
    { cx: 74, cy: 80, r: 4.5 },
    { cx: 140, cy: 140, r: 8 },
  ];

  return (
    <div className="relative flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
      <svg
        viewBox="0 0 280 280"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="bayoraGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.28" />
            <stop offset="70%" stopColor="#006039" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#006039" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="140" cy="140" r="126" fill="url(#bayoraGlow)" />

        {/* Concentric containment barriers */}
        <circle
          cx="140"
          cy="140"
          r="118"
          fill="none"
          stroke="#d4b872"
          strokeOpacity="0.32"
          strokeWidth="0.9"
          strokeDasharray="6 6"
        />
        <circle
          cx="140"
          cy="140"
          r="92"
          fill="none"
          stroke="#10b981"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <circle
          cx="140"
          cy="140"
          r="56"
          fill="none"
          stroke="#d4b872"
          strokeOpacity="0.4"
          strokeWidth="0.9"
        />

        {/* Interconnected sealed data threads */}
        {nodes.slice(0, 7).map((n, i) => {
          const next = nodes[(i + 1) % 7];
          return (
            <g key={i}>
              <line
                x1={n.cx}
                y1={n.cy}
                x2="140"
                y2="140"
                stroke="#10b981"
                strokeOpacity="0.35"
                strokeWidth="0.9"
              />
              <line
                x1={n.cx}
                y1={n.cy}
                x2={next.cx}
                y2={next.cy}
                stroke="#d4b872"
                strokeOpacity="0.26"
                strokeWidth="0.8"
              />
            </g>
          );
        })}

        {/* Protected footprint nodes */}
        {nodes.map((n, i) => (
          <g key={`node-${i}`}>
            <circle
              cx={n.cx}
              cy={n.cy}
              r={n.r + 5}
              fill="none"
              stroke={i === 7 ? "#d4b872" : "#10b981"}
              strokeOpacity={i === 7 ? 0.8 : 0.4}
              strokeWidth="1"
            />
            <circle
              cx={n.cx}
              cy={n.cy}
              r={n.r}
              fill={i === 7 ? "#d4b872" : "#34d399"}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
