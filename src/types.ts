export interface Student {
  no: number;
  name: string;
  birthDetail: string; // Tempat, Tanggal Lahir (e.g. "Tuban, 4 Mei 2013")
  parentName: string; // Nama Orang Tua
  ni: string; // Nomor Induk (e.g. "2086")
  nisn: string; // NISN (e.g. "3138426342")
  gender: 'L' | 'P'; // Laki-laki / Perempuan
  status: 'LULUS' | 'TIDAK_LULUS';
  kelas: string; // e.g. "Kelas VI (Enam)"
}

export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isCompleted: boolean;
}
