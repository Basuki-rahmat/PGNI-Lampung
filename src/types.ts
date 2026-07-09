export interface GuruNgaji {
  id: string;
  nama: string;
  nik: string;
  kabupaten: string;
  kecamatan: string;
  desa: string;
  tempatMengajar: string;
  namaBank: string;
  noRek: string;
  foto: string; // Base64 compressed image string
  registrantKecamatan: string; // Kecamatan officer username who registered them
  createdAt: string;
  status: 'Pending' | 'Verified' | 'Rejected';
}

export interface Artikel {
  id: string;
  judul: string;
  isi: string;
  foto: string; // Base64 compressed image string
  author: string;
  createdAt: string;
}

export interface PengurusKecamatan {
  username: string;
  namaLengkap: string;
  kabupaten: string;
  kecamatan: string;
  role: 'kecamatan' | 'provinsi';
}

export interface KabupatenData {
  nama: string;
  kecamatanList: {
    nama: string;
    desaList: string[];
  }[];
}
