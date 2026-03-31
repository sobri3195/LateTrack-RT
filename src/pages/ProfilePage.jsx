import { useMemo, useState } from 'react'
import { Printer, RotateCcw } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { daysSince, formatDate } from '../utils/date'

const ProfilePage = ({ profile, onSave, onReset, followUps, lateEffects }) => {
  const [form, setForm] = useState(profile)

  const insights = useMemo(() => {
    const total = followUps.length
    const latest = [...lateEffects].sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal))[0]
    const effectCounts = lateEffects.reduce(
      (acc, item) => {
        const map = {
          Fatigue: item.fatigue,
          Nyeri: item.nyeri,
          Xerostomia: item.xerostomia,
          Disfagia: item.disfagia,
        }
        const key = Object.entries(map).sort((a, b) => b[1] - a[1])[0][0]
        acc[key] = (acc[key] ?? 0) + 1
        return acc
      },
      {},
    )

    const topEffect = Object.entries(effectCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '-'
    const lastRedFlag = latest && (latest.nyeri >= 8 || latest.sesak >= 7 || latest.qol <= 4 || latest.disfagia >= 8)
    return {
      total,
      topEffect,
      lastRedFlag: lastRedFlag ? formatDate(latest.tanggal) : 'Tidak ada',
      hariSejakRT: daysSince(profile.tanggalSelesaiRT),
    }
  }, [followUps, lateEffects, profile.tanggalSelesaiRT])

  const fields = [
    ['nama', 'Nama'],
    ['usia', 'Usia'],
    ['jenisKanker', 'Jenis Kanker'],
    ['lokasiRadiasi', 'Lokasi Radiasi'],
    ['tanggalSelesaiRT', 'Tanggal Selesai Radioterapi', 'date'],
    ['rumahSakit', 'Rumah Sakit'],
    ['nomorKontak', 'Nomor Kontak'],
  ]

  return (
    <div className="space-y-4">
      <PageHeader title="Profile" subtitle="Survivorship Passport pasien pasca-radioterapi." />

      <div className="app-card">
        <h3 className="font-semibold text-slate-700">Survivorship Passport</h3>
        <div className="mt-3 grid grid-cols-2 gap-2 text-sm text-slate-600">
          <p>Total follow-up: {insights.total}</p>
          <p>Late effect tersering: {insights.topEffect}</p>
          <p>Red flag terakhir: {insights.lastRedFlag}</p>
          <p>Hari sejak RT selesai: {insights.hariSejakRT}</p>
        </div>
        <p className="mt-2 text-xs text-slate-500">{profile.ringkasanRT}</p>
      </div>

      <form
        className="app-card space-y-3"
        onSubmit={(e) => {
          e.preventDefault()
          onSave(form)
        }}
      >
        {fields.map(([key, label, type = 'text']) => (
          <label key={key} className="block text-sm">
            <span className="text-slate-600">{label}</span>
            <input
              type={type}
              value={form[key]}
              onChange={(e) => setForm({ ...form, [key]: key === 'usia' ? Number(e.target.value) : e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
            />
          </label>
        ))}

        <label className="block text-sm">
          <span className="text-slate-600">Summary Riwayat Radioterapi</span>
          <textarea
            value={form.ringkasanRT}
            onChange={(e) => setForm({ ...form, ringkasanRT: e.target.value })}
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
          />
        </label>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <button type="submit" className="rounded-xl bg-brand-600 px-3 py-2 text-sm font-medium text-white">
            Simpan Profil
          </button>
          <button type="button" onClick={() => window.print()} className="rounded-xl bg-slate-100 px-3 py-2 text-sm text-slate-700">
            <Printer className="mr-1 inline h-4 w-4" /> Export Print
          </button>
          <button type="button" onClick={onReset} className="rounded-xl bg-rose-100 px-3 py-2 text-sm text-rose-700">
            <RotateCcw className="mr-1 inline h-4 w-4" /> Reset Data
          </button>
        </div>
      </form>

      <div className="app-card print:block">
        <h3 className="font-semibold text-slate-700">Ringkasan Print-Friendly</h3>
        <p className="mt-1 text-sm text-slate-600">Nama: {profile.nama}</p>
        <p className="text-sm text-slate-600">Diagnosis: {profile.jenisKanker}</p>
        <p className="text-sm text-slate-600">Selesai RT: {formatDate(profile.tanggalSelesaiRT)}</p>
        <p className="text-sm text-slate-600">RS: {profile.rumahSakit}</p>
      </div>
    </div>
  )
}

export default ProfilePage
