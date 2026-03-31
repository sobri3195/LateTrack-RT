import { useMemo, useState } from 'react'
import { CalendarPlus, Pencil, Trash2 } from 'lucide-react'
import EmptyState from '../components/EmptyState'
import ModalForm from '../components/ModalForm'
import PageHeader from '../components/PageHeader'
import { dayLabel, formatDate } from '../utils/date'

const initialForm = { tanggal: '', jenis: '', dokterKlinik: '', catatan: '', selesai: false }

const FollowUpPage = ({ followUps, onSave }) => {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState(initialForm)
  const [editingId, setEditingId] = useState(null)

  const sorted = useMemo(() => [...followUps].sort((a, b) => new Date(a.tanggal) - new Date(b.tanggal)), [followUps])
  const upcoming = sorted.filter((item) => new Date(item.tanggal) >= new Date())
  const past = sorted.filter((item) => new Date(item.tanggal) < new Date())

  const submit = (e) => {
    e.preventDefault()
    const payload = { ...form, id: editingId ?? crypto.randomUUID() }
    const updated = editingId
      ? followUps.map((item) => (item.id === editingId ? payload : item))
      : [...followUps, payload]
    onSave(updated)
    setOpen(false)
    setForm(initialForm)
    setEditingId(null)
  }

  const startEdit = (item) => {
    setForm(item)
    setEditingId(item.id)
    setOpen(true)
  }

  const remove = (id) => onSave(followUps.filter((item) => item.id !== id))

  const toggleDone = (id) =>
    onSave(followUps.map((item) => (item.id === id ? { ...item, selesai: !item.selesai } : item)))

  const badgeClass = (date) => {
    const label = dayLabel(date)
    if (label === 'Hari ini') return 'bg-emerald-100 text-emerald-700'
    if (label === 'Besok') return 'bg-blue-100 text-blue-700'
    if (label === 'Lewat') return 'bg-rose-100 text-rose-700'
    return 'bg-slate-100 text-slate-600'
  }

  const renderItem = (item) => (
    <div key={item.id} className="app-card">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-semibold text-slate-700">{item.jenis}</p>
          <p className="text-sm text-slate-500">{formatDate(item.tanggal)} • {item.dokterKlinik}</p>
          {item.catatan && <p className="mt-1 text-xs text-slate-500">{item.catatan}</p>}
        </div>
        <span className={`chip ${badgeClass(item.tanggal)}`}>{dayLabel(item.tanggal) ?? 'Terjadwal'}</span>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <button className="chip bg-slate-100 text-slate-600" onClick={() => toggleDone(item.id)}>
          {item.selesai ? 'Selesai' : 'Belum selesai'}
        </button>
        <button className="chip bg-blue-100 text-blue-700" onClick={() => startEdit(item)}>
          <Pencil className="mr-1 h-3 w-3" /> Edit
        </button>
        <button className="chip bg-rose-100 text-rose-700" onClick={() => remove(item.id)}>
          <Trash2 className="mr-1 h-3 w-3" /> Hapus
        </button>
      </div>
    </div>
  )

  return (
    <div className="space-y-4">
      <PageHeader title="Follow-up" subtitle="Kelola jadwal kontrol agar pemantauan tetap konsisten." />

      <button onClick={() => setOpen(true)} className="app-card flex w-full items-center justify-center gap-2 text-brand-700">
        <CalendarPlus className="h-4 w-4" /> Tambah Jadwal Follow-up
      </button>

      <section className="space-y-2">
        <h3 className="text-sm font-semibold text-slate-700">Upcoming Follow-up</h3>
        {upcoming.length ? upcoming.map(renderItem) : <EmptyState title="Belum ada jadwal mendatang" description="Tambahkan jadwal kontrol berikutnya." />}
      </section>

      <section className="space-y-2">
        <h3 className="text-sm font-semibold text-slate-700">Past Visits</h3>
        {past.length ? past.map(renderItem) : <EmptyState title="Belum ada kunjungan lewat" description="Riwayat kontrol akan muncul di sini." />}
      </section>

      <ModalForm open={open} onClose={() => setOpen(false)} title={editingId ? 'Edit Follow-up' : 'Tambah Follow-up'}>
        <form className="space-y-3" onSubmit={submit}>
          {[
            ['tanggal', 'Tanggal Kontrol', 'date'],
            ['jenis', 'Jenis Kontrol', 'text'],
            ['dokterKlinik', 'Dokter/Klinik', 'text'],
          ].map(([key, label, type]) => (
            <label key={key} className="block text-sm">
              <span className="text-slate-600">{label}</span>
              <input
                required
                type={type}
                value={form[key]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
              />
            </label>
          ))}
          <label className="block text-sm">
            <span className="text-slate-600">Catatan</span>
            <textarea
              value={form.catatan}
              onChange={(e) => setForm({ ...form, catatan: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
            />
          </label>
          <button className="w-full rounded-xl bg-brand-600 px-3 py-2 text-sm font-medium text-white">Simpan</button>
        </form>
      </ModalForm>
    </div>
  )
}

export default FollowUpPage
