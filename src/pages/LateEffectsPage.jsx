import { useMemo, useState } from 'react'
import { PlusCircle } from 'lucide-react'
import AlertCard from '../components/AlertCard'
import EmptyState from '../components/EmptyState'
import ModalForm from '../components/ModalForm'
import PageHeader from '../components/PageHeader'
import { formatDate } from '../utils/date'

const defaultForm = {
  tanggal: '',
  fatigue: 0,
  nyeri: 0,
  xerostomia: 0,
  disfagia: 0,
  kulit: 0,
  tidur: 0,
  sesak: 0,
  babBak: 0,
  qol: 10,
  catatan: '',
}

const fields = [
  ['fatigue', 'Fatigue'],
  ['nyeri', 'Nyeri'],
  ['xerostomia', 'Xerostomia / Mulut Kering'],
  ['disfagia', 'Disfagia'],
  ['kulit', 'Gangguan Kulit'],
  ['tidur', 'Gangguan Tidur'],
  ['sesak', 'Sesak / Napas'],
  ['babBak', 'Gangguan BAB/BAK'],
]

const LateEffectsPage = ({ lateEffects, onSave }) => {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState(defaultForm)

  const sorted = useMemo(() => [...lateEffects].sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal)), [lateEffects])
  const latest = sorted[0]

  const redFlags = latest
    ? [
        latest.nyeri >= 8 && 'Nyeri tinggi',
        latest.sesak >= 7 && 'Sesak berat',
        latest.qol <= 4 && 'Penurunan kualitas hidup',
        latest.disfagia >= 8 && 'Disfagia berat',
      ].filter(Boolean)
    : []

  const addEntry = (e) => {
    e.preventDefault()
    onSave([{ ...form, id: crypto.randomUUID() }, ...lateEffects])
    setForm(defaultForm)
    setOpen(false)
  }

  const trendText = latest
    ? `Skor fatigue ${latest.fatigue}/10, nyeri ${latest.nyeri}/10, dan kualitas hidup ${latest.qol}/10 pada entri terbaru.`
    : 'Belum ada data trend.'

  return (
    <div className="space-y-4">
      <PageHeader title="Late Effects" subtitle="Catat gejala jangka panjang pasca-radioterapi secara berkala." />

      <button onClick={() => setOpen(true)} className="app-card flex w-full items-center justify-center gap-2 text-brand-700">
        <PlusCircle className="h-4 w-4" /> Tambah Catatan Gejala
      </button>

      {redFlags.length > 0 && (
        <AlertCard
          title="Red Flags"
          tone="danger"
          description={`${redFlags.join(', ')}. Segera lakukan kontrol ke dokter/IGD jika gejala memberat.`}
        />
      )}

      <div className="app-card">
        <h3 className="font-semibold text-slate-700">Trend Summary</h3>
        <p className="mt-1 text-sm text-slate-600">{trendText}</p>
      </div>

      <section className="space-y-2">
        <h3 className="text-sm font-semibold text-slate-700">Riwayat Gejala</h3>
        {sorted.length === 0 && <EmptyState title="Belum ada catatan gejala" description="Tambahkan catatan agar tren bisa dipantau." />}
        {sorted.map((item) => (
          <div key={item.id} className="app-card">
            <p className="text-sm font-semibold text-slate-700">{formatDate(item.tanggal)}</p>
            <div className="mt-2 grid grid-cols-2 gap-2 text-xs text-slate-600">
              {fields.map(([key, label]) => (
                <p key={key}>{label}: {item[key]}/10</p>
              ))}
              <p>Quality of Life: {item.qol}/10</p>
            </div>
            {item.catatan && <p className="mt-2 text-xs text-slate-500">{item.catatan}</p>}
          </div>
        ))}
      </section>

      <ModalForm open={open} onClose={() => setOpen(false)} title="Input Late Effects">
        <form className="space-y-3" onSubmit={addEntry}>
          <label className="block text-sm">
            <span className="text-slate-600">Tanggal</span>
            <input
              required
              type="date"
              value={form.tanggal}
              onChange={(e) => setForm({ ...form, tanggal: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
            />
          </label>

          {fields.map(([key, label]) => (
            <label key={key} className="block text-sm">
              <span className="text-slate-600">{label} (0-10)</span>
              <input
                type="number"
                min="0"
                max="10"
                value={form[key]}
                onChange={(e) => setForm({ ...form, [key]: Number(e.target.value) })}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
              />
            </label>
          ))}

          <label className="block text-sm">
            <span className="text-slate-600">Quality of Life (0-10)</span>
            <input
              type="number"
              min="0"
              max="10"
              value={form.qol}
              onChange={(e) => setForm({ ...form, qol: Number(e.target.value) })}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
            />
          </label>

          <label className="block text-sm">
            <span className="text-slate-600">Catatan</span>
            <textarea
              value={form.catatan}
              onChange={(e) => setForm({ ...form, catatan: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
            />
          </label>

          <button className="w-full rounded-xl bg-brand-600 px-3 py-2 text-sm font-medium text-white">Simpan Gejala</button>
        </form>
      </ModalForm>
    </div>
  )
}

export default LateEffectsPage
