import { useState } from 'react'
import { CATEGORIES, today } from '../utils/format'

const empty = { title: '', amount: '', category: 'market', date: today() }

export default function ExpenseForm({ onSave, editing, onCancel }) {
  // Düzenleme modundaysa form o harcamayla dolu başlar (App, key ile formu yeniden kurar)
  const [form, setForm] = useState(editing ? { ...editing, amount: String(editing.amount) } : empty)
  const [error, setError] = useState('')

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const amount = parseFloat(String(form.amount).replace(',', '.'))
    if (!form.title.trim()) return setError('Lütfen bir açıklama yaz.')
    if (!amount || amount <= 0) return setError('Tutar 0’dan büyük olmalı.')
    onSave({ ...form, title: form.title.trim(), amount })
    setForm({ ...empty, category: form.category, date: form.date })
    setError('')
  }

  const input =
    'w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-teal focus:ring-2 focus:ring-teal/20'

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <h2 className="mb-4 text-lg font-semibold">{editing ? 'Harcamayı düzenle' : 'Yeni harcama'}</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="sm:col-span-2">
          <span className="mb-1 block text-xs font-medium text-slate-500">Açıklama</span>
          <input className={input} placeholder="Örn. Haftalık market alışverişi" value={form.title} onChange={update('title')} />
        </label>
        <label>
          <span className="mb-1 block text-xs font-medium text-slate-500">Tutar (₺)</span>
          <input className={input} inputMode="decimal" placeholder="0,00" value={form.amount} onChange={update('amount')} />
        </label>
        <label>
          <span className="mb-1 block text-xs font-medium text-slate-500">Tarih</span>
          <input type="date" className={input} value={form.date} onChange={update('date')} />
        </label>
        <label className="sm:col-span-2">
          <span className="mb-1 block text-xs font-medium text-slate-500">Kategori</span>
          <select className={input} value={form.category} onChange={update('category')}>
            {Object.entries(CATEGORIES).map(([key, c]) => (
              <option key={key} value={key}>
                {c.emoji} {c.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      {error && <p className="mt-3 text-sm text-rose-600" role="alert">{error}</p>}
      <div className="mt-4 flex gap-2">
        <button className="flex-1 rounded-xl bg-teal px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal/90">
          {editing ? 'Kaydet' : 'Ekle'}
        </button>
        {editing && (
          <button type="button" onClick={onCancel} className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-600 ring-1 ring-slate-300 hover:bg-slate-50">
            Vazgeç
          </button>
        )}
      </div>
    </form>
  )
}
