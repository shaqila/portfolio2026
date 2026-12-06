// Illustration of the PRD-to-prototype idea with a made-up feature.
// Left: the kind of spec a PM writes. Right: what comes back.
const rows = [
  { name: "PT Sinar Jaya", due: "12 days overdue", amount: "Rp4.200.000", on: true },
  { name: "CV Mitra Abadi", due: "5 days overdue", amount: "Rp1.150.000", on: true },
  { name: "Toko Rahayu", due: "Due today", amount: "Rp780.000", on: false },
];

export default function PrdMock() {
  return (
    <figure className="grid gap-3">
      <div className="rounded-xl border border-line bg-surface p-4">
        <p className="font-mono text-xs text-muted">spec.md</p>
        <p className="mt-2 font-semibold">Bulk payment reminder</p>
        <p className="mt-1 text-sm leading-snug text-muted">
          Users pick overdue invoices and send one reminder to every customer.
          Show how many are selected.
        </p>
      </div>

      <div className="rounded-xl border-2 border-ink bg-surface p-4">
        <div className="flex items-center justify-between">
          <p className="font-mono text-xs text-muted">prototype</p>
          <p className="text-xs text-muted">clickable link</p>
        </div>
        <ul className="mt-3 divide-y divide-line text-sm">
          {rows.map((r) => (
            <li key={r.name} className="flex items-center gap-3 py-2">
              <span
                aria-hidden="true"
                className={`h-4 w-4 shrink-0 rounded-sm border ${
                  r.on ? "border-ink bg-ink" : "border-muted"
                }`}
              />
              <span className="min-w-0 flex-1 truncate">{r.name}</span>
              <span className="hidden text-muted sm:inline">{r.due}</span>
              <span className="tabular-nums">{r.amount}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 inline-block rounded-md bg-signal px-3 py-1.5 text-sm font-medium text-on-signal">
          Send reminder (2)
        </p>
      </div>
      <figcaption className="text-sm text-muted">
        Illustration with a made-up feature. Real prototypes use the company’s
        design system components.
      </figcaption>
    </figure>
  );
}
