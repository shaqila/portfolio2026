// Site Doctor's core problem, drawn from the three real readings in the
// project README: one unchanged page scored 51, 57 and 63 across eight runs.
// Only those three values are plotted; nothing is simulated.
const MIN = 45;
const MAX = 70;
const W = 420;
const PAD = 24;
const x = (v: number) => PAD + ((v - MIN) / (MAX - MIN)) * (W - PAD * 2);
const readings = [51, 57, 63];
const ticks = [45, 50, 55, 60, 65, 70];

export default function NoiseChart() {
  return (
    <figure className="rounded-xl border border-line bg-surface p-5 sm:p-6">
      <p className="text-sm font-semibold">
        Same page, no changes, eight PageSpeed runs
      </p>
      <p className="text-sm text-muted">Performance score, three of the readings</p>
      <svg
        viewBox={`0 0 ${W} 150`}
        className="mt-4 h-auto w-full"
        role="img"
        aria-labelledby="noise-title"
      >
        <title id="noise-title">
          Scores of 51, 57 and 63 for the same unchanged page. A 4 point gain
          after a fix sits well inside that spread.
        </title>

        {/* noise band */}
        <rect
          x={x(51)}
          y={30}
          width={x(63) - x(51)}
          height={44}
          rx={4}
          fill="var(--line)"
        />
        <text x={x(57)} y={22} textAnchor="middle" fontSize="14" fill="var(--muted)">
          normal noise: 12 points
        </text>

        {readings.map((v) => (
          <g key={v}>
            <circle cx={x(v)} cy={52} r={7} fill="var(--ink)" stroke="var(--surface)" strokeWidth={2}>
              <title>{`Score ${v}`}</title>
            </circle>
          </g>
        ))}

        {/* the misleading claim */}
        <line x1={x(57)} x2={x(61)} y1={96} y2={96} stroke="var(--signal)" strokeWidth={4} strokeLinecap="round" />
        <text x={x(61) + 10} y={100} fontSize="15" fontWeight={600} fill="var(--ink)">
          “+4 after my fix”
        </text>

        {/* axis */}
        <line x1={PAD} x2={W - PAD} y1={124} y2={124} stroke="var(--line)" strokeWidth={1} />
        {ticks.map((t) => (
          <text key={t} x={x(t)} y={142} textAnchor="middle" fontSize="14" fill="var(--muted)">
            {t}
          </text>
        ))}
      </svg>
      <figcaption className="mt-2 text-sm text-muted">
        So Site Doctor never subtracts two scores. It tests the change against
        the page’s own noise.
      </figcaption>
    </figure>
  );
}
