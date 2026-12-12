export interface NavChild {
  label: string;
  route: string;
  officialUrl: string;
  description?: string;
}

export interface NavItem {
  id: string;
  label: string;
  route: string;
  officialUrl: string;
  children?: NavChild[];
}

export interface Announcement {
  id: string;
  label: string;
  text: string;
  route?: string;
  externalUrl?: string;
}

export interface QuickAccessItem {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'laptop' | 'user-plus' | 'users' | 'book-open';
  externalUrl?: string;
  placeholderKey?: string;
  defaultPlaceholderLabel?: string;
}

export interface MissionGroup {
  id: 'akademik' | 'bakat' | 'lingkungan';
  title: string;
  summary: string;
  points: { number: number; text: string }[];
}

export interface EcoProgram {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  width: number;
  height: number;
  iconName: 'sprout' | 'recycle' | 'droplets' | 'sparkles';
  newsSlug: string;
  officialUrl: string;
}

export interface Facility {
  slug: string;
  name: string;
  shortDesc: string;
  fullDesc: string[];
  highlights: string[];
  image: string;
  imageAlt: string;
  width: number;
  height: number;
  gallery: { src: string; alt: string; width: number; height: number }[];
  coordinator: string;
  schedule: string;
  location: string;
  officialUrl: string;
}

export interface Extracurricular {
  slug: string;
  name: string;
  category: string;
  shortDesc: string;
  fullDesc: string[];
  activities: string[];
  image: string;
  imageAlt: string;
  width: number;
  height: number;
  gallery: { src: string; alt: string; width: number; height: number }[];
  advisor: string;
  schedule: string;
  venue: string;
  iconName: 'book-marked' | 'compass' | 'flag' | 'heart-pulse' | 'shield' | 'award' | 'palette' | 'trophy';
  officialUrl: string;
}

export interface NewsArticle {
  slug: string;
  title: string;
  date: string;
  category: 'SPMB' | 'Lingkungan' | 'Akademik' | 'Kegiatan Sekolah';
  excerpt: string;
  content: string[];
  image: string;
  imageAlt: string;
  width: number;
  height: number;
  officialUrl: string;
  author: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Akademik' | 'Ekskul' | 'Lingkungan' | 'Acara Sekolah';
  caption: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  aspectClass: string;
}

export interface DownloadItem {
  id: string;
  placeholderKey: string;
  title: string;
  description: string;
  fileMeta: string;
  iconName: 'file-check' | 'calendar' | 'graduation-cap';
}

export interface StaffPlaceholder {
  id: string;
  initials: string;
  namePlaceholder: string;
  role: string;
  subjectOrUnit: string;
  type: 'guru' | 'tu';
  statusNote: string;
}

export const SCHOOL_INFO = {
  name: 'SMA NEGERI 1 PARAKANSALAK',
  shortName: 'SMAN 1 Parakansalak',
  motto: 'Dhirottshaha Sajawopasana',
  address:
    'Jalan Raya Parakansalak, Desa Lebaksari, Kecamatan Parakansalak, Kabupaten Sukabumi, Jawa Barat',
  phoneDisplay: '(0266) 6726777',
  phoneHref: 'tel:+622666726777',
  email: 'Smanegeri1parakansalak@gmail.com',
  emailHref: 'mailto:Smanegeri1parakansalak@gmail.com',
  officialHomeUrl: 'https://sman1parakansalak.sch.id/',
  spmbUrl: 'https://ppdb.sman1parakansalak.sch.id/',
  elearningUrl: 'https://sman1parakansalak.com/',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=SMA+Negeri+1+Parakansalak+Lebaksari+Sukabumi',
  principal: {
    name: 'Didin Jamaludin, S.Pd, M.Pd',
    role: 'Kepala Sekolah',
    image: '/images/principal-portrait.jpg',
    imageAlt: 'Foto placeholder Kepala SMA Negeri 1 Parakansalak, Didin Jamaludin, S.Pd, M.Pd',
    width: 960,
    height: 1280,
    greeting: [
      'Assalamualaikum warahmatullahi wabarakatuh. Salam sejahtera bagi seluruh warga sekolah, orang tua peserta didik, alumni, dan masyarakat Kabupaten Sukabumi.',
      'Puji syukur ke hadirat Tuhan Yang Maha Esa atas kehadiran laman resmi SMA Negeri 1 Parakansalak dengan tampilan baru yang lebih informatif, tertata, dan mudah diakses melalui berbagai perangkat. Media ini menjadi jembatan komunikasi terbuka mengenai layanan pendidikan, kegiatan pembelajaran, serta program unggulan sekolah.',
      'Berlandaskan motto Dhirottshaha Sajawopasana, kami berkomitmen membimbing setiap peserta didik agar tumbuh menjadi pribadi yang berprestasi, berkarakter mulia, dan mandiri. Selaras dengan semangat sekolah berbudaya lingkungan, kami menanamkan kepedulian ekologis melalui praktik nyata setiap hari, mulai dari hidroponik Smanpark, pengelolaan kompos, lubang resapan biopori, hingga inovasi pembersih ramah lingkungan berbahan sereh.',
      'Mari bersama menciptakan ekosistem belajar yang hangat, kolaboratif, dan berdampak baik bagi masa depan generasi muda Parakansalak dan Jawa Barat.'
    ]
  }
};

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'beranda',
    label: 'Beranda',
    route: '/',
    officialUrl: 'https://sman1parakansalak.sch.id/'
  },
  {
    id: 'profil',
    label: 'Profil',
    route: '/profil',
    officialUrl: 'https://sman1parakansalak.sch.id/profile/',
    children: [
      {
        label: 'Profil Sekolah',
        route: '/profil',
        officialUrl: 'https://sman1parakansalak.sch.id/profile/',
        description: 'Identitas, motto, dan ringkasan SMA Negeri 1 Parakansalak'
      },
      {
        label: 'Visi & Misi',
        route: '/visi-misi',
        officialUrl: 'https://sman1parakansalak.sch.id/visi-misi/',
        description: 'Arah pendidikan dan 10 poin misi sekolah'
      },
      {
        label: 'Sejarah',
        route: '/sejarah',
        officialUrl: 'https://sman1parakansalak.sch.id/sejarah-sman-1-parakansalak/',
        description: 'Perjalanan berdirinya SMA Negeri 1 Parakansalak'
      },
      {
        label: 'Profil Guru',
        route: '/profil-guru',
        officialUrl: 'https://sman1parakansalak.sch.id/profile-pengajar/',
        description: 'Direktori pendidik berdasarkan mata pelajaran'
      },
      {
        label: 'Profil Staff Tata Usaha',
        route: '/profil-tata-usaha',
        officialUrl: 'https://sman1parakansalak.sch.id/profil-tata-usaha/',
        description: 'Tenaga kependidikan dan layanan administrasi'
      }
    ]
  },
  {
    id: 'fasilitas',
    label: 'Fasilitas',
    route: '/fasilitas',
    officialUrl: 'https://sman1parakansalak.sch.id/portofolio/',
    children: [
      {
        label: 'Semua Fasilitas',
        route: '/fasilitas',
        officialUrl: 'https://sman1parakansalak.sch.id/portofolio/'
      },
      {
        label: 'Sarana Olahraga',
        route: '/fasilitas/sarana-olahraga',
        officialUrl: 'https://sman1parakansalak.sch.id/sarana-olahraga/'
      },
      {
        label: 'Lab Komputer',
        route: '/fasilitas/lab-komputer',
        officialUrl: 'https://sman1parakansalak.sch.id/lab-komputer/'
      },
      {
        label: 'Lab Kimia',
        route: '/fasilitas/lab-kimia',
        officialUrl: 'https://sman1parakansalak.sch.id/lab-kimia/'
      },
      {
        label: 'Lab Fisika',
        route: '/fasilitas/lab-fisika',
        officialUrl: 'https://sman1parakansalak.sch.id/lab-fisika/'
      },
      {
        label: 'Lab Biologi',
        route: '/fasilitas/lab-biologi',
        officialUrl: 'https://sman1parakansalak.sch.id/lab-biologi/'
      },
      {
        label: 'Perpustakaan',
        route: '/fasilitas/perpustakaan',
        officialUrl: 'https://sman1parakansalak.sch.id/perpustakaan/'
      }
    ]
  },
  {
    id: 'ekstrakurikuler',
    label: 'Ekstrakurikuler',
    route: '/ekstrakurikuler',
    officialUrl: 'https://sman1parakansalak.sch.id/project-details/',
    children: [
      {
        label: 'Semua Ekstrakurikuler',
        route: '/ekstrakurikuler',
        officialUrl: 'https://sman1parakansalak.sch.id/project-details/'
      },
      { label: 'IRMA', route: '/ekstrakurikuler/irma', officialUrl: 'https://sman1parakansalak.sch.id/irma/' },
      {
        label: 'Pramuka',
        route: '/ekstrakurikuler/pramuka',
        officialUrl: 'https://sman1parakansalak.sch.id/pramuka/'
      },
      {
        label: 'Paskibra',
        route: '/ekstrakurikuler/paskibra',
        officialUrl: 'https://sman1parakansalak.sch.id/paskibra/'
      },
      { label: 'PMR', route: '/ekstrakurikuler/pmr', officialUrl: 'https://sman1parakansalak.sch.id/pmr/' },
      { label: 'Silat', route: '/ekstrakurikuler/silat', officialUrl: 'https://sman1parakansalak.sch.id/silat/' },
      {
        label: 'Karate',
        route: '/ekstrakurikuler/karate',
        officialUrl: 'https://sman1parakansalak.sch.id/karate/'
      },
      { label: 'Seni', route: '/ekstrakurikuler/seni', officialUrl: 'https://sman1parakansalak.sch.id/seni/' },
      {
        label: 'Olahraga',
        route: '/ekstrakurikuler/olahraga',
        officialUrl: 'https://sman1parakansalak.sch.id/olahraga/'
      }
    ]
  },
  {
    id: 'berita',
    label: 'Berita',
    route: '/berita',
    officialUrl: 'https://sman1parakansalak.sch.id/spmb-2025/'
  },
  {
    id: 'galeri',
    label: 'Galeri',
    route: '/galeri',
    officialUrl: 'https://sman1parakansalak.sch.id/blog/'
  }
];

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'spmb-2025',
    label: 'SPMB 2025',
    text: 'Informasi Sistem Penerimaan Murid Baru (SPMB) SMA Negeri 1 Parakansalak Tahun 2025 telah dibuka.',
    route: '/berita/spmb-2025'
  },
  {
    id: 'e-learning',
    label: 'E-Learning',
    text: 'Akses portal E-Learning untuk Penilaian Akhir Tahun dan materi pembelajaran siswa.',
    externalUrl: 'https://sman1parakansalak.com/'
  },
  {
    id: 'lingkungan',
    label: 'Program Hijau',
    text: 'Lihat praktik baik Sekolah Berbudaya Lingkungan: Hidroponik Smanpark, Kompos, Biopori, dan Karbol Sereh.',
    route: '/berita/hidroponik-smanpark'
  }
];

export const QUICK_ACCESS_ITEMS: QuickAccessItem[] = [
  {
    id: 'elearning',
    title: 'E-Learning',
    subtitle: 'Penilaian Akhir Tahun & portal belajar daring',
    iconName: 'laptop',
    externalUrl: 'https://sman1parakansalak.com/'
  },
  {
    id: 'spmb',
    title: 'SPMB / PPDB',
    subtitle: 'Pendaftaran Peserta Didik Baru online',
    iconName: 'user-plus',
    externalUrl: 'https://ppdb.sman1parakansalak.sch.id/'
  },
  {
    id: 'osis-mpk',
    title: 'OSIS & MPK',
    subtitle: 'Portal kegiatan organisasi siswa (tautan dapat diatur)',
    iconName: 'users',
    placeholderKey: 'osis-mpk',
    defaultPlaceholderLabel: 'Tautan OSIS & MPK belum ditautkan'
  },
  {
    id: 'elibrary',
    title: 'E-Library',
    subtitle: 'Perpustakaan Online sekolah (tautan dapat diatur)',
    iconName: 'book-open',
    placeholderKey: 'e-library',
    defaultPlaceholderLabel: 'Tautan E-Library belum ditautkan'
  }
];

export const VISION_TEXT =
  'Mewujudkan Insan Berprestasi Berkarakter dan Mandiri dengan Penguatan Peduli dan Berbudaya Lingkungan';

export const MISSION_GROUPS: MissionGroup[] = [
  {
    id: 'akademik',
    title: 'Akademik & Karakter',
    summary:
      'Menumbuhkan keunggulan belajar, kedisiplinan, kemandirian, dan ketakwaan dalam keseharian warga sekolah.',
    points: [
      {
        number: 1,
        text: 'Menanamkan keimanan, ketakwaan, serta akhlak mulia dalam setiap aktivitas pembelajaran dan pergaulan di sekolah.'
      },
      {
        number: 2,
        text: 'Menyelenggarakan pembelajaran aktif, kontekstual, dan berpihak pada murid untuk mendorong prestasi akademik optimal.'
      },
      {
        number: 3,
        text: 'Membiasakan budaya literasi, bernalar kritis, dan pemanfaatan teknologi pendidikan secara bertanggung jawab.'
      },
      {
        number: 4,
        text: 'Menumbuhkan kemandirian, disiplin, kejujuran, serta jiwa kepemimpinan peserta didik melalui pembinaan berkelanjutan.'
      }
    ]
  },
  {
    id: 'bakat',
    title: 'Minat & Bakat',
    summary:
      'Memfasilitasi ruang tumbuh kreatif bagi siswa di bidang organisasi, seni, olahraga, dan kompetisi.',
    points: [
      {
        number: 5,
        text: 'Mengembangkan potensi minat dan bakat peserta didik melalui beragam kegiatan ekstrakurikuler yang terarah dan terbina.'
      },
      {
        number: 6,
        text: 'Mendorong partisipasi aktif siswa pada ajang kompetisi akademik, seni, olahraga, serta kegiatan kesiswaan tingkat daerah hingga nasional.'
      },
      {
        number: 7,
        text: 'Memperkuat kolaborasi antara sekolah, orang tua, alumni, dan masyarakat dalam mendukung pengembangan diri siswa.'
      }
    ]
  },
  {
    id: 'lingkungan',
    title: 'Lingkungan',
    summary:
      'Mengintegrasikan budaya ramah lingkungan ke dalam kurikulum, proyek siswa, dan pengelolaan fasilitas sekolah.',
    points: [
      {
        number: 8,
        text: 'Mewujudkan lingkungan sekolah yang bersih, rindang, sehat, dan nyaman melalui gerakan pembiasaan warga sekolah.'
      },
      {
        number: 9,
        text: 'Mengelola sampah organik secara mandiri melalui pembuatan kompos dan pemanfaatan lubang resapan biopori di area kampus.'
      },
      {
        number: 10,
        text: 'Mengembangkan inovasi hijau berbasis praktik nyata seperti hidroponik Smanpark dan pembersih lantai ramah lingkungan berbahan sereh.'
      }
    ]
  }
];

export const ECO_PROGRAMS: EcoProgram[] = [
  {
    id: 'hidroponik',
    title: 'Hidroponik "Smanpark"',
    subtitle: 'Pertanian Urban Sekolah',
    description:
      'Budidaya sayuran segar tanpa tanah oleh siswa sebagai laboratorium hidup untuk ketahanan pangan, kewirausahaan, dan penghematan air di lingkungan sekolah.',
    image: '/images/eco-hydroponics.jpg',
    imageAlt: 'Siswa SMA Negeri 1 Parakansalak merawat tanaman sayuran hidroponik Smanpark di rumah kaca sekolah',
    width: 1024,
    height: 768,
    iconName: 'sprout',
    newsSlug: 'hidroponik-smanpark',
    officialUrl: 'https://sman1parakansalak.sch.id/biopori-smanpark/'
  },
  {
    id: 'kompos',
    title: 'Pembuatan Kompos',
    subtitle: 'Pengolahan Sampah Organik',
    description:
      'Mengolah dedaunan gugur dan limbah organik halaman sekolah menjadi pupuk kompos subur guna menyuburkan taman dan area penghijauan kampus.',
    image: '/images/eco-compost.jpg',
    imageAlt: 'Siswa mengelola kotak kompos daun kering di kebun sekolah',
    width: 1024,
    height: 768,
    iconName: 'recycle',
    newsSlug: 'pembuatan-kompos',
    officialUrl: 'https://sman1parakansalak.sch.id/pembuatan-kompos/'
  },
  {
    id: 'biopori',
    title: 'Lubang Resapan Biopori',
    subtitle: 'Konservasi Air Tanah',
    description:
      'Gerakan pembuatan lubang resapan biopori di halaman sekolah untuk mempercepat daya serap air hujan, mencegah genangan, dan memperkaya biota tanah.',
    image: '/images/hero-school.jpg',
    imageAlt: 'Halaman hijau dan area resapan air di lingkungan SMA Negeri 1 Parakansalak',
    width: 1440,
    height: 810,
    iconName: 'droplets',
    newsSlug: 'biopori-selamatkan-bumi',
    officialUrl: 'https://sman1parakansalak.sch.id/biopori-selamatkan-bumi-mulai-dari-halaman-rumah/'
  },
  {
    id: 'karbol-sereh',
    title: 'Pembersih Lantai dari Sereh',
    subtitle: 'Inovasi Karbol Nabati',
    description:
      'Pemanfaatan ekstrak batang sereh menjadi cairan pembersih lantai alami yang wangi, aman bagi warga sekolah, serta mengurangi residu bahan kimia keras.',
    image: '/images/eco-lemongrass.jpg',
    imageAlt: 'Batang sereh segar dan percobaan pembuatan cairan karbol ramah lingkungan di laboratorium sekolah',
    width: 1024,
    height: 768,
    iconName: 'sparkles',
    newsSlug: 'karbol-dari-sereh',
    officialUrl:
      'https://sman1parakansalak.sch.id/revolusi-pembersih-lantai-karbol-dari-sereh-ramah-lingkungan-dan-efektif/'
  }
];

export const FACILITIES: Facility[] = [
  {
    slug: 'lab-komputer',
    name: 'Lab Komputer',
    shortDesc: 'Ruang praktik informatika, asesmen berbasis komputer, dan literasi digital siswa.',
    fullDesc: [
      'Laboratorium Komputer SMA Negeri 1 Parakansalak dirancang untuk mendukung pembelajaran mata pelajaran Informatika, pelatihan keterampilan digital, serta pelaksanaan asesmen dan evaluasi pembelajaran berbasis komputer.',
      'Ruang belajar ini dilengkapi meja ergonomis, pencahayaan alami yang terang, koneksi jaringan internal, serta pendampingan guru dan teknisi agar setiap sesi praktik berlangsung tertib dan efektif.'
    ],
    highlights: [
      'Mendukung praktik pemrograman dasar, pengolah data, dan desain grafis',
      'Digunakan untuk Penilaian Akhir Tahun dan asesmen nasional berbasis komputer',
      'Lingkungan ruang berpendingin udara dan pencahayaan nyaman'
    ],
    image: '/images/computer-lab.jpg',
    imageAlt: 'Siswa SMA Negeri 1 Parakansalak mengikuti praktik di Laboratorium Komputer sekolah',
    width: 1024,
    height: 768,
    gallery: [
      {
        src: '/images/computer-lab.jpg',
        alt: 'Suasana belajar di Laboratorium Komputer',
        width: 1024,
        height: 768
      },
      {
        src: '/images/classroom-seminar.jpg',
        alt: 'Sesi pengenalan literasi digital siswa',
        width: 1024,
        height: 768
      },
      {
        src: '/images/library.jpg',
        alt: 'Area referensi literasi pendukung belajar',
        width: 1024,
        height: 768
      }
    ],
    coordinator: '[Placeholder: Koordinator Lab Komputer]',
    schedule: 'Senin sampai Jumat, sesuai jadwal mata pelajaran & praktikum',
    location: 'Gedung Sarana Pembelajaran, SMA Negeri 1 Parakansalak',
    officialUrl: 'https://sman1parakansalak.sch.id/lab-komputer/'
  },
  {
    slug: 'lab-kimia',
    name: 'Lab Kimia',
    shortDesc: 'Fasilitas praktikum reaksi kimia, titrasi, serta riset bahan alami ramah lingkungan.',
    fullDesc: [
      'Laboratorium Kimia menjadi pusat kegiatan praktikum untuk memahami konsep stoikiometri, larutan, asam-basa, hingga pengolahan bahan alam seperti ekstraksi sereh untuk pembersih lantai ramah lingkungan.',
      'Setiap kegiatan praktikum dijalankan dengan prosedur keselamatan kerja laboratorium, ventilasi silang yang baik, serta tata letak meja praktik yang memudahkan pengawasan guru.'
    ],
    highlights: [
      'Peralatan gelas ukur, erlenmeyer, buret, dan bahan praktikum terkelola',
      'Ruang pengembangan proyek sains ramah lingkungan seperti karbol sereh',
      'Penerapan standar keselamatan kerja dan penyimpanan bahan tertib'
    ],
    image: '/images/science-lab.jpg',
    imageAlt: 'Siswa mengenakan jas laboratorium melakukan praktikum kimia di meja lab',
    width: 1024,
    height: 768,
    gallery: [
      {
        src: '/images/science-lab.jpg',
        alt: 'Kegiatan praktikum larutan di Laboratorium Kimia',
        width: 1024,
        height: 768
      },
      {
        src: '/images/eco-lemongrass.jpg',
        alt: 'Ekstraksi sereh alami untuk inovasi karbol',
        width: 1024,
        height: 768
      },
      {
        src: '/images/classroom-seminar.jpg',
        alt: 'Diskusi hasil praktikum bersama guru',
        width: 1024,
        height: 768
      }
    ],
    coordinator: '[Placeholder: Koordinator Lab Kimia]',
    schedule: 'Senin sampai Jumat, sesuai jadwal praktikum kelas IPA',
    location: 'Kompleks Laboratorium IPA, SMA Negeri 1 Parakansalak',
    officialUrl: 'https://sman1parakansalak.sch.id/lab-kimia/'
  },
  {
    slug: 'lab-fisika',
    name: 'Lab Fisika',
    shortDesc: 'Ruang eksperimen mekanika, optik, listrik, dan pengukuran ilmiah secara langsung.',
    fullDesc: [
      'Laboratorium Fisika membantu peserta didik membuktikan konsep fisika secara nyata melalui percobaan mekanika, optika, gelombang, dan kelistrikan.',
      'Dengan pendekatan praktikum terbimbing, siswa dilatih mengamati gejala alam, mencatat data pengukuran secara teliti, dan menarik kesimpulan ilmiah.'
    ],
    highlights: [
      'Mendukung percobaan pengukuran, kelistrikan, optik, dan gerak benda',
      'Meja kerja luas untuk praktikum berkelompok',
      'Terintegrasi dengan pembelajaran berbasis proyek sains'
    ],
    image: '/images/classroom-seminar.jpg',
    imageAlt: 'Pembelajaran dan diskusi konsep fisika bersama guru di ruang praktik',
    width: 1024,
    height: 768,
    gallery: [
      {
        src: '/images/classroom-seminar.jpg',
        alt: 'Pembahasan teori dan eksperimen Fisika',
        width: 1024,
        height: 768
      },
      {
        src: '/images/science-lab.jpg',
        alt: 'Meja praktik dan peralatan laboratorium sains',
        width: 1024,
        height: 768
      },
      {
        src: '/images/computer-lab.jpg',
        alt: 'Pengolahan data praktikum menggunakan komputer',
        width: 1024,
        height: 768
      }
    ],
    coordinator: '[Placeholder: Koordinator Lab Fisika]',
    schedule: 'Senin sampai Jumat, sesuai jadwal praktikum Fisika',
    location: 'Kompleks Laboratorium IPA, SMA Negeri 1 Parakansalak',
    officialUrl: 'https://sman1parakansalak.sch.id/lab-fisika/'
  },
  {
    slug: 'lab-biologi',
    name: 'Lab Biologi',
    shortDesc: 'Sarana pengamatan mikroskop, anatomi tumbuhan, dan kajian ekosistem sekolah.',
    fullDesc: [
      'Laboratorium Biologi mendukung pembelajaran ilmu hayati mulai dari pengamatan struktur sel melalui mikroskop, keanekaragaman hayati, hingga kajian lingkungan yang terhubung langsung dengan kebun hidroponik dan area kompos sekolah.',
      'Peserta didik didorong mengaitkan teori biologi dengan kelestarian ekosistem di sekitar Kecamatan Parakansalak.'
    ],
    highlights: [
      'Dilengkapi mikroskop dan preparat pengamatan jaringan biologis',
      'Terhubung dengan kebun praktik hidroponik Smanpark dan area biopori',
      'Mendukung penelitian sederhana siswa mengenai konservasi lingkungan'
    ],
    image: '/images/eco-hydroponics.jpg',
    imageAlt: 'Pengamatan pertumbuhan tanaman hidroponik yang terhubung dengan praktikum biologi',
    width: 1024,
    height: 768,
    gallery: [
      {
        src: '/images/science-lab.jpg',
        alt: 'Pengamatan menggunakan mikroskop di Lab Biologi',
        width: 1024,
        height: 768
      },
      {
        src: '/images/eco-hydroponics.jpg',
        alt: 'Praktik lapangan hidroponik Smanpark',
        width: 1024,
        height: 768
      },
      {
        src: '/images/eco-compost.jpg',
        alt: 'Pengamatan dekomposisi organik pada kompos',
        width: 1024,
        height: 768
      }
    ],
    coordinator: '[Placeholder: Koordinator Lab Biologi]',
    schedule: 'Senin sampai Jumat, sesuai jadwal praktikum Biologi',
    location: 'Kompleks Laboratorium IPA, SMA Negeri 1 Parakansalak',
    officialUrl: 'https://sman1parakansalak.sch.id/lab-biologi/'
  },
  {
    slug: 'perpustakaan',
    name: 'Perpustakaan',
    shortDesc: 'Pusat literasi, koleksi buku pelajaran, bacaan fiksi, dan ruang baca tenang.',
    fullDesc: [
      'Perpustakaan SMA Negeri 1 Parakansalak menghadirkan ruang baca yang terang, bersih, dan nyaman untuk menumbuhkan kegemaran membaca di kalangan siswa maupun guru.',
      'Tersedia koleksi buku teks pelajaran, referensi persiapan perguruan tinggi, karya sastra, ensiklopedia, serta meja diskusi kelompok untuk menunjang tugas mandiri.'
    ],
    highlights: [
      'Koleksi buku pelajaran, referensi ilmiah, dan bacaan literasi umum',
      'Area baca individu dan meja diskusi kelompok dengan pencahayaan alami',
      'Layanan peminjaman buku tertib bagi seluruh warga sekolah'
    ],
    image: '/images/library.jpg',
    imageAlt: 'Siswa membaca buku dan berdiskusi di Perpustakaan SMA Negeri 1 Parakansalak',
    width: 1024,
    height: 768,
    gallery: [
      {
        src: '/images/library.jpg',
        alt: 'Ruang baca utama Perpustakaan SMA Negeri 1 Parakansalak',
        width: 1024,
        height: 768
      },
      {
        src: '/images/classroom-seminar.jpg',
        alt: 'Kegiatan literasi dan diskusi buku siswa',
        width: 1024,
        height: 768
      },
      {
        src: '/images/hero-school.jpg',
        alt: 'Lingkungan kampus yang sejuk di sekitar gedung perpustakaan',
        width: 1440,
        height: 810
      }
    ],
    coordinator: '[Placeholder: Kepala Perpustakaan]',
    schedule: 'Senin sampai Jumat, pukul 07.30 hingga 15.00 WIB',
    location: 'Gedung Perpustakaan, SMA Negeri 1 Parakansalak',
    officialUrl: 'https://sman1parakansalak.sch.id/perpustakaan/'
  },
  {
    slug: 'sarana-olahraga',
    name: 'Sarana Olahraga',
    shortDesc: 'Lapangan basket, futsal, dan voli terbuka dengan latar perbukitan hijau Parakansalak.',
    fullDesc: [
      'Sarana Olahraga SMA Negeri 1 Parakansalak mencakup lapangan multifungsi terbuka yang dimanfaatkan untuk basket, futsal, dan bola voli, baik pada jam pelajaran Pendidikan Jasmani maupun latihan ekstrakurikuler.',
      'Berada di area kampus yang asri dan berudara sejuk, lapangan ini juga menjadi lokasi berbagai agenda kebersamaan sekolah seperti Classmeeting dan upacara.'
    ],
    highlights: [
      'Lapangan basket, futsal, dan bola voli terbuka yang terawat',
      'Digunakan untuk pelajaran PJOK, latihan ekskul, dan ajang Classmeeting',
      'Dikelilingi pepohonan rindang yang menjaga kenyamanan aktivitas luar ruang'
    ],
    image: '/images/sports-court.jpg',
    imageAlt: 'Siswa bermain basket di lapangan olahraga terbuka SMA Negeri 1 Parakansalak',
    width: 1024,
    height: 768,
    gallery: [
      {
        src: '/images/sports-court.jpg',
        alt: 'Lapangan basket dan olahraga terbuka',
        width: 1024,
        height: 768
      },
      {
        src: '/images/paskibra-pramuka.jpg',
        alt: 'Lapangan utama digunakan untuk latihan baris-berbaris',
        width: 1024,
        height: 768
      },
      {
        src: '/images/hero-school.jpg',
        alt: 'Suasana lapangan dan bangunan sekolah di pagi hari',
        width: 1440,
        height: 810
      }
    ],
    coordinator: '[Placeholder: Koordinator Sarana Olahraga]',
    schedule: 'Senin sampai Sabtu, jam pelajaran PJOK & latihan ekstrakurikuler',
    location: 'Lapangan Utama SMA Negeri 1 Parakansalak',
    officialUrl: 'https://sman1parakansalak.sch.id/sarana-olahraga/'
  }
];

export const EXTRACURRICULARS: Extracurricular[] = [
  {
    slug: 'irma',
    name: 'IRMA',
    category: 'Keagamaan & Karakter',
    shortDesc: 'Ikatan Remaja Masjid yang membina kajian keislaman, akhlak mulia, dan peringatan PHBI.',
    fullDesc: [
      'Ekstrakurikuler IRMA (Ikatan Remaja Masjid) merupakan wadah pembinaan spiritualitas, literasi keagamaan, dan kepemimpinan remaja muslim di SMA Negeri 1 Parakansalak.',
      'Anggota IRMA aktif menggerakkan kegiatan rutin keagamaan, baca tulis Al-Quran, kajian remaja, serta menjadi panitia pelaksana Peringatan Hari Besar Islam (PHBI) di sekolah.'
    ],
    activities: [
      'Kajian keislaman rutin dan pembinaan akhlak',
      'Pelatihan baca tulis Al-Quran dan hadroh/shalawat',
      'Kepanitiaan kegiatan PHBI dan bakti sosial sekolah'
    ],
    image: '/images/classroom-seminar.jpg',
    imageAlt: 'Kegiatan kajian dan pembinaan karakter siswa IRMA',
    width: 1024,
    height: 768,
    gallery: [
      { src: '/images/classroom-seminar.jpg', alt: 'Diskusi dan kajian remaja IRMA', width: 1024, height: 768 },
      { src: '/images/library.jpg', alt: 'Literasi keagamaan di sekolah', width: 1024, height: 768 }
    ],
    advisor: '[Placeholder: Pembina IRMA]',
    schedule: 'Rutin mingguan sepulang sekolah (jadwal sesuai kalender kesiswaan)',
    venue: 'Masjid Sekolah & Ruang Pembinaan',
    iconName: 'book-marked',
    officialUrl: 'https://sman1parakansalak.sch.id/irma/'
  },
  {
    slug: 'pramuka',
    name: 'Pramuka',
    category: 'Kepanduan & Kemandirian',
    shortDesc: 'Membentuk jiwa mandiri, gotong royong, cinta alam, dan kepemimpinan di lapangan.',
    fullDesc: [
      'Gerakan Pramuka di SMA Negeri 1 Parakansalak menanamkan nilai Tri Satya dan Dasa Darma melalui latihan kepanduan, penjelajahan alam, tali-temali, serta pengabdian lingkungan.',
      'Kegiatan Pramuka juga bersinergi kuat dengan visi sekolah berbudaya lingkungan melalui aksi penghijauan dan bakti kebersihan.'
    ],
    activities: [
      'Latihan rutin kepanduan, pioneering, dan baris-berbaris',
      'Perkemahan pelantikan penegak dan jelajah alam',
      'Aksi peduli lingkungan dan bakti sosial masyarakat'
    ],
    image: '/images/paskibra-pramuka.jpg',
    imageAlt: 'Anggota Pramuka dan Paskibra berlatih disiplin di lapangan sekolah',
    width: 1024,
    height: 768,
    gallery: [
      { src: '/images/paskibra-pramuka.jpg', alt: 'Latihan rutin Pramuka di lapangan', width: 1024, height: 768 },
      { src: '/images/eco-compost.jpg', alt: 'Aksi kepedulian lingkungan bersama siswa', width: 1024, height: 768 }
    ],
    advisor: '[Placeholder: Pembina Pramuka]',
    schedule: 'Latihan rutin mingguan (jadwal sesuai kalender ekstrakurikuler)',
    venue: 'Lapangan Utama SMA Negeri 1 Parakansalak',
    iconName: 'compass',
    officialUrl: 'https://sman1parakansalak.sch.id/pramuka/'
  },
  {
    slug: 'paskibra',
    name: 'Paskibra',
    category: 'Kedisiplinan & Nasionalisme',
    shortDesc: 'Pasukan pengibar bendera yang melatih kekompakan, ketegasan, dan rasa cinta tanah air.',
    fullDesc: [
      'Paskibra SMA Negeri 1 Parakansalak melatih peserta didik dalam peraturan baris-berbaris (PBB), tata upacara bendera, serta penguatan mental disiplin dan kerja sama tim.',
      'Anggota Paskibra bertugas pada upacara bendera rutin maupun peringatan Hari Besar Nasional (PHBN) seperti HUT Kemerdekaan RI.'
    ],
    activities: [
      'Latihan Peraturan Baris-Berbaris (PBB) dan formasi pengibaran',
      'Petugas upacara hari Senin dan peringatan PHBN',
      'Persiapan seleksi Paskibraka tingkat kecamatan dan kabupaten'
    ],
    image: '/images/paskibra-pramuka.jpg',
    imageAlt: 'Latihan baris-berbaris pasukan Paskibra SMA Negeri 1 Parakansalak',
    width: 1024,
    height: 768,
    gallery: [
      { src: '/images/paskibra-pramuka.jpg', alt: 'Formasi latihan Paskibra di halaman sekolah', width: 1024, height: 768 },
      { src: '/images/hero-school.jpg', alt: 'Halaman upacara SMA Negeri 1 Parakansalak', width: 1440, height: 810 }
    ],
    advisor: '[Placeholder: Pembina Paskibra]',
    schedule: 'Latihan rutin dua kali sepekan sepulang sekolah',
    venue: 'Lapangan Upacara SMA Negeri 1 Parakansalak',
    iconName: 'flag',
    officialUrl: 'https://sman1parakansalak.sch.id/paskibra/'
  },
  {
    slug: 'pmr',
    name: 'PMR',
    category: 'Kemanusiaan & Kesehatan',
    shortDesc: 'Palang Merah Remaja yang sigap dalam pertolongan pertama, UKS, dan edukasi hidup sehat.',
    fullDesc: [
      'Palang Merah Remaja (PMR) Wira SMA Negeri 1 Parakansalak melatih kepedulian kemanusiaan, keterampilan pertolongan pertama (PP), serta pengelolaan kesehatan remaja di lingkungan sekolah.',
      'Tim PMR senantiasa siaga mendampingi kegiatan upacara, olahraga, Classmeeting, hingga acara besar sekolah.'
    ],
    activities: [
      'Pelatihan Pertolongan Pertama (PP) dan perawatan keluarga',
      'Tim siaga kesehatan pada upacara dan kegiatan sekolah',
      'Kampanye kebersihan diri dan lingkungan sehat'
    ],
    image: '/images/science-lab.jpg',
    imageAlt: 'Simulasi edukasi kesehatan dan keterampilan medis dasar siswa',
    width: 1024,
    height: 768,
    gallery: [
      { src: '/images/science-lab.jpg', alt: 'Pembelajaran kesehatan dasar', width: 1024, height: 768 },
      { src: '/images/hero-school.jpg', alt: 'Area layanan UKS dan kampus', width: 1440, height: 810 }
    ],
    advisor: '[Placeholder: Pembina PMR]',
    schedule: 'Latihan rutin mingguan sepulang sekolah',
    venue: 'Ruang UKS & Halaman Sekolah',
    iconName: 'heart-pulse',
    officialUrl: 'https://sman1parakansalak.sch.id/pmr/'
  },
  {
    slug: 'silat',
    name: 'Silat',
    category: 'Bela Diri & Budaya',
    shortDesc: 'Pelestarian pencak silat nusantara yang memadukan ketangkasan fisik, seni jurus, dan sportivitas.',
    fullDesc: [
      'Ekstrakurikuler Pencak Silat melestarikan seni bela diri warisan budaya bangsa sekaligus membangun kebugaran, kepercayaan diri, serta pengendalian diri peserta didik.',
      'Latihan mencakup penguasaan jurus dasar, seni tunggal/ganda, hingga teknik tanding yang menjunjung tinggi sportivitas.'
    ],
    activities: [
      'Latihan teknik dasar kuda-kuda, tangkisan, dan jurus seni',
      'Pembinaan fisik dan mental tanding secara aman',
      'Penampilan seni bela diri pada acara Pensi dan PHBN'
    ],
    image: '/images/sports-court.jpg',
    imageAlt: 'Aktivitas olahraga dan latihan ketangkasan siswa di lapangan terbuka',
    width: 1024,
    height: 768,
    gallery: [
      { src: '/images/sports-court.jpg', alt: 'Area latihan luar ruang sekolah', width: 1024, height: 768 },
      { src: '/images/hero-school.jpg', alt: 'Lingkungan lapangan SMA Negeri 1 Parakansalak', width: 1440, height: 810 }
    ],
    advisor: '[Placeholder: Pembina & Pelatih Silat]',
    schedule: 'Latihan rutin sore hari sesuai jadwal ekskul',
    venue: 'Lapangan & Selasar Olahraga Sekolah',
    iconName: 'shield',
    officialUrl: 'https://sman1parakansalak.sch.id/silat/'
  },
  {
    slug: 'karate',
    name: 'Karate',
    category: 'Bela Diri & Prestasi',
    shortDesc: 'Latihan kata, kumite, dan disiplin bela diri untuk membentuk mental tangguh dan berprestasi.',
    fullDesc: [
      'Ekstrakurikuler Karate di SMA Negeri 1 Parakansalak membina kedisiplinan, konsentrasi, serta kebugaran jasmani siswa melalui penguasaan kihon, kata, dan kumite.',
      'Setiap sesi latihan diarahkan untuk membangun rasa hormat terhadap sesama serta kesiapan mengikuti kejuaraan pelajar.'
    ],
    activities: [
      'Penguasaan teknik dasar kihon, rangkaian kata, dan latihan kumite',
      'Pembinaan etika dojo dan kedisiplinan berlatih',
      'Persiapan ujian kenaikan tingkat dan kejuaraan pelajar'
    ],
    image: '/images/paskibra-pramuka.jpg',
    imageAlt: 'Latihan kedisiplinan dan ketangkasan siswa di lapangan kampus',
    width: 1024,
    height: 768,
    gallery: [
      { src: '/images/paskibra-pramuka.jpg', alt: 'Latihan kedisiplinan siswa di halaman sekolah', width: 1024, height: 768 },
      { src: '/images/sports-court.jpg', alt: 'Area latihan fisik dan olahraga', width: 1024, height: 768 }
    ],
    advisor: '[Placeholder: Pembina & Pelatih Karate]',
    schedule: 'Latihan rutin mingguan sore hari',
    venue: 'Lapangan Utama SMA Negeri 1 Parakansalak',
    iconName: 'award',
    officialUrl: 'https://sman1parakansalak.sch.id/karate/'
  },
  {
    slug: 'seni',
    name: 'Seni',
    category: 'Kreativitas & Budaya',
    shortDesc: 'Ruang ekspresi musik, tari tradisional dan modern, vokal, serta pementasan Pensi sekolah.',
    fullDesc: [
      'Ekstrakurikuler Seni menampung beragam bakat kreatif siswa mulai dari seni tari tradisional Sunda, paduan suara, musik akustik, hingga seni rupa.',
      'Kelompok seni sekolah berperan aktif memeriahkan Pentas Seni (Pensi), upacara adat pelepasan siswa, serta kegiatan budaya daerah.'
    ],
    activities: [
      'Latihan tari tradisional Jawa Barat, musik, dan olah vokal',
      'Penggarapan pertunjukan untuk Pensi dan acara sekolah',
      'Kolaborasi karya seni rupa dan dekorasi panggung'
    ],
    image: '/images/library.jpg',
    imageAlt: 'Siswa berkolaborasi menyiapkan karya seni dan literasi budaya',
    width: 1024,
    height: 768,
    gallery: [
      { src: '/images/library.jpg', alt: 'Diskusi konsep kreatif siswa', width: 1024, height: 768 },
      { src: '/images/classroom-seminar.jpg', alt: 'Latihan dan pertemuan anggota ekstrakurikuler', width: 1024, height: 768 }
    ],
    advisor: '[Placeholder: Pembina Ekstrakurikuler Seni]',
    schedule: 'Latihan rutin mingguan sesuai peminatan bidang seni',
    venue: 'Ruang Seni & Aula SMA Negeri 1 Parakansalak',
    iconName: 'palette',
    officialUrl: 'https://sman1parakansalak.sch.id/seni/'
  },
  {
    slug: 'olahraga',
    name: 'Olahraga',
    category: 'Kebugaran & Kompetisi',
    shortDesc: 'Pembinaan tim basket, futsal, dan bola voli untuk kesehatan jasmani serta ajang Classmeeting.',
    fullDesc: [
      'Ekstrakurikuler Olahraga memfasilitasi siswa yang gemar berkompetisi sehat di cabang bola basket, futsal, dan bola voli.',
      'Melalui latihan teknik, strategi permainan, dan tanding persahabatan, siswa belajar kerja sama tim, sportivitas, serta gaya hidup aktif.'
    ],
    activities: [
      'Latihan rutin bola basket, futsal, dan bola voli',
      'Pelaksanaan pertandingan persahabatan dan Classmeeting',
      'Pembinaan kebugaran dan persiapan turnamen antar pelajar'
    ],
    image: '/images/sports-court.jpg',
    imageAlt: 'Pertandingan dan latihan bola basket siswa di lapangan SMA Negeri 1 Parakansalak',
    width: 1024,
    height: 768,
    gallery: [
      { src: '/images/sports-court.jpg', alt: 'Latihan basket di lapangan terbuka', width: 1024, height: 768 },
      { src: '/images/hero-school.jpg', alt: 'Lingkungan lapangan olahraga kampus', width: 1440, height: 810 }
    ],
    advisor: '[Placeholder: Pembina Ekstrakurikuler Olahraga]',
    schedule: 'Latihan rutin sore hari di lapangan sekolah',
    venue: 'Lapangan Basket, Futsal & Voli SMA Negeri 1 Parakansalak',
    iconName: 'trophy',
    officialUrl: 'https://sman1parakansalak.sch.id/olahraga/'
  }
];

export const SCHOOL_EVENTS_SUMMARY = [
  { name: 'Pensi', desc: 'Pentas seni dan apresiasi kreativitas siswa' },
  { name: 'PHBI', desc: 'Peringatan Hari Besar Islam bersama warga sekolah' },
  { name: 'PHBN', desc: 'Peringatan Hari Besar Nasional dan upacara kebangsaan' },
  { name: 'Classmeeting', desc: 'Lomba sportivitas antar kelas pasca penilaian semester' },
  { name: 'SPMB', desc: 'Rangkaian penerimaan dan masa pengenalan murid baru' }
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: 'spmb-2025',
    title: 'SPMB 2025',
    date: '1 Juni 2025',
    category: 'SPMB',
    excerpt:
      'Informasi resmi Sistem Penerimaan Murid Baru (SPMB) SMA Negeri 1 Parakansalak tahun ajaran 2025/2026 bagi calon peserta didik dan orang tua.',
    content: [
      'SMA Negeri 1 Parakansalak menyambut calon peserta didik baru melalui Sistem Penerimaan Murid Baru (SPMB) Tahun 2025. Seluruh proses pendaftaran diselenggarakan secara transparan, objektif, dan terintegrasi melalui portal resmi SPMB.',
      'Calon peserta didik bersama orang tua diimbau mempersiapkan kelengkapan berkas administrasi sejak dini, mencermati jadwal tahapan pendaftaran sesuai jalur yang dipilih, serta memantau pengumuman resmi hanya melalui laman sekolah dan portal SPMB.',
      'Untuk informasi teknis pendaftaran, jalur seleksi, persyaratan dokumen, serta panduan alur pendaftaran secara lengkap, silakan mengakses laman portal SPMB SMA Negeri 1 Parakansalak atau menghubungi panitia informasi di sekolah pada hari kerja.'
    ],
    image: '/images/hero-school.jpg',
    imageAlt: 'Gedung dan halaman utama SMA Negeri 1 Parakansalak menyambut peserta SPMB 2025',
    width: 1440,
    height: 810,
    officialUrl: 'https://sman1parakansalak.sch.id/spmb-2025/',
    author: 'Tim Humas & Panitia SPMB'
  },
  {
    slug: 'pembuatan-kompos',
    title: 'Pembuatan Kompos',
    date: '1 Okt 2024',
    category: 'Lingkungan',
    excerpt:
      'Praktik pengolahan sampah organik dedaunan menjadi kompos alami oleh siswa SMA Negeri 1 Parakansalak sebagai wujud sekolah berbudaya lingkungan.',
    content: [
      'Sebagai bagian dari gerakan Sekolah Berbudaya Lingkungan, warga SMA Negeri 1 Parakansalak melaksanakan kegiatan pembuatan kompos secara mandiri dengan memanfaatkan sampah organik dari lingkungan kampus, terutama dedaunan kering dan sisa tanaman.',
      'Melalui kegiatan ini, peserta didik belajar memilah sampah sejak sumbernya, mencacah bahan organik, mengatur kelembapan komposter, hingga memanen pupuk kompos matang yang kaya unsur hara.',
      'Pupuk kompos yang dihasilkan kemudian digunakan kembali untuk menyuburkan taman sekolah dan tanaman penghijauan. Kebiasaan baik ini diharapkan terbawa ke lingkungan rumah masing-masing siswa.'
    ],
    image: '/images/eco-compost.jpg',
    imageAlt: 'Siswa mengelola bahan organik dalam kotak pembuatan kompos di kebun sekolah',
    width: 1024,
    height: 768,
    officialUrl: 'https://sman1parakansalak.sch.id/pembuatan-kompos/',
    author: 'Tim Adiwiyata & Lingkungan'
  },
  {
    slug: 'hidroponik-smanpark',
    title: 'Hidroponik Smanpark',
    date: '1 Okt 2024',
    category: 'Lingkungan',
    excerpt:
      'Pengembangan kebun Hidroponik Smanpark sebagai media belajar budidaya sayuran sehat, hemat lahan, dan peduli kelestarian lingkungan.',
    content: [
      'Hidroponik Smanpark menjadi salah satu ikon kegiatan ramah lingkungan di SMA Negeri 1 Parakansalak. Dengan sistem instalasi pipa nutrisi yang tertata rapi, siswa menanam dan merawat aneka sayuran hijau seperti selada dan pakcoy.',
      'Kegiatan ini memadukan ilmu biologi, ketelitian pengukuran nutrisi air, serta jiwa kewirausahaan siswa. Selain menghasilkan panen segar yang sehat, kebun hidroponik juga memperindah area hijau sekolah.',
      'Melalui pengelolaan berkala bersama guru pembimbing, siswa mendapatkan pengalaman praktik langsung tentang pertanian modern yang berkelanjutan.'
    ],
    image: '/images/eco-hydroponics.jpg',
    imageAlt: 'Siswa merawat sayuran segar pada instalasi Hidroponik Smanpark',
    width: 1024,
    height: 768,
    officialUrl: 'https://sman1parakansalak.sch.id/biopori-smanpark/',
    author: 'Tim Adiwiyata & Lingkungan'
  },
  {
    slug: 'biopori-selamatkan-bumi',
    title: 'Biopori: Selamatkan Bumi, Mulai dari Halaman Rumah',
    date: '30 Sep 2024',
    category: 'Lingkungan',
    excerpt:
      'Langkah sederhana membuat lubang resapan biopori untuk membantu penyerapan air hujan dan mengolah sampah organik secara alami.',
    content: [
      'Lubang resapan biopori merupakan teknologi tepat guna yang sederhana namun berdampak besar bagi kelestarian lingkungan. Dengan membuat lubang silindris ke dalam tanah dan mengisinya dengan sampah organik, daya resap air hujan meningkat secara nyata.',
      'Di SMA Negeri 1 Parakansalak, edukasi pembuatan biopori dikenalkan kepada siswa tidak hanya untuk diterapkan di halaman sekolah, tetapi juga sebagai gerakan yang dapat dimulai dari halaman rumah masing-masing.',
      'Selain membantu mengurangi genangan air saat musim hujan, aktivitas organisme tanah di dalam biopori secara alami mengubah limbah organik menjadi kompos penyubur tanah.'
    ],
    image: '/images/hero-school.jpg',
    imageAlt: 'Taman hijau dan area resapan air di SMA Negeri 1 Parakansalak',
    width: 1440,
    height: 810,
    officialUrl: 'https://sman1parakansalak.sch.id/biopori-selamatkan-bumi-mulai-dari-halaman-rumah/',
    author: 'Tim Adiwiyata & Lingkungan'
  },
  {
    slug: 'karbol-dari-sereh',
    title: 'Revolusi Pembersih Lantai: Karbol dari Sereh, Ramah Lingkungan dan Efektif!',
    date: '30 Sep 2024',
    category: 'Lingkungan',
    excerpt:
      'Inovasi pemanfaatan batang sereh menjadi cairan pembersih lantai alami yang segar, aman, dan mengurangi ketergantungan pada bahan kimia keras.',
    content: [
      'Tanaman sereh yang mudah dijumpai di sekitar Parakansalak ternyata menyimpan manfaat besar sebagai bahan dasar cairan pembersih lantai alami. Kandungan minyak atsiri pada sereh memberikan aroma segar sekaligus membantu menjaga kebersihan ruang kelas.',
      'Melalui praktik laboratorium dan proyek ramah lingkungan, siswa SMA Negeri 1 Parakansalak mempelajari proses pengolahan ekstrak sereh menjadi karbol alami yang aman digunakan sehari-hari.',
      'Inovasi sederhana ini membuktikan bahwa kepedulian terhadap bumi dapat diwujudkan melalui kreativitas sains terapan yang dekat dengan kehidupan sehari-hari.'
    ],
    image: '/images/eco-lemongrass.jpg',
    imageAlt: 'Batang sereh segar dan cairan karbol ramah lingkungan hasil praktik siswa',
    width: 1024,
    height: 768,
    officialUrl:
      'https://sman1parakansalak.sch.id/revolusi-pembersih-lantai-karbol-dari-sereh-ramah-lingkungan-dan-efektif/',
    author: 'Tim Sains & Lingkungan'
  },
  {
    slug: 'seminar-ctl-2024',
    title: 'Seminar CTL 2024',
    date: '26 Sep 2024',
    category: 'Akademik',
    excerpt:
      'Penguatan metode pembelajaran Contextual Teaching and Learning (CTL) guna menghadirkan proses belajar yang relevan dan bermakna bagi peserta didik.',
    content: [
      'SMA Negeri 1 Parakansalak menyelenggarakan Seminar Contextual Teaching and Learning (CTL) 2024 sebagai bagian dari upaya peningkatan mutu pembelajaran di kelas.',
      'Pendekatan CTL membantu guru mengaitkan materi pelajaran dengan situasi kehidupan nyata siswa, sehingga proses belajar terasa lebih hidup, partisipatif, dan mendorong kemampuan pemecahan masalah.',
      'Melalui forum diskusi dan berbagi praktik baik antarpendidik, diharapkan kualitas layanan pembelajaran di seluruh mata pelajaran terus meningkat.'
    ],
    image: '/images/classroom-seminar.jpg',
    imageAlt: 'Suasana seminar dan diskusi pembelajaran kontekstual di SMA Negeri 1 Parakansalak',
    width: 1024,
    height: 768,
    officialUrl: 'https://sman1parakansalak.sch.id/seminar-ctl-2024/',
    author: 'Tim Kurikulum'
  },
  {
    slug: 'pengimbasan-cgp-jabar',
    title: 'Pengimbasan CGP Jabar',
    date: '26 Sep 2024',
    category: 'Akademik',
    excerpt:
      'Berbagi praktik baik pembelajaran berpihak pada murid melalui kegiatan Pengimbasan Calon Guru Penggerak (CGP) Jawa Barat.',
    content: [
      'Kegiatan Pengimbasan Calon Guru Penggerak (CGP) Jawa Barat menjadi momentum penting bagi komunitas pendidik di SMA Negeri 1 Parakansalak untuk saling menguatkan budaya refleksi dan inovasi pembelajaran.',
      'Materi pengimbasan meliputi kepemimpinan pembelajaran, penguatan budaya positif sekolah, serta penyusunan pengalaman belajar yang inklusif dan kolaboratif.',
      'Sinergi para pendidik diharapkan memberi dampak langsung pada kenyamanan dan kemajuan belajar peserta didik.'
    ],
    image: '/images/library.jpg',
    imageAlt: 'Forum diskusi dan pengimbasan praktik baik pendidikan',
    width: 1024,
    height: 768,
    officialUrl: 'https://sman1parakansalak.sch.id/pengimbasan-cgp-jabar/',
    author: 'Tim Pengembangan Guru'
  },
  {
    slug: 'sosialisasi-ppdb-2024',
    title: 'Sosialisasi PPDB 2024',
    date: '29 Mei 2024',
    category: 'Kegiatan Sekolah',
    excerpt:
      'Dokumentasi kegiatan sosialisasi Penerimaan Peserta Didik Baru (PPDB) 2024 untuk memberikan kejelasan informasi jalur dan tata cara pendaftaran.',
    content: [
      'SMA Negeri 1 Parakansalak menggelar sosialisasi Penerimaan Peserta Didik Baru (PPDB) 2024 kepada masyarakat, sekolah asal, dan calon orang tua siswa agar seluruh ketentuan pendaftaran dapat dipahami secara utuh.',
      'Dalam kegiatan sosialisasi tersebut dipaparkan alur pendaftaran daring, kelengkapan dokumen masing-masing jalur, serta komitmen sekolah dalam menjaga keterbukaan layanan informasi.',
      'Arsip kegiatan ini menjadi rujukan penting dalam peningkatan pelayanan informasi penerimaan peserta didik di tahun-tahun berikutnya.'
    ],
    image: '/images/computer-lab.jpg',
    imageAlt: 'Kesiapan layanan informasi dan fasilitas digital PPDB di SMA Negeri 1 Parakansalak',
    width: 1024,
    height: 768,
    officialUrl: 'https://sman1parakansalak.sch.id/sosialisasi-ppdb-2024/',
    author: 'Tim Humas Sekolah'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Lingkungan Kampus Pagi Hari',
    category: 'Acara Sekolah',
    caption: 'Suasana asri gedung dan halaman utama SMA Negeri 1 Parakansalak di Kabupaten Sukabumi.',
    image: '/images/hero-school.jpg',
    alt: 'Gedung dan halaman rindang SMA Negeri 1 Parakansalak di pagi hari',
    width: 1440,
    height: 810,
    aspectClass: 'aspect-[4/3]'
  },
  {
    id: 'gal-2',
    title: 'Kebun Hidroponik Smanpark',
    category: 'Lingkungan',
    caption: 'Siswa memeriksa pertumbuhan sayuran hijau pada instalasi hidroponik ramah lingkungan.',
    image: '/images/eco-hydroponics.jpg',
    alt: 'Siswa merawat tanaman hidroponik di rumah kaca sekolah',
    width: 1024,
    height: 768,
    aspectClass: 'aspect-[4/5]'
  },
  {
    id: 'gal-3',
    title: 'Praktikum Laboratorium IPA',
    category: 'Akademik',
    caption: 'Pengamatan mikroskop dan praktikum larutan ilmiah di Laboratorium IPA.',
    image: '/images/science-lab.jpg',
    alt: 'Siswa melakukan percobaan sains dengan mikroskop di laboratorium',
    width: 1024,
    height: 768,
    aspectClass: 'aspect-[4/3]'
  },
  {
    id: 'gal-4',
    title: 'Latihan Paskibra & Pramuka',
    category: 'Ekskul',
    caption: 'Latihan kedisiplinan dan baris-berbaris anggota Paskibra dan Pramuka di lapangan utama.',
    image: '/images/paskibra-pramuka.jpg',
    alt: 'Anggota Paskibra dan Pramuka berlatih di halaman upacara sekolah',
    width: 1024,
    height: 768,
    aspectClass: 'aspect-[4/5]'
  },
  {
    id: 'gal-5',
    title: 'Pengolahan Kompos Organik',
    category: 'Lingkungan',
    caption: 'Aksi nyata siswa mengolah dedaunan kering menjadi kompos subur bagi taman kampus.',
    image: '/images/eco-compost.jpg',
    alt: 'Siswa mengolah daun kering menjadi kompos organik di kebun sekolah',
    width: 1024,
    height: 768,
    aspectClass: 'aspect-[4/3]'
  },
  {
    id: 'gal-6',
    title: 'Kegiatan Olahraga & Classmeeting',
    category: 'Ekskul',
    caption: 'Semangat sportivitas siswa di lapangan basket terbuka dengan latar bukit hijau Sukabumi.',
    image: '/images/sports-court.jpg',
    alt: 'Siswa bermain basket di lapangan olahraga sekolah',
    width: 1024,
    height: 768,
    aspectClass: 'aspect-[4/3]'
  },
  {
    id: 'gal-7',
    title: 'Literasi di Perpustakaan Sekolah',
    category: 'Akademik',
    caption: 'Suasana belajar mandiri dan diskusi kelompok siswa di ruang baca Perpustakaan.',
    image: '/images/library.jpg',
    alt: 'Siswa membaca dan berdiskusi bersama di perpustakaan sekolah',
    width: 1024,
    height: 768,
    aspectClass: 'aspect-[4/5]'
  },
  {
    id: 'gal-8',
    title: 'Inovasi Karbol Alami dari Sereh',
    category: 'Lingkungan',
    caption: 'Praktik pembuatan cairan pembersih lantai alami berbahan ekstrak sereh segar.',
    image: '/images/eco-lemongrass.jpg',
    alt: 'Proses persiapan batang sereh dan cairan pembersih alami oleh siswa',
    width: 1024,
    height: 768,
    aspectClass: 'aspect-[4/3]'
  }
];

export const DOWNLOAD_ITEMS: DownloadItem[] = [
  {
    id: 'skl',
    placeholderKey: 'download-skl',
    title: 'Surat Keterangan Lulus (SKL)',
    description: 'Unduh format dan pengumuman terkait penerbitan SKL peserta didik kelas XII.',
    fileMeta: 'Tautan placeholder (dapat diganti URL dokumen resmi)',
    iconName: 'file-check'
  },
  {
    id: 'kalender-pendidikan',
    placeholderKey: 'download-kalender',
    title: 'Kalender Pendidikan',
    description: 'Jadwal hari efektif belajar, penilaian semester, libur, dan agenda tahunan sekolah.',
    fileMeta: 'Tautan placeholder (dapat diganti URL PDF resmi)',
    iconName: 'calendar'
  },
  {
    id: 'kelulusan',
    placeholderKey: 'download-kelulusan',
    title: 'Informasi Kelulusan',
    description: 'Akses dokumen pengumuman resmi kelulusan peserta didik SMA Negeri 1 Parakansalak.',
    fileMeta: 'Tautan placeholder (dapat diganti URL portal resmi)',
    iconName: 'graduation-cap'
  }
];

export const STAFF_PLACEHOLDERS: StaffPlaceholder[] = [
  {
    id: 'guru-1',
    initials: 'DJ',
    namePlaceholder: 'Didin Jamaludin, S.Pd, M.Pd',
    role: 'Kepala Sekolah',
    subjectOrUnit: 'Pimpinan Sekolah',
    type: 'guru',
    statusNote: 'Data resmi dari profil sekolah'
  },
  {
    id: 'guru-2',
    initials: 'G1',
    namePlaceholder: '[Placeholder Nama Guru Matematika]',
    role: 'Guru Mata Pelajaran',
    subjectOrUnit: 'Matematika',
    type: 'guru',
    statusNote: 'Ganti dengan data resmi dari sman1parakansalak.sch.id/profile-pengajar/'
  },
  {
    id: 'guru-3',
    initials: 'G2',
    namePlaceholder: '[Placeholder Nama Guru Bahasa Indonesia]',
    role: 'Guru Mata Pelajaran',
    subjectOrUnit: 'Bahasa Indonesia',
    type: 'guru',
    statusNote: 'Ganti dengan data resmi pengajar'
  },
  {
    id: 'guru-4',
    initials: 'G3',
    namePlaceholder: '[Placeholder Nama Guru Bahasa Inggris]',
    role: 'Guru Mata Pelajaran',
    subjectOrUnit: 'Bahasa Inggris',
    type: 'guru',
    statusNote: 'Ganti dengan data resmi pengajar'
  },
  {
    id: 'guru-5',
    initials: 'G4',
    namePlaceholder: '[Placeholder Nama Guru Biologi]',
    role: 'Guru Mata Pelajaran & Pembina Lingkungan',
    subjectOrUnit: 'Biologi',
    type: 'guru',
    statusNote: 'Ganti dengan data resmi pengajar'
  },
  {
    id: 'guru-6',
    initials: 'G5',
    namePlaceholder: '[Placeholder Nama Guru Kimia]',
    role: 'Guru Mata Pelajaran',
    subjectOrUnit: 'Kimia',
    type: 'guru',
    statusNote: 'Ganti dengan data resmi pengajar'
  },
  {
    id: 'guru-7',
    initials: 'G6',
    namePlaceholder: '[Placeholder Nama Guru Fisika]',
    role: 'Guru Mata Pelajaran',
    subjectOrUnit: 'Fisika',
    type: 'guru',
    statusNote: 'Ganti dengan data resmi pengajar'
  },
  {
    id: 'guru-8',
    initials: 'G7',
    namePlaceholder: '[Placeholder Nama Guru Informatika]',
    role: 'Guru Mata Pelajaran',
    subjectOrUnit: 'Informatika',
    type: 'guru',
    statusNote: 'Ganti dengan data resmi pengajar'
  },
  {
    id: 'guru-9',
    initials: 'G8',
    namePlaceholder: '[Placeholder Nama Guru PJOK]',
    role: 'Guru Mata Pelajaran',
    subjectOrUnit: 'PJOK',
    type: 'guru',
    statusNote: 'Ganti dengan data resmi pengajar'
  },
  {
    id: 'tu-1',
    initials: 'T1',
    namePlaceholder: '[Placeholder Kepala Tata Usaha]',
    role: 'Koordinator Administrasi Sekolah',
    subjectOrUnit: 'Administrasi Umum',
    type: 'tu',
    statusNote: 'Ganti dengan data resmi dari sman1parakansalak.sch.id/profil-tata-usaha/'
  },
  {
    id: 'tu-2',
    initials: 'T2',
    namePlaceholder: '[Placeholder Staf Kesiswaan & Dapodik]',
    role: 'Operator & Layanan Data Siswa',
    subjectOrUnit: 'Kesiswaan & Data',
    type: 'tu',
    statusNote: 'Ganti dengan data resmi staf TU'
  },
  {
    id: 'tu-3',
    initials: 'T3',
    namePlaceholder: '[Placeholder Staf Persuratan & Arsip]',
    role: 'Layanan Surat & Legalisir',
    subjectOrUnit: 'Persuratan',
    type: 'tu',
    statusNote: 'Ganti dengan data resmi staf TU'
  },
  {
    id: 'tu-4',
    initials: 'T4',
    namePlaceholder: '[Placeholder Staf Sarana & Perpustakaan]',
    role: 'Pengelola Sarana & Layanan Pustaka',
    subjectOrUnit: 'Sarana & Perpustakaan',
    type: 'tu',
    statusNote: 'Ganti dengan data resmi staf TU'
  }
];

export const SCHOOL_HISTORY = {
  title: 'Sejarah SMA Negeri 1 Parakansalak',
  officialUrl: 'https://sman1parakansalak.sch.id/sejarah-sman-1-parakansalak/',
  paragraphs: [
    'SMA Negeri 1 Parakansalak hadir sebagai jawaban atas kebutuhan layanan pendidikan menengah atas negeri bagi masyarakat Kecamatan Parakansalak dan wilayah sekitarnya di Kabupaten Sukabumi, Jawa Barat.',
    'Berlokasi di Jalan Raya Parakansalak, Desa Lebaksari, sekolah ini berkembang dari tahun ke tahun dengan mengedepankan kualitas pembelajaran akademik, pembinaan karakter, serta keterlibatan aktif siswa dalam kegiatan organisasi dan ekstrakurikuler.',
    'Seiring perjalanan waktu, SMA Negeri 1 Parakansalak mengukuhkan jati diri sebagai sekolah yang peduli dan berbudaya lingkungan. Semangat yang terangkum dalam motto Dhirottshaha Sajawopasana terus menjadi pijakan warga sekolah dalam melahirkan generasi yang tekun, berprestasi, mandiri, dan menjaga kelestarian alam.'
  ],
  note: 'Catatan: Ringkasan sejarah pada template ini siap dilengkapi dengan kronologi tahun pendirian, SK resmi, dan daftar kepala sekolah terdahulu dari arsip resmi sman1parakansalak.sch.id/sejarah-sman-1-parakansalak/.'
};
