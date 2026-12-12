import { formatTL } from '../utils/format'

export default function SummaryCards({ total, count, budget, onBudgetChange }) {
  const left = budget - total
  const pct = budget > 0 ? Math.min((total / budget) * 100, 100) : 0
  const over = budget > 0 && total > budget
  const barColor = over ? 'bg-rose-500' : pct > 80 ? 'bg-amber-500' : 'bg-teal'

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <div className="rounded-2xl bg-ink p-5 text-paper shadow-sm">
        <p className="text-xs font-medium uppercase tracking-wider text-slate-300">Bu ay toplam</p>
        <p className="mt-2 text-3xl font-bold">{formatTL(total)}</p>
        <p className="mt-1 text-sm text-slate-300">{count} harcama</p>
      </div>

      <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Aylık bütçe</p>
          <label className="flex items-center gap-2 text-sm text-slate-500">
            Bütçe:
            <input
              type="number"
              min="0"
              step="100"
              value={budget}
              onChange={(e) => onBudgetChange(Math.max(0, Number(e.target.value)))}
              className="w-28 rounded-lg border border-slate-300 px-2 py-1 text-right text-ink outline-none focus:border-teal"
              aria-label="Aylık bütçe (TL)"
            />
            ₺
          </label>
        </div>
        <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-slate-100">
          <div className={`h-full rounded-full transition-all duration-500 ${barColor}`} style={{ width: `${pct}%` }} />
        </div>
        <p className={`mt-3 text-sm font-medium ${over ? 'text-rose-600' : 'text-slate-600'}`}>
          {budget === 0
            ? 'Bir bütçe belirle, kalan tutarı takip edelim.'
            : over
              ? `Bütçe ${formatTL(-left)} aşıldı ⚠️`
              : `Kalan: ${formatTL(left)} · %${pct.toFixed(0)} kullanıldı`}
        </p>
      </div>
    </div>
  )
}
