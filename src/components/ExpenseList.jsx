import { CATEGORIES, formatDate, formatTL } from '../utils/format'

export default function ExpenseList({ expenses, filter, onFilter, search, onSearch, onEdit, onDelete }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">Harcamalar</h2>
        <input
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Ara…"
          className="w-40 rounded-lg border border-slate-300 px-3 py-1.5 text-sm outline-none focus:border-teal"
          aria-label="Harcamalarda ara"
        />
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {[['hepsi', { label: 'Hepsi', emoji: '' }], ...Object.entries(CATEGORIES)].map(([key, c]) => (
          <button
            key={key}
            onClick={() => onFilter(key)}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              filter === key ? 'bg-ink text-paper' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {c.emoji} {c.label}
          </button>
        ))}
      </div>

      {expenses.length === 0 ? (
        <div className="py-10 text-center text-slate-500">
          <p className="text-3xl">🪙</p>
          <p className="mt-2 text-sm">Gösterilecek harcama yok.</p>
        </div>
      ) : (
        <ul className="divide-y divide-slate-100">
          {expenses.map((e) => {
            const c = CATEGORIES[e.category]
            return (
              <li key={e.id} className="group flex items-center gap-3 py-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-slate-50 text-lg">{c.emoji}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{e.title}</p>
                  <p className="text-xs text-slate-500">
                    <span className={`mr-2 rounded-full px-2 py-0.5 font-medium ${c.badge}`}>{c.label}</span>
                    {formatDate(e.date)}
                  </p>
                </div>
                <p className="font-semibold tabular-nums">{formatTL(e.amount)}</p>
                <div className="flex gap-1 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100">
                  <button onClick={() => onEdit(e)} className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100" title="Düzenle" aria-label="Düzenle">✏️</button>
                  <button onClick={() => onDelete(e.id)} className="rounded-lg p-1.5 text-slate-500 hover:bg-rose-50" title="Sil" aria-label="Sil">🗑️</button>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
