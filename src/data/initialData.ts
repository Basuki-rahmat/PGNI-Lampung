import { GuruNgaji, Artikel, PengurusKecamatan } from '../types';

// Let's define some neat base64 placeholder patterns or lightweight geometric SVG/canvas images
// to keep local storage space minimal but look like real photos.
// We'll use compact inline images for default news and teacher avatars.
const AVATAR_PLACEHOLDER_1 = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23E2E8F0'/><circle cx='50' cy='40' r='20' fill='%2394A3B8'/><path d='M 20 80 Q 50 55 80 80 Z' fill='%2394A3B8'/></svg>";
const NEWS_PLACEHOLDER_1 = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='200' viewBox='0 0 400 200'><rect width='400' height='200' fill='%231E293B'/><text x='50%25' y='50%25' fill='%23F8FAFC' font-family='sans-serif' font-weight='bold' font-size='20' text-anchor='middle'>PGNI LAMPUNG BERKARYA</text></svg>";
const NEWS_PLACEHOLDER_2 = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='200' viewBox='0 0 400 200'><rect width='400' height='200' fill='%230F766E'/><text x='50%25' y='50%25' fill='%23F8FAFC' font-family='sans-serif' font-weight='bold' font-size='20' text-anchor='middle'>WORKSHOP MUTU MENGAJAR</text></svg>";

export const INITIAL_OFFICERS: PengurusKecamatan[] = [
  {
    username: "provinsi",
    namaLengkap: "H. Sulaiman, M.Pd.I",
    kabupaten: "Kota Bandar Lampung",
    kecamatan: "Semua Kecamatan",
    role: "provinsi"
  },
  {
    username: "natar",
    namaLengkap: "Ust. M. Ridwan, S.Pd",
    kabupaten: "Kabupaten Lampung Selatan",
    kecamatan: "Natar",
    role: "kecamatan"
  },
  {
    username: "kemiling",
    namaLengkap: "Ustz. Halimah, S.Ag",
    kabupaten: "Kota Bandar Lampung",
    kecamatan: "Kemiling",
    role: "kecamatan"
  },
  {
    username: "sukarame",
    namaLengkap: "Ust. Ahmad Syafii",
    kabupaten: "Kota Bandar Lampung",
    kecamatan: "Sukarame",
    role: "kecamatan"
  }
];

export const INITIAL_ARTICLES: Artikel[] = [
  {
    id: "art-1",
    judul: "Sinergi PGNI Lampung Bersama Kemenag Tingkatkan Kesejahteraan Guru Ngaji",
    isi: "Persatuan Guru Ngaji Indonesia (PGNI) Provinsi Lampung menggelar audiensi bersama Kantor Wilayah Kementerian Agama Provinsi Lampung. Pertemuan ini membahas koordinasi sertifikasi kompetensi guru ngaji, pendataan digital terpadu melalui website PGNI Lampung, serta upaya peningkatan insentif bulanan bagi para pendidik Al-Qur'an di tingkat kecamatan dan desa se-provinsi Lampung.\n\nKetua PGNI Lampung menyampaikan bahwa pendataan ini penting agar bantuan dan insentif dari pemerintah daerah maupun kementerian tepat sasaran dan transparan. Pendataan dilakukan secara mandiri oleh masing-masing pengurus kecamatan menggunakan sistem registrasi terintegrasi.",
    foto: NEWS_PLACEHOLDER_1,
    author: "H. Sulaiman, M.Pd.I",
    createdAt: "2026-07-08T09:30:00.000Z"
  },
  {
    id: "art-2",
    judul: "Pelatihan Metode Mengajar Kreatif Untuk Guru Ngaji TPA se-Kecamatan Natar",
    isi: "Pengurus Kecamatan PGNI Natar sukses menyelenggarakan workshop metode pembelajaran Al-Qur'an cepat bagi 150 guru mengaji di aula kecamatan. Acara ini mengenalkan teknik belajar sambil bermain yang ramah anak guna meningkatkan minat belajar santri usia dini di TPA dan TPQ.\n\nUst. M. Ridwan selaku koordinator wilayah menyatakan pelatihan ini akan terus diadakan berkala di desa-desa agar seluruh guru ngaji memiliki standar kompetensi mengajar yang mumpuni.",
    foto: NEWS_PLACEHOLDER_2,
    author: "Ust. M. Ridwan, S.Pd",
    createdAt: "2026-07-07T14:15:00.000Z"
  }
];

export const INITIAL_TEACHERS: GuruNgaji[] = [
  {
    id: "gng-1",
    nama: "Ahmad Fauzi, S.Pd.I",
    nik: "1801011204850001",
    kabupaten: "Kabupaten Lampung Selatan",
    kecamatan: "Natar",
    desa: "Merak Batin",
    tempatMengajar: "TPA (Taman Pendidikan Al-Qur'an)",
    namaBank: "Bank Lampung",
    noRek: "112-98302-12-3",
    foto: AVATAR_PLACEHOLDER_1,
    registrantKecamatan: "natar",
    createdAt: "2026-07-08T10:00:00.000Z",
    status: "Verified"
  },
  {
    id: "gng-2",
    nama: "Siti Aminah",
    nik: "1801024508920003",
    kabupaten: "Kabupaten Lampung Selatan",
    kecamatan: "Natar",
    desa: "Hajimena",
    tempatMengajar: "Rumah Pribadi",
    namaBank: "BRI (Bank Rakyat Indonesia)",
    noRek: "0192-01-098273-50-2",
    foto: AVATAR_PLACEHOLDER_1,
    registrantKecamatan: "natar",
    createdAt: "2026-07-08T11:30:00.000Z",
    status: "Pending"
  },
  {
    id: "gng-3",
    nama: "Muhammad Yusuf",
    nik: "1871101505880002",
    kabupaten: "Kota Bandar Lampung",
    kecamatan: "Kemiling",
    desa: "Sumber Agung",
    tempatMengajar: "Masjid Jami",
    namaBank: "BSI (Bank Syariah Indonesia)",
    noRek: "7182938102",
    foto: AVATAR_PLACEHOLDER_1,
    registrantKecamatan: "kemiling",
    createdAt: "2026-07-09T08:00:00.000Z",
    status: "Verified"
  }
];
