import { useMemo, useState } from 'react'
import ExpenseForm from './components/ExpenseForm'
import ExpenseList from './components/ExpenseList'
import SummaryCards from './components/SummaryCards'
import CategoryChart from './components/CategoryChart'
import { useLocalStorage } from './hooks/useLocalStorage'
import { downloadCSV, monthLabel, thisMonth } from './utils/format'

// İlk açılışta uygulama boş görünmesin diye birkaç örnek kayıt
const m = thisMonth()
const SAMPLE = [
  { id: 's1', title: 'Haftalık market', amount: 1450.5, category: 'market', date: `${m}-02` },
  { id: 's2', title: 'Elektrik faturası', amount: 890, category: 'fatura', date: `${m}-05` },
  { id: 's3', title: 'İstanbulkart yükleme', amount: 600, category: 'ulasim', date: `${m}-06` },
  { id: 's4', title: 'Arkadaşlarla akşam yemeği', amount: 1120, category: 'yemek', date: `${m}-08` },
  { id: 's5', title: 'Online kurs', amount: 749.9, category: 'egitim', date: `${m}-10` },
]

export default function App() {
  const [expenses, setExpenses] = useLocalStorage('cuzdanim.expenses', SAMPLE)
  const [budget, setBudget] = useLocalStorage('cuzdanim.budget', 10000)
  const [month, setMonth] = useState(thisMonth())
  const [filter, setFilter] = useState('hepsi')
  const [search, setSearch] = useState('')
  const [editing, setEditing] = useState(null)

  const monthExpenses = useMemo(
    () => expenses.filter((e) => e.date.startsWith(month)).sort((a, b) => b.date.localeCompare(a.date)),
    [expenses, month],
  )
  const visible = monthExpenses.filter(
    (e) => (filter === 'hepsi' || e.category === filter) && e.title.toLowerCase().includes(search.toLowerCase()),
  )
  const total = monthExpenses.reduce((s, e) => s + e.amount, 0)

  const handleSave = (data) => {
    if (editing) {
      setExpenses(expenses.map((e) => (e.id === editing.id ? { ...data, id: editing.id } : e)))
      setEditing(null)
    } else {
      setExpenses([...expenses, { ...data, id: crypto.randomUUID() }])
    }
  }

  const handleDelete = (id) => {
    if (editing?.id === id) setEditing(null)
    setExpenses(expenses.filter((e) => e.id !== id))
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-teal">Cüzdanım</p>
          <h1 className="mt-1 text-3xl font-bold sm:text-4xl">{monthLabel(month)}</h1>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="month"
            value={month}
            onChange={(e) => e.target.value && setMonth(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-teal"
            aria-label="Ay seç"
          />
          <button
            onClick={() => downloadCSV(monthExpenses)}
            disabled={monthExpenses.length === 0}
            className="rounded-xl bg-white px-3 py-2 text-sm font-medium ring-1 ring-slate-300 hover:bg-slate-50 disabled:opacity-40"
          >
            ⬇️ CSV indir
          </button>
        </div>
      </header>

      <SummaryCards total={total} count={monthExpenses.length} budget={budget} onBudgetChange={setBudget} />

      <main className="mt-6 grid gap-6 lg:grid-cols-[360px_1fr]">
        <div className="space-y-6">
          <ExpenseForm key={editing?.id ?? 'yeni'} onSave={handleSave} editing={editing} onCancel={() => setEditing(null)} />
          <CategoryChart expenses={monthExpenses} />
        </div>
        <ExpenseList
          expenses={visible}
          filter={filter}
          onFilter={setFilter}
          search={search}
          onSearch={setSearch}
          onEdit={setEditing}
          onDelete={handleDelete}
        />
      </main>

      <footer className="mt-10 text-center text-xs text-slate-400">
        Veriler yalnızca bu tarayıcıda (LocalStorage) saklanır · React + Vite + Tailwind CSS
      </footer>
    </div>
  )
}
