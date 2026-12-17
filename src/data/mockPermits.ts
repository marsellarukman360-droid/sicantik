export type PermitStatus = 'Dalam Proses' | 'Ditetapkan' | 'Ditolak';

export type ProcessStepStatus = 'Selesai' | 'Proses' | 'Menunggu';

export interface ProcessStep {
  id: string;
  name: string;
  status: ProcessStepStatus;
  completedAt: string;
}

export interface RequirementItem {
  id: string;
  name: string;
  fileName: string;
  verified: boolean;
}

export interface PermitApplication {
  id: string;
  title: string;
  regNumber: string;
  status: PermitStatus;
  currentStage: string;
  applicantType: 'PERORANGAN' | 'PERUSAHAAN';
  submittedDate: string;
  projectLocation: string;
  projectValue: string;
  applicantName: string;
  identityNumber: string;
  timeline: ProcessStep[];
  requirements: RequirementItem[];
}

export const INITIAL_PERMITS: PermitApplication[] = [
  {
    id: '1',
    title: '(a) Izin Membangun',
    regNumber: '1654/555.Pendaftaran//dd/XII/2025',
    status: 'Dalam Proses',
    currentStage: 'Menerima & Memeriksa Berkas',
    applicantType: 'PERORANGAN',
    submittedDate: '2025-12-26',
    projectLocation: 'Jl. Pemuda No. 148, Kota Semarang',
    projectValue: 'Rp 450.000.000',
    applicantName: 'Test Update',
    identityNumber: '3374012612950001',
    timeline: [
      {
        id: 't1',
        name: 'Pendaftaran',
        status: 'Selesai',
        completedAt: '2025-12-26 13:45:17',
      },
      {
        id: 't2',
        name: 'Menerima & Memeriksa Berkas',
        status: 'Proses',
        completedAt: '-',
      },
      {
        id: 't3',
        name: 'Entri Data',
        status: 'Menunggu',
        completedAt: '-',
      },
      {
        id: 't4',
        name: 'Entri Data',
        status: 'Menunggu',
        completedAt: '-',
      },
      {
        id: 't5',
        name: 'Penetapan Izin',
        status: 'Menunggu',
        completedAt: '-',
      },
    ],
    requirements: [
      {
        id: 'r1',
        name: 'Kartu Tanda Penduduk (KTP) Pemohon',
        fileName: 'ktp_pemohon_2025.pdf',
        verified: true,
      },
      {
        id: 'r2',
        name: 'Sertifikat Hak Milik / Bukti Kepemilikan Tanah',
        fileName: 'shm_tanah_semarang.pdf',
        verified: true,
      },
      {
        id: 'r3',
        name: 'Gambar Rencana Teknis Bangunan (Site Plan)',
        fileName: 'siteplan_bangunan_v2.pdf',
        verified: false,
      },
      {
        id: 'r4',
        name: 'Surat Pernyataan Tidak Sengketa',
        fileName: 'surat_pernyataan_tanah.pdf',
        verified: true,
      },
    ],
  },
  {
    id: '2',
    title: 'Izin Praktik Dokter (demo kab1)',
    regNumber: '0035/DPMPTSP/dd/demokab/XII/2025',
    status: 'Dalam Proses',
    currentStage: 'Entri Data',
    applicantType: 'PERORANGAN',
    submittedDate: '2025-12-24',
    projectLocation: 'Klinik Pratama Sehat, Kab. Demokab',
    projectValue: '-',
    applicantName: 'dr. Test Update',
    identityNumber: '3374012612950001',
    timeline: [
      {
        id: 't1',
        name: 'Pendaftaran',
        status: 'Selesai',
        completedAt: '2025-12-24 09:12:04',
      },
      {
        id: 't2',
        name: 'Menerima & Memeriksa Berkas',
        status: 'Selesai',
        completedAt: '2025-12-25 10:30:22',
      },
      {
        id: 't3',
        name: 'Entri Data',
        status: 'Proses',
        completedAt: '-',
      },
      {
        id: 't4',
        name: 'Penetapan Izin',
        status: 'Menunggu',
        completedAt: '-',
      },
    ],
    requirements: [
      {
        id: 'r1',
        name: 'Surat Tanda Registrasi (STR) Dokter',
        fileName: 'str_aktif_2025.pdf',
        verified: true,
      },
      {
        id: 'r2',
        name: 'Rekomendasi Organisasi Profesi (IDI)',
        fileName: 'rekom_idi_kab1.pdf',
        verified: true,
      },
    ],
  },
  {
    id: '3',
    title: 'Izin Praktik Dokter (demo kab1)',
    regNumber: '0034/DPMPTSP/dd/demokab/XII/2025',
    status: 'Dalam Proses',
    currentStage: 'Menerima & Memeriksa Berkas',
    applicantType: 'PERORANGAN',
    submittedDate: '2025-12-22',
    projectLocation: 'RSUD Demo Kab1, Jl. Merdeka No. 12',
    projectValue: '-',
    applicantName: 'dr. Test Update',
    identityNumber: '3374012612950001',
    timeline: [
      {
        id: 't1',
        name: 'Pendaftaran',
        status: 'Selesai',
        completedAt: '2025-12-22 14:20:09',
      },
      {
        id: 't2',
        name: 'Menerima & Memeriksa Berkas',
        status: 'Proses',
        completedAt: '-',
      },
      {
        id: 't3',
        name: 'Entri Data',
        status: 'Menunggu',
        completedAt: '-',
      },
      {
        id: 't4',
        name: 'Penetapan Izin',
        status: 'Menunggu',
        completedAt: '-',
      },
    ],
    requirements: [
      {
        id: 'r1',
        name: 'Kartu Tanda Penduduk (KTP)',
        fileName: 'ktp_dokter.pdf',
        verified: true,
      },
      {
        id: 'r2',
        name: 'Ijazah Dokter Legalisir',
        fileName: 'ijazah_kedokteran.pdf',
        verified: false,
      },
    ],
  },
  {
    id: '4',
    title: 'Peraturan Pengelolaan Informasi Publik',
    regNumber: '0035/WALIKOTA/SMG/XII/2025',
    status: 'Ditetapkan',
    currentStage: 'Penetapan Izin',
    applicantType: 'PERUSAHAAN',
    submittedDate: '2025-12-10',
    projectLocation: 'Pemerintah Kota Semarang, Jawa Tengah',
    projectValue: '-',
    applicantName: 'Test Update',
    identityNumber: '3374012612950001',
    timeline: [
      {
        id: 't1',
        name: 'Pendaftaran',
        status: 'Selesai',
        completedAt: '2025-12-10 08:30:11',
      },
      {
        id: 't2',
        name: 'Menerima & Memeriksa Berkas',
        status: 'Selesai',
        completedAt: '2025-12-11 11:15:40',
      },
      {
        id: 't3',
        name: 'Entri Data',
        status: 'Selesai',
        completedAt: '2025-12-12 15:02:19',
      },
      {
        id: 't4',
        name: 'Penetapan Izin',
        status: 'Selesai',
        completedAt: '2025-12-15 09:00:00',
      },
    ],
    requirements: [
      {
        id: 'r1',
        name: 'Dokumen Pedoman PPID',
        fileName: 'perwal_35_2017.pdf',
        verified: true,
      },
    ],
  },
  {
    id: '5',
    title: 'Izin Penyelenggaraan Reklame',
    regNumber: '0019/DPMPTSP/dd/demokab/XI/2025',
    status: 'Ditolak',
    currentStage: 'Menerima & Memeriksa Berkas',
    applicantType: 'PERUSAHAAN',
    submittedDate: '2025-11-28',
    projectLocation: 'Jl. Pandanaran No. 40, Semarang',
    projectValue: 'Rp 75.000.000',
    applicantName: 'PT Media Nusantara',
    identityNumber: '3374012612950001',
    timeline: [
      {
        id: 't1',
        name: 'Pendaftaran',
        status: 'Selesai',
        completedAt: '2025-11-28 10:11:05',
      },
      {
        id: 't2',
        name: 'Menerima & Memeriksa Berkas',
        status: 'Selesai',
        completedAt: '2025-11-29 16:40:00',
      },
    ],
    requirements: [
      {
        id: 'r1',
        name: 'Desain Konstruksi Reklame',
        fileName: 'desain_reklame.pdf',
        verified: false,
      },
    ],
  },
];

export const LICENSING_INFO_LIST = [
  {
    id: 'info-1',
    category: 'Bangunan & Tata Ruang',
    title: '(a) Izin Membangun (PBG / IMB)',
    sla: '5 Hari Kerja',
    fee: 'Sesuai Retribusi Daerah',
    description:
      'Perizinan pendirian, perubahan, atau perluasan bangunan gedung di wilayah kabupaten/kota.',
  },
  {
    id: 'info-2',
    category: 'Kesehatan',
    title: 'Izin Praktik Dokter (SIP)',
    sla: '3 Hari Kerja',
    fee: 'Gratis (Rp 0)',
    description:
      'Surat izin praktik resmi bagi tenaga medis dokter umum maupun spesialis pada fasilitas layanan kesehatan.',
  },
  {
    id: 'info-3',
    category: 'Perdagangan & Jasa',
    title: 'Izin Penyelenggaraan Reklame',
    sla: '4 Hari Kerja',
    fee: 'Berdasarkan NJOPR',
    description:
      'Izin pemasangan papan nama, baliho, videotron, dan media promosi luar ruang.',
  },
];

export const COMPANY_LIST = [
  {
    id: 'comp-1',
    name: 'PT Sicantik Digital Nusantara',
    nib: '9120304857123',
    npwp: '84.210.445.1-503.000',
    address: 'Jl. Pemuda No. 148, Kota Semarang, Jawa Tengah',
    status: 'Terverifikasi OSS',
  },
  {
    id: 'comp-2',
    name: 'Klinik Pratama Sehat Sentosa',
    nib: '1298401928374',
    npwp: '71.882.104.9-504.000',
    address: 'Jl. Merdeka No. 12, Kab. Demokab',
    status: 'Aktif',
  },
];
