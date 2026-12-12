import { CATEGORIES, formatTL } from '../utils/format'

export default function CategoryChart({ expenses }) {
  const totals = {}
  for (const e of expenses) totals[e.category] = (totals[e.category] || 0) + e.amount
  const rows = Object.entries(totals).sort((a, b) => b[1] - a[1])
  const max = rows[0]?.[1] || 1
  const sum = rows.reduce((s, [, v]) => s + v, 0)

  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <h2 className="mb-4 text-lg font-semibold">Kategori dağılımı</h2>
      {rows.length === 0 ? (
        <p className="text-sm text-slate-500">Bu ay için henüz veri yok.</p>
      ) : (
        <ul className="space-y-3">
          {rows.map(([key, value]) => {
            const c = CATEGORIES[key]
            return (
              <li key={key}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{c.emoji} {c.label}</span>
                  <span className="font-medium">
                    {formatTL(value)} <span className="text-slate-400">· %{((value / sum) * 100).toFixed(0)}</span>
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-100">
                  <div className={`h-full rounded-full ${c.bar}`} style={{ width: `${(value / max) * 100}%` }} />
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
