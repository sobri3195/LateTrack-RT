export const seedProfile = {
  nama: 'Budi Santoso',
  usia: 52,
  jenisKanker: 'Karsinoma Nasofaring',
  lokasiRadiasi: 'Kepala & Leher',
  tanggalSelesaiRT: '2025-12-15',
  rumahSakit: 'RS Harapan Sehat',
  nomorKontak: '0812-3456-7890',
  ringkasanRT:
    'Radioterapi eksternal 33 fraksi. Respons baik. Disarankan follow-up rutin tiap 3 bulan tahun pertama.',
}

export const seedFollowUps = [
  {
    id: crypto.randomUUID(),
    tanggal: '2026-03-30',
    jenis: 'Kontrol Onkologi Radiasi',
    dokterKlinik: 'dr. Maya - Klinik Onkologi',
    catatan: 'Evaluasi keluhan mulut kering.',
    selesai: true,
  },
  {
    id: crypto.randomUUID(),
    tanggal: '2026-04-05',
    jenis: 'Kontrol Gizi',
    dokterKlinik: 'Klinik Gizi RS',
    catatan: 'Monitoring berat badan.',
    selesai: false,
  },
]

export const seedLateEffects = [
  {
    id: crypto.randomUUID(),
    tanggal: '2026-03-20',
    fatigue: 6,
    nyeri: 3,
    xerostomia: 7,
    disfagia: 4,
    kulit: 2,
    tidur: 5,
    sesak: 1,
    babBak: 2,
    qol: 7,
    catatan: 'Mulut kering masih dominan saat malam.',
  },
  {
    id: crypto.randomUUID(),
    tanggal: '2026-03-29',
    fatigue: 4,
    nyeri: 2,
    xerostomia: 6,
    disfagia: 3,
    kulit: 2,
    tidur: 4,
    sesak: 1,
    babBak: 1,
    qol: 8,
    catatan: 'Kondisi lebih stabil.',
  },
]
