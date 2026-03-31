import { BookOpen, CalendarClock, ShieldCheck, Siren } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'
import AlertCard from '../components/AlertCard'
import { dayLabel, formatDate } from '../utils/date'

const DashboardPage = ({ profile, followUps, lateEffects }) => {
  const sortedFollowUp = [...followUps].sort((a, b) => new Date(a.tanggal) - new Date(b.tanggal))
  const latestVisit = [...followUps]
    .filter((item) => item.selesai)
    .sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal))[0]
  const nextVisit = sortedFollowUp.find((item) => new Date(item.tanggal) >= new Date())

  const latestEffect = [...lateEffects].sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal))[0]

  const redFlag =
    latestEffect &&
    (latestEffect.nyeri >= 8 || latestEffect.sesak >= 7 || latestEffect.qol <= 4 || latestEffect.disfagia >= 8)

  const timeline = sortedFollowUp.slice(0, 5)

  return (
    <div className="space-y-4">
      <PageHeader
        title="LateTrack RT"
        subtitle="Pantau kondisi pasca-radioterapi secara terstruktur dan menenangkan."
      />

      <div className="grid grid-cols-2 gap-3">
        <StatCard icon={ShieldCheck} title="Status Survivorship" value="Aktif Dipantau" hint={profile.jenisKanker} />
        <StatCard
          icon={CalendarClock}
          title="Kontrol Berikutnya"
          value={nextVisit ? formatDate(nextVisit.tanggal) : '-'}
          hint={nextVisit?.jenis ?? 'Belum ada jadwal'}
        />
      </div>

      <div className="app-card">
        <h3 className="text-sm font-semibold text-slate-700">Ringkasan Cepat</h3>
        <div className="mt-3 space-y-2 text-sm text-slate-600">
          <p>Kontrol terakhir: {latestVisit ? formatDate(latestVisit.tanggal) : 'Belum ada'}</p>
          <p>
            Late effect dominan terakhir: <span className="font-medium">Xerostomia / mulut kering</span>
          </p>
          <p>Label jadwal terdekat: {nextVisit ? dayLabel(nextVisit.tanggal) ?? 'Terjadwal' : '-'}</p>
        </div>
      </div>

      {redFlag && (
        <AlertCard
          title="Red Flag Terdeteksi"
          tone="danger"
          description="Gejala penting terdeteksi pada entri terakhir. Segera hubungi dokter/klinik untuk evaluasi lebih lanjut."
        />
      )}

      <div className="app-card">
        <div className="mb-2 flex items-center gap-2 text-slate-700">
          <BookOpen className="h-4 w-4 text-teal-600" />
          <h3 className="font-semibold">Edukasi Singkat</h3>
        </div>
        <p className="text-sm text-slate-600">
          Setelah radioterapi, pantau keluhan menetap seperti mulut kering, nyeri, sulit menelan, sesak, dan perubahan kualitas hidup.
          Catat gejala secara rutin dan jangan menunda kontrol bila keluhan memburuk.
        </p>
      </div>

      <div className="app-card">
        <div className="mb-3 flex items-center gap-2 text-slate-700">
          <Siren className="h-4 w-4 text-emerald-600" />
          <h3 className="font-semibold">Timeline Follow-up</h3>
        </div>
        <div className="space-y-3">
          {timeline.map((item) => (
            <div key={item.id} className="flex items-start gap-3">
              <div className="mt-1 h-2.5 w-2.5 rounded-full bg-brand-500" />
              <div>
                <p className="text-sm font-medium text-slate-700">{item.jenis}</p>
                <p className="text-xs text-slate-500">{formatDate(item.tanggal)} • {item.dokterKlinik}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default DashboardPage
