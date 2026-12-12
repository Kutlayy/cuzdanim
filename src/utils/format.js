export const CATEGORIES = {
  market:    { label: 'Market',    emoji: '🛒', badge: 'bg-emerald-100 text-emerald-800', bar: 'bg-emerald-500' },
  ulasim:    { label: 'Ulaşım',    emoji: '🚌', badge: 'bg-sky-100 text-sky-800',         bar: 'bg-sky-500' },
  fatura:    { label: 'Fatura',    emoji: '💡', badge: 'bg-amber-100 text-amber-800',     bar: 'bg-amber-500' },
  yemek:     { label: 'Yemek',     emoji: '🍽️', badge: 'bg-orange-100 text-orange-800',   bar: 'bg-orange-500' },
  eglence:   { label: 'Eğlence',   emoji: '🎬', badge: 'bg-fuchsia-100 text-fuchsia-800', bar: 'bg-fuchsia-500' },
  saglik:    { label: 'Sağlık',    emoji: '💊', badge: 'bg-rose-100 text-rose-800',       bar: 'bg-rose-500' },
  egitim:    { label: 'Eğitim',    emoji: '📚', badge: 'bg-indigo-100 text-indigo-800',   bar: 'bg-indigo-500' },
  diger:     { label: 'Diğer',     emoji: '📦', badge: 'bg-slate-200 text-slate-700',     bar: 'bg-slate-500' },
}

const tl = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' })
export const formatTL = (n) => tl.format(n)

export const formatDate = (iso) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' })

export const today = () => new Date().toISOString().slice(0, 10)
export const thisMonth = () => today().slice(0, 7) // "2026-12"

export const monthLabel = (ym) =>
  new Date(ym + '-01T00:00:00').toLocaleDateString('tr-TR', { month: 'long', year: 'numeric' })

/** Harcamaları CSV olarak indirir (Excel'de açılabilir). */
export function downloadCSV(expenses) {
  const header = 'Tarih;Açıklama;Kategori;Tutar'
  const rows = expenses.map((e) =>
    [e.date, `"${e.title.replace(/"/g, '""')}"`, CATEGORIES[e.category]?.label ?? e.category, e.amount.toFixed(2).replace('.', ',')].join(';'),
  )
  const blob = new Blob(['\uFEFF' + [header, ...rows].join('\n')], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'harcamalar.csv'
  a.click()
  URL.revokeObjectURL(url)
}
