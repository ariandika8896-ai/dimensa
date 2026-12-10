import { CategoryType, GradeLevel, LearningMaterial } from '../types/game';

export const LEARNING_MATERIALS: LearningMaterial[] = [
  // ==================== KELAS X - IPA ====================
  {
    id: 'mat_x_ipa_1',
    grade: 'X',
    category: 'IPA',
    subjectTag: 'Fisika · Besaran & Pengukuran',
    title: 'Ketelitian Pengukuran dan Angka Penting',
    summary:
      'Setiap pengukuran ilmiah memiliki batas ketelitian alat ukur. Memahami besaran pokok, konversi satuan SI, dan aturan angka penting membantu ilmuwan melaporkan hasil eksperimen secara akurat.',
    keyPoints: [
      'Besaran pokok terdiri dari panjang (m), massa (kg), waktu (s), suhu (K), kuat arus (A), jumlah zat (mol), dan intensitas cahaya (cd).',
      'Jangka sorong memiliki ketelitian 0,1 mm (0,01 cm), sedangkan mikrometer sekrup mencapai 0,01 mm.',
      'Semua angka bukan nol adalah angka penting; angka nol di antara angka bukan nol juga termasuk angka penting.',
    ],
    realLifeExample:
      'Teknisi otomotif memakai mikrometer sekrup untuk mengukur ketebalan kampas rem atau diameter piston agar mesin bekerja presisi tanpa kebocoran.',
    diagramTitle: 'Perbandingan Ketelitian Alat Ukur Panjang',
    diagramNodes: [
      { label: 'Mistar', value: '1 mm', note: 'Pengukuran panjang benda harian' },
      { label: 'Jangka Sorong', value: '0,1 mm', note: 'Diameter dalam, luar, & kedalaman' },
      { label: 'Mikrometer Sekrup', value: '0,01 mm', note: 'Ketebalan pelat tipis & kawat' },
    ],
    quickCheck: {
      question:
        'Sebuah pelat logam tipis diukur ketebalannya menggunakan mikrometer sekrup dan terbaca 2,45 mm. Berapa jumlah angka penting pada hasil pengukuran tersebut?',
      options: ['1 angka penting', '2 angka penting', '3 angka penting', '4 angka penting'],
      correctIndex: 2,
      explanation:
        'Angka 2, 4, dan 5 semuanya bukan angka nol sehingga ketiganya termasuk angka penting (total 3 angka penting).',
    },
    xpBonus: 35,
  },
  {
    id: 'mat_x_ipa_2',
    grade: 'X',
    category: 'IPA',
    subjectTag: 'Biologi & Kimia · Ekosistem & Energi',
    title: 'Aliran Energi dan Daur Biogeokimia di Ekosistem',
    summary:
      'Energi di ekosistem mengalir satu arah dari produsen menuju konsumen lalu pengurai, sementara materi kimia seperti karbon dan nitrogen terus didaur ulang melalui siklus alami.',
    keyPoints: [
      'Produsen (tumbuhan hijau/fitoplankton) mengubah energi cahaya matahari menjadi energi kimia melalui fotosintesis.',
      'Pada setiap perpindahan tingkat trofik, hanya sekitar 10% energi yang diteruskan ke tingkat berikutnya; sisanya dilepas sebagai panas.',
      'Dekomposer (bakteri dan jamur) mengembalikan unsur hara ke tanah agar dapat dimanfaatkan kembali oleh produsen.',
    ],
    realLifeExample:
      'Penggunaan pupuk kompos dari sisa organik rumah tangga meniru peran dekomposer untuk menjaga kesuburan tanah tanpa merusak keseimbangan nitrogen.',
    diagramTitle: 'Piramida Transfer Energi Trofik',
    diagramNodes: [
      { label: 'Trofik 1 · Produsen', value: '10.000 kkal', note: 'Energi awal hasil fotosintesis' },
      { label: 'Trofik 2 · Herbivora', value: '1.000 kkal', note: 'Hanya ~10% energi tersimpan' },
      { label: 'Trofik 3 · Karnivora', value: '100 kkal', note: 'Semakin ke puncak, energi kian kecil' },
    ],
    quickCheck: {
      question:
        'Jika produsen pada suatu padang rumput menyimpan 5.000 kkal energi, perkiraan energi yang tersedia bagi konsumen tingkat I (herbivora) adalah...',
      options: ['50 kkal', '500 kkal', '2.500 kkal', '4.500 kkal'],
      correctIndex: 1,
      explanation:
        'Sesuai aturan 10%, hanya sekitar 10% × 5.000 kkal = 500 kkal energi yang berpindah ke konsumen tingkat I.',
    },
    xpBonus: 35,
  },

  // ==================== KELAS X - IPS ====================
  {
    id: 'mat_x_ips_1',
    grade: 'X',
    category: 'IPS',
    subjectTag: 'Ekonomi · Kebutuhan & Kelangkaan',
    title: 'Kelangkaan Sumber Daya dan Biaya Peluang',
    summary:
      'Ilmu ekonomi lahir karena kebutuhan manusia tidak terbatas sedangkan alat pemuas kebutuhan bersifat terbatas. Kondisi ini memaksa individu dan masyarakat menentukan pilihan prioritas.',
    keyPoints: [
      'Kelangkaan terjadi ketika sumber daya yang tersedia tidak sebanding dengan jumlah kebutuhan manusia.',
      'Biaya peluang (opportunity cost) adalah nilai alternatif terbaik yang harus dikorbankan ketika memilih suatu keputusan.',
      'Skala prioritas disusun berdasarkan tingkat urgensi: kebutuhan primer, sekunder, dan tersier.',
    ],
    realLifeExample:
      'Seorang pelajar memilih mengikuti kursus desain grafis dibanding bekerja paruh waktu yang berpotensi menghasilkan Rp800.000/bulan; nilai Rp800.000 itulah biaya peluangnya.',
    diagramTitle: 'Alur Pengambilan Keputusan Ekonomi',
    diagramNodes: [
      { label: 'Masalah', value: 'Kelangkaan', note: 'Sumber daya terbatas vs kebutuhan luas' },
      { label: 'Tindakan', value: 'Skala Prioritas', note: 'Memilih kebutuhan paling mendesak' },
      { label: 'Konsekuensi', value: 'Biaya Peluang', note: 'Alternatif terbaik yang dilepaskan' },
    ],
    quickCheck: {
      question:
        'Rina memiliki uang Rp150.000. Ia bingung antara membeli buku persiapan ujian (Rp150.000) atau jaket baru (Rp150.000). Jika Rina membeli buku, manakah yang menjadi biaya peluangnya?',
      options: [
        'Uang Rp150.000 yang dibayarkan ke kasir',
        'Kesempatan memiliki jaket baru',
        'Nilai ilmu dari buku yang dibaca',
        'Diskon toko buku di akhir pekan',
      ],
      correctIndex: 1,
      explanation:
        'Biaya peluang adalah alternatif terbaik yang dikorbankan akibat memilih pilihan lain, yaitu kesempatan memiliki jaket baru.',
    },
    xpBonus: 35,
  },
  {
    id: 'mat_x_ips_2',
    grade: 'X',
    category: 'IPS',
    subjectTag: 'Sosiologi & Geografi · Interaksi Sosial & Ruang',
    title: 'Interaksi Sosial dan Dinamika Wilayah',
    summary:
      'Manusia selalu berinteraksi dalam ruang geografis tertentu. Syarat terjadinya interaksi sosial meliputi kontak sosial dan komunikasi, baik secara langsung maupun melalui media digital.',
    keyPoints: [
      'Interaksi asosiatif (kerja sama, akomodasi, asimilasi) memperkuat persatuan kelompok.',
      'Interaksi disosiatif (persaingan, kontravensi, konflik) muncul akibat perbedaan kepentingan atau tujuan.',
      'Konektivitas ruang antarwilayah (desa–kota) mendorong pertukaran barang, jasa, informasi, dan mobilitas penduduk.',
    ],
    realLifeExample:
      'Petani di dataran tinggi menjual hasil panen ke pasar perkotaan melalui platform digital, menciptakan hubungan saling melengkapi antarwilayah.',
    diagramTitle: 'Pola Interaksi Sosial dalam Masyarakat',
    diagramNodes: [
      { label: 'Syarat Utama', value: 'Kontak + Komunikasi', note: 'Menjadi dasar pertukaran pesan bermakna' },
      { label: 'Bentuk Asosiatif', value: 'Kerja Sama', note: 'Gotong royong & kolaborasi komunitas' },
      { label: 'Bentuk Disosiatif', value: 'Persaingan', note: 'Kompetisi sehat atau gesekan kepentingan' },
    ],
    quickCheck: {
      question:
        'Warga dua kelurahan bekerja bersama membangun saluran drainase untuk mencegah banjir musiman. Bentuk interaksi sosial tersebut tergolong...',
      options: ['Kontravensi', 'Asosiatif (Kerja Sama)', 'Konflik terbuka', 'Akomodasi paksa'],
      correctIndex: 1,
      explanation:
        'Kerja sama demi tujuan bersama merupakan ciri utama interaksi sosial asosiatif.',
    },
    xpBonus: 35,
  },

  // ==================== KELAS X - UMUM ====================
  {
    id: 'mat_x_umum_1',
    grade: 'X',
    category: 'UMUM',
    subjectTag: 'Literasi Digital & Berpikir Kritis',
    title: 'Verifikasi Informasi dan Jejak Digital Sehat',
    summary:
      'Di era informasi cepat, kemampuan memilah fakta dari opini dan misinformasi menjadi keterampilan wajib bagi pelajar SMA agar tidak terjebak hoaks maupun pelanggaran privasi.',
    keyPoints: [
      'Selalu periksa sumber primer, tanggal publikasi, kredibilitas penulis, dan perbandingan dari minimal dua media tepercaya.',
      'Jejak digital bersifat permanen; komentar, unggahan, dan data yang dibagikan dapat memengaruhi reputasi akademik maupun karier.',
      'Bedakan antara fakta (dapat dibuktikan objektif) dan opini (penilaian atau perasaan subjektif).',
    ],
    realLifeExample:
      'Sebelum membagikan tautan beasiswa di grup kelas, siswa mengecek domain resmi penyelenggara dan memverifikasi pengumuman lewat laman resmi lembaga terkait.',
    diagramTitle: 'Checklist 3 Langkah Anti-Misinformasi',
    diagramNodes: [
      { label: '1. Cek Sumber', value: 'Otoritas Resmi', note: 'Pastikan penerbit memiliki rekam jejak jelas' },
      { label: '2. Cek Bukti', value: 'Data & Tanggal', note: 'Waspadai foto lama dengan konteks baru' },
      { label: '3. Cek Silang', value: 'Bandingkan', note: 'Konfirmasi melalui rujukan independen lain' },
    ],
    quickCheck: {
      question:
        'Sebuah pesan berantai di grup chat menjanjikan kuota gratis dengan meminta siswa mengisi NIK dan kata sandi akun sekolah. Tindakan paling tepat adalah...',
      options: [
        'Segera mengisi agar tidak kehabisan kuota',
        'Meneruskan pesan ke teman agar ikut mencoba',
        'Mengabaikan, memverifikasi ke pihak sekolah resmi, dan tidak membagikan data sensitif',
        'Mengunggah tangkapan layar data pribadi ke media sosial',
      ],
      correctIndex: 2,
      explanation:
        'Permintaan data sensitif seperti NIK dan kata sandi melalui tautan tidak resmi merupakan ciri phishing yang berbahaya.',
    },
    xpBonus: 35,
  },
  {
    id: 'mat_x_umum_2',
    grade: 'X',
    category: 'UMUM',
    subjectTag: 'Matematika Terapan & Logika',
    title: 'Pola Barisan dan Penalaran Proporsional',
    summary:
      'Penalaran proporsional dan pola bilangan membantu memecahkan masalah praktis mulai dari perencanaan anggaran pribadi, estimasi waktu perjalanan, hingga membaca grafik pertumbuhan.',
    keyPoints: [
      'Perbandingan senilai terjadi ketika kenaikan satu variabel diikuti kenaikan variabel lain dengan rasio tetap.',
      'Perbandingan berbalik nilai terjadi saat penambahan satu variabel (misal jumlah pekerja) mengurangi variabel lain (waktu pengerjaan).',
      'Barisan aritmetika memiliki selisih tetap, sedangkan barisan geometri memiliki rasio pengali tetap.',
    ],
    realLifeExample:
      'Menghitung komposisi bahan resep kue untuk 30 porsi dari resep standar 10 porsi memakai prinsip perbandingan senilai (dikalikan 3).',
    diagramTitle: 'Perbedaan Pola Pertumbuhan',
    diagramNodes: [
      { label: 'Aritmetika', value: '+b per langkah', note: 'Contoh: menabung Rp20.000 setiap minggu' },
      { label: 'Geometri', value: '×r per langkah', note: 'Contoh: pembelahan sel atau bunga majemuk' },
      { label: 'Berbalik Nilai', value: 'x · y = konstan', note: 'Kecepatan naik → waktu tempuh turun' },
    ],
    quickCheck: {
      question:
        'Sebuah tim panitia beranggotakan 4 siswa mampu menyiapkan dekorasi aula dalam 6 jam. Jika ditambah menjadi 8 siswa dengan kecepatan kerja sama, berapa waktu yang dibutuhkan?',
      options: ['12 jam', '6 jam', '3 jam', '2 jam'],
      correctIndex: 2,
      explanation:
        'Ini adalah perbandingan berbalik nilai: 4 × 6 = 8 × t, sehingga t = 24 / 8 = 3 jam.',
    },
    xpBonus: 35,
  },

  // ==================== KELAS XI - IPA ====================
  {
    id: 'mat_xi_ipa_1',
    grade: 'XI',
    category: 'IPA',
    subjectTag: 'Kimia · Laju Reaksi & Kesetimbangan',
    title: 'Faktor Penentu Laju Reaksi dan Katalis',
    summary:
      'Reaksi kimia berlangsung dengan kecepatan berbeda-beda. Menurut teori tumbukan, reaksi hanya terjadi jika partikel bertumbukan dengan orientasi tepat dan energi cukup (energi aktivasi).',
    keyPoints: [
      'Peningkatan konsentrasi memperbanyak jumlah partikel per satuan volume sehingga frekuensi tumbukan meningkat.',
      'Kenaikan suhu memperbesar energi kinetik rata-rata partikel sehingga makin banyak partikel melampaui energi aktivasi.',
      'Katalis mempercepat reaksi dengan menyediakan jalur alternatif berenergi aktivasi lebih rendah tanpa ikut habis bereaksi.',
    ],
    realLifeExample:
      'Enzim amilase di air liur bekerja sebagai biokatalis untuk memecah pati menjadi gula sederhana lebih cepat pada suhu tubuh manusia.',
    diagramTitle: '4 Faktor Pengendali Laju Reaksi',
    diagramNodes: [
      { label: 'Konsentrasi', value: 'Molaritas ↑', note: 'Tumbukan efektif makin sering terjadi' },
      { label: 'Luas Permukaan', value: 'Serbuk > Bongkah', note: 'Bidang sentuh antarreaktan lebih luas' },
      { label: 'Katalis', value: 'Ea ↓', note: 'Menurunkan energi aktivasi reaksi' },
    ],
    quickCheck: {
      question:
        'Mengapa gula pasir halus lebih cepat larut dan bereaksi dibanding gula batu berukuran besar pada suhu air yang sama?',
      options: [
        'Massa jenis gula pasir lebih besar',
        'Luas permukaan bidang sentuh gula halus lebih besar',
        'Gula halus bertindak sebagai katalis',
        'Suhu air otomatis naik oleh gula halus',
      ],
      correctIndex: 1,
      explanation:
        'Semakin kecil ukuran partikel padatan, semakin besar luas permukaan sentuhnya sehingga tumbukan dengan pelarut meningkat.',
    },
    xpBonus: 40,
  },
  {
    id: 'mat_xi_ipa_2',
    grade: 'XI',
    category: 'IPA',
    subjectTag: 'Biologi · Sistem Imun & Fisiologi',
    title: 'Mekanisme Pertahanan Tubuh Spesifik & Nonspesifik',
    summary:
      'Tubuh manusia memiliki sistem pertahanan berlapis untuk menangkal patogen seperti bakteri dan virus, mulai dari penghalang fisik kulit hingga pembentukan antibodi spesifik.',
    keyPoints: [
      'Pertahanan nonspesifik meliputi kulit, mukus, asam lambung, fagositosis oleh makrofag, dan respons inflamasi.',
      'Pertahanan spesifik melibatkan limfosit B (menghasilkan antibodi) dan limfosit T (menyerang sel terinfeksi dan mengoordinasi imun).',
      'Vaksinasi melatih sel memori imun agar tubuh merespons jauh lebih cepat saat patogen asli datang.',
    ],
    realLifeExample:
      'Imunisasi memperkenalkan antigen yang telah dilemahkan sehingga tubuh membangun sel memori tanpa harus mengalami gejala penyakit berat.',
    diagramTitle: 'Lapis Pertahanan Imunitas Manusia',
    diagramNodes: [
      { label: 'Lapis 1 · Fisik', value: 'Kulit & Mukus', note: 'Menghalangi masuknya mikroba secara mekanis' },
      { label: 'Lapis 2 · Bawaan', value: 'Fagosit & Demam', note: 'Menelan patogen secara cepat & umum' },
      { label: 'Lapis 3 · Adaptif', value: 'Sel B & Sel T', note: 'Antibodi spesifik + memori jangka panjang' },
    ],
    quickCheck: {
      question:
        'Sel darah putih yang berperan menghasilkan antibodi spesifik terhadap antigen tertentu adalah...',
      options: ['Eritrosit', 'Trombosit', 'Limfosit B (Sel Plasma)', 'Basofil'],
      correctIndex: 2,
      explanation:
        'Limfosit B berdiferensiasi menjadi sel plasma yang memproduksi antibodi spesifik untuk menetralkan antigen.',
    },
    xpBonus: 40,
  },

  // ==================== KELAS XI - IPS ====================
  {
    id: 'mat_xi_ips_1',
    grade: 'XI',
    category: 'IPS',
    subjectTag: 'Ekonomi · Pendapatan Nasional & Inflasi',
    title: 'Pendapatan Nasional, Pertumbuhan, dan Stabilitas Harga',
    summary:
      'Kesehatan perekonomian suatu negara diukur melalui Produk Domestik Bruto (PDB), tingkat inflasi, serta pemerataan distribusi pendapatan masyarakatnya.',
    keyPoints: [
      'PDB menghitung nilai total barang dan jasa akhir yang diproduksi di dalam batas wilayah suatu negara dalam satu tahun.',
      'Inflasi adalah kenaikan harga barang dan jasa secara umum dan terus-menerus dalam periode tertentu.',
      'Kebijakan moneter (suku bunga acuan) dan fiskal (belanja negara & pajak) digunakan untuk menjaga stabilitas ekonomi.',
    ],
    realLifeExample:
      'Ketika harga kebutuhan pokok melonjak akibat gangguan pasokan pangan, pemerintah menjaga kelancaran distribusi dan bank sentral mengendalikan jumlah uang beredar.',
    diagramTitle: 'Tiga Pendekatan Perhitungan PDB',
    diagramNodes: [
      { label: 'Produksi', value: 'Nilai Tambah', note: 'Menjumlahkan nilai tambah tiap sektor usaha' },
      { label: 'Pendapatan', value: 'Upah + Sewa + Bunga + Laba', note: 'Balas jasa faktor produksi' },
      { label: 'Pengeluaran', value: 'C + I + G + (X - M)', note: 'Konsumsi, investasi, belanja negara, ekspor neto' },
    ],
    quickCheck: {
      question:
        'Dalam rumus pendekatan pengeluaran PDB = C + I + G + (X - M), huruf G melambangkan...',
      options: [
        'Keuntungan perusahaan swasta',
        'Pengeluaran konsumsi pemerintah',
        'Pinjaman luar negeri bersih',
        'Tabungan rumah tangga',
      ],
      correctIndex: 1,
      explanation:
        'G (Government Expenditure) adalah total pengeluaran belanja barang dan jasa oleh pemerintah.',
    },
    xpBonus: 40,
  },
  {
    id: 'mat_xi_ips_2',
    grade: 'XI',
    category: 'IPS',
    subjectTag: 'Sejarah & Sosiologi · Mobilitas & Integrasi Sosial',
    title: 'Mobilitas Sosial dan Penguatan Integrasi Bangsa',
    summary:
      'Perubahan status sosial individu maupun kelompok dalam masyarakat terjadi melalui berbagai saluran, sementara masyarakat majemuk membutuhkan integrasi agar tetap harmonis.',
    keyPoints: [
      'Mobilitas vertikal naik (social climbing) dapat ditempuh lewat jalur pendidikan, prestasi kerja, dan organisasi.',
      'Masyarakat multikultural menuntut sikap toleransi, empati budaya, dan kesetaraan hukum.',
      'Asimilasi dan akulturasi membentuk kekayaan budaya tanpa menghapus identitas dasar daerah.',
    ],
    realLifeExample:
      'Program beasiswa pendidikan tinggi membuka jalur mobilitas sosial vertikal bagi pelajar dari keluarga prasejahtera untuk berkontribusi sebagai tenaga profesional.',
    diagramTitle: 'Saluran Utama Mobilitas Sosial',
    diagramNodes: [
      { label: 'Pendidikan', value: 'Social Elevator', note: 'Meningkatkan kompetensi & akses profesi' },
      { label: 'Ekonomi', value: 'Kewirausahaan', note: 'Inovasi usaha mendorong kesejahteraan' },
      { label: 'Organisasi', value: 'Kepemimpinan', note: 'Jejaring sosial dan kontribusi publik' },
    ],
    quickCheck: {
      question:
        'Seorang guru honorer melanjutkan studi pascasarjana dan kemudian terpilih menjadi kepala sekolah berprestasi. Peristiwa ini merupakan contoh...',
      options: [
        'Mobilitas horizontal',
        'Mobilitas vertikal naik (social climbing)',
        'Mobilitas vertikal turun',
        'Stagnasi sosial',
      ],
      correctIndex: 1,
      explanation:
        'Perpindahan ke kedudukan dan tanggung jawab sosial yang lebih tinggi melalui jalur pendidikan disebut mobilitas vertikal naik.',
    },
    xpBonus: 40,
  },

  // ==================== KELAS XI - UMUM ====================
  {
    id: 'mat_xi_umum_1',
    grade: 'XI',
    category: 'UMUM',
    subjectTag: 'Literasi Finansial & Manajemen Risiko',
    title: 'Perencanaan Keuangan Remaja dan Bunga Majemuk',
    summary:
      'Mengelola uang saku, membedakan tabungan dan investasi, serta memahami efek bunga majemuk membekali pelajar menghadapi kemandirian finansial.',
    keyPoints: [
      'Prinsip alokasi 50-30-20 membantu menyeimbangkan kebutuhan pokok, keinginan, dan tabungan masa depan.',
      'Bunga majemuk (compound interest) menghitung imbal hasil bukan hanya dari pokok awal, tetapi juga dari akumulasi bunga sebelumnya.',
      'Dana darurat penting disiapkan sebelum mengambil instrumen berisiko tinggi.',
    ],
    realLifeExample:
      'Menyisihkan Rp100.000 per bulan secara konsisten sejak masa SMA membangun kebiasaan disiplin serta cadangan biaya sertifikasi atau kuliah.',
    diagramTitle: 'Struktur Pengelolaan Keuangan Sehat',
    diagramNodes: [
      { label: '50% Kebutuhan', value: 'Wajib', note: 'Transportasi, makan, perlengkapan belajar' },
      { label: '30% Keinginan', value: 'Fleksibel', note: 'Hobi, hiburan, jajan terukur' },
      { label: '20% Tabungan', value: 'Masa Depan', note: 'Dana darurat & tujuan jangka panjang' },
    ],
    quickCheck: {
      question:
        'Mengapa dana darurat sebaiknya disimpan di instrumen yang likuid (mudah dicairkan) seperti tabungan terpisah dibanding aset yang harganya sangat fluktuatif?',
      options: [
        'Agar dana bisa langsung digunakan saat keadaan mendesak tanpa risiko rugi besar saat dicairkan',
        'Karena tabungan selalu memberi bunga tertinggi dibanding semua investasi',
        'Supaya tidak perlu mencatat pemasukan lagi',
        'Agar uang tidak bisa ditarik sama sekali selama 10 tahun',
      ],
      correctIndex: 0,
      explanation:
        'Dana darurat membutuhkan likuiditas tinggi dan stabilitas nilai agar siap dipakai kapan saja saat kondisi tak terduga.',
    },
    xpBonus: 40,
  },
  {
    id: 'mat_xi_umum_2',
    grade: 'XI',
    category: 'UMUM',
    subjectTag: 'Komunikasi Efektif & Kolaborasi Tim',
    title: 'Argumentasi Logis dan Resolusi Konflik Tim',
    summary:
      'Dalam proyek kelompok atau organisasi sekolah, menyampaikan argumen berbasis data dan mendengarkan aktif mencegah kesalahpahaman serta menghasilkan keputusan lebih baik.',
    keyPoints: [
      'Struktur argumen kuat terdiri atas Klaim (pendapat), Bukti (data/fakta), dan Penalaran (alasan penghubung).',
      'Sesat pikir (logical fallacy) seperti menyerang pribadi (ad hominem) melemahkan kualitas diskusi.',
      'Resolusi konflik kolaboratif fokus pada masalah yang dihadapi bersama, bukan menyalahkan individu.',
    ],
    realLifeExample:
      'Saat memilih jadwal pentas seni OSIS, ketua rapat membandingkan data kehadiran siswa tahun lalu dengan kalender ujian agar keputusan objektif.',
    diagramTitle: 'Anatomi Argumen yang Kuat',
    diagramNodes: [
      { label: 'Klaim', value: 'Pernyataan Inti', note: 'Posisi atau solusi yang diusulkan' },
      { label: 'Bukti', value: 'Data / Fakta', note: 'Survei, angka, atau observasi nyata' },
      { label: 'Penalaran', value: 'Jembatan Logis', note: 'Menjelaskan mengapa bukti mendukung klaim' },
    ],
    quickCheck: {
      question:
        'Dalam diskusi kelas, seorang peserta menolak ide temannya dengan berkata "Idemu pasti salah karena kamu baru masuk organisasi bulan lalu." Pernyataan ini termasuk...',
      options: [
        'Data empiris yang valid',
        'Sesat pikir ad hominem (menyerang pribadi, bukan argumen)',
        'Penalaran deduktif',
        'Konfirmasi statistik',
      ],
      correctIndex: 1,
      explanation:
        'Menolak gagasan berdasarkan latar belakang orangnya, bukan isi argumennya, disebut sesat pikir ad hominem.',
    },
    xpBonus: 40,
  },

  // ==================== KELAS XII - IPA ====================
  {
    id: 'mat_xii_ipa_1',
    grade: 'XII',
    category: 'IPA',
    subjectTag: 'Fisika Modern · Induksi & Energi Terbarukan',
    title: 'Induksi Elektromagnetik dan Pembangkit Listrik Modern',
    summary:
      'Prinsip induksi elektromagnetik Faraday menjadi tulang punggung generator listrik modern, mulai dari turbin air hingga pembangkit energi terbarukan.',
    keyPoints: [
      'Perubahan fluks magnetik terhadap waktu pada suatu kumparan menimbulkan gaya gerak listrik (GGL) induksi.',
      'Menurut Hukum Lenz, arah arus induksi selalu melawan perubahan fluks magnetik yang menimbulkannya.',
      'Transformator menggunakan prinsip induksi timbal balik untuk menaikkan (step-up) atau menurunkan (step-down) tegangan AC.',
    ],
    realLifeExample:
      'Pembangkit Listrik Tenaga Bayu (PLTB) memutar rotor generator sehingga terjadi perubahan fluks magnetik kontinu yang menghasilkan listrik ke jaringan kota.',
    diagramTitle: 'Rantai Transformasi Energi Pembangkit',
    diagramNodes: [
      { label: 'Energi Kinetik', value: 'Angin / Air', note: 'Memutar bilah turbin secara kontinu' },
      { label: 'Fluks Magnetik', value: 'dΦ / dt', note: 'Kumparan berputar memotong medan magnet' },
      { label: 'Listrik AC + Trafo', value: 'Step-Up Grid', note: 'Tegangan dinaikkan untuk kurangi rugi daya' },
    ],
    quickCheck: {
      question:
        'Mengapa tegangan listrik dari pembangkit dinaikkan terlebih dahulu menggunakan transformator step-up sebelum disalurkan melalui jaringan transmisi jarak jauh?',
      options: [
        'Agar arus listrik yang mengalir lebih kecil sehingga energi yang hilang menjadi panas (I²R) dapat ditekan',
        'Supaya kabel transmisi tidak perlu diisolasi',
        'Agar frekuensi listrik berubah dari AC menjadi DC',
        'Untuk memperbesar hambatan kawat tembaga',
      ],
      correctIndex: 0,
      explanation:
        'Dengan daya sama (P = V·I), menaikkan tegangan membuat arus I mengecil drastis sehingga rugi daya panas I²R sepanjang kabel berkurang.',
    },
    xpBonus: 45,
  },
  {
    id: 'mat_xii_ipa_2',
    grade: 'XII',
    category: 'IPA',
    subjectTag: 'Biologi · Genetika Molekuler & Bioteknologi',
    title: 'Sintesis Protein dan Etika Bioteknologi Modern',
    summary:
      'Informasi genetik dalam DNA diterjemahkan menjadi protein fungsional melalui transkripsi dan translasi, yang kini dimanfaatkan dalam bioteknologi kedokteran dan pangan.',
    keyPoints: [
      'Transkripsi menyalin kode genetik dari rantai DNA menjadi mRNA di dalam inti sel.',
      'Translasi menerjemahkan urutan kodon pada mRNA menjadi rantai asam amino di ribosom dengan bantuan tRNA.',
      'Rekayasa genetika seperti produksi insulin rekombinan memanfaatkan bakteri untuk menghasilkan hormon manusia yang aman.',
    ],
    realLifeExample:
      'Pasien diabetes terbantu oleh insulin manusia hasil rekayasa genetika bakteri E. coli yang diproduksi higienis dan berskala besar.',
    diagramTitle: 'Dogma Sentral Biologi Molekuler',
    diagramNodes: [
      { label: 'DNA (Inti Sel)', value: 'Cetak Biru', note: 'Menyimpan urutan basa nitrogen A, T, C, G' },
      { label: 'Transkripsi → mRNA', value: 'Kodon (A,U,C,G)', note: 'Membawa salinan pesan ke ribosom' },
      { label: 'Translasi → Protein', value: 'Asam Amino', note: 'Membentuk enzim, hormon, & struktur sel' },
    ],
    quickCheck: {
      question:
        'Tahap penerjemahan urutan kodon pada mRNA menjadi rangkaian asam amino di ribosom disebut...',
      options: ['Replikasi', 'Transkripsi', 'Translasi', 'Mutasi'],
      correctIndex: 2,
      explanation:
        'Translasi adalah proses penerjemahan kode genetik mRNA menjadi polipeptida/asam amino oleh ribosom.',
    },
    xpBonus: 45,
  },

  // ==================== KELAS XII - IPS ====================
  {
    id: 'mat_xii_ips_1',
    grade: 'XII',
    category: 'IPS',
    subjectTag: 'Ekonomi · Perdagangan Internasional & Kurs',
    title: 'Neraca Pembayaran dan Strategi Ekspor Nasional',
    summary:
      'Dalam ekonomi terbuka, negara berinteraksi melalui ekspor, impor, serta arus modal. Memahami keunggulan komparatif dan nilai tukar membantu merancang kebijakan perdagangan sehat.',
    keyPoints: [
      'Keunggulan komparatif mendorong negara berfokus pada produk dengan biaya peluang terendah lalu saling berdagang.',
      'Surplus neraca perdagangan terjadi saat nilai ekspor barang dan jasa lebih besar daripada nilai impor.',
      'Hilirisasi produk meningkatkan nilai tambah ekspor dibanding sekadar menjual bahan mentah.',
    ],
    realLifeExample:
      'Mengolah biji kakao mentah menjadi cokelat olahan berkualitas ekspor menaikkan pendapatan perajin lokal dan devisa negara.',
    diagramTitle: 'Dampak Hilirisasi Terhadap Nilai Ekspor',
    diagramNodes: [
      { label: 'Bahan Mentah', value: 'Nilai Tambah Rendah', note: 'Rentan fluktuasi harga komoditas global' },
      { label: 'Pengolahan Industri', value: 'Nilai Tambah Tinggi', note: 'Membuka lapangan kerja terampil lokal' },
      { label: 'Produk Jadi Ekspor', value: 'Devisa & Daya Saing', note: 'Memperkuat neraca transaksi berjalan' },
    ],
    quickCheck: {
      question:
        'Jika dalam satu tahun nilai ekspor suatu negara adalah USD 240 miliar dan nilai impornya USD 210 miliar, maka neraca perdagangannya mengalami...',
      options: [
        'Defisit sebesar USD 30 miliar',
        'Surplus sebesar USD 30 miliar',
        'Keseimbangan nol',
        'Depresiasi mata uang otomatis',
      ],
      correctIndex: 1,
      explanation:
        'Ekspor (240) > Impor (210) menghasilkan surplus neraca perdagangan sebesar USD 30 miliar.',
    },
    xpBonus: 45,
  },
  {
    id: 'mat_xii_ips_2',
    grade: 'XII',
    category: 'IPS',
    subjectTag: 'Geografi & Sosiologi · Pembangunan Berkelanjutan',
    title: 'Tata Ruang Kota Pintar dan Perubahan Sosial Global',
    summary:
      'Pertumbuhan wilayah perkotaan menuntut perencanaan tata ruang yang seimbang antara pertumbuhan ekonomi, inklusi sosial, dan kelestarian lingkungan.',
    keyPoints: [
      'Konsep kota berkelanjutan mengintegrasikan transportasi publik massal, ruang terbuka hijau (minimal 30% wilayah kota), dan pengelolaan limbah terpadu.',
      'Globalisasi mempercepat pertukaran budaya dan teknologi, tetapi dapat memicu kesenjangan digital jika akses infrastruktur tidak merata.',
      'Partisipasi warga dalam perencanaan wilayah meningkatkan ketepatan sasaran pembangunan.',
    ],
    realLifeExample:
      'Pengembangan koridor bus terpadu dan jalur pedestrian teduh mengurangi kemacetan sekaligus menekan emisi karbon perkotaan.',
    diagramTitle: '3 Pilar Pembangunan Wilayah Berkelanjutan',
    diagramNodes: [
      { label: 'Ekonomi Inklusif', value: 'Akses Kerja', note: 'Mendorong UMKM dan produktivitas warga' },
      { label: 'Ekologi Kota', value: 'RTH ≥ 30%', note: 'Resapan air, kualitas udara, & energi bersih' },
      { label: 'Kohesi Sosial', value: 'Fasilitas Setara', note: 'Transportasi ramah disabilitas & ruang publik' },
    ],
    quickCheck: {
      question:
        'Mengapa integrasi angkutan umum massal menjadi salah satu kunci utama tata ruang kota berkelanjutan?',
      options: [
        'Karena mengurangi ketergantungan kendaraan pribadi, kemacetan, dan emisi gas rumah kaca per kapita',
        'Karena melarang warga berjalan kaki di pusat kota',
        'Karena meniadakan ruang terbuka hijau di sekitar stasiun',
        'Karena meningkatkan konsumsi bahan bakar fosil',
      ],
      correctIndex: 0,
      explanation:
        'Angkutan umum massal memindahkan banyak penumpang dengan konsumsi energi dan ruang jalan jauh lebih efisien.',
    },
    xpBonus: 45,
  },

  // ==================== KELAS XII - UMUM ====================
  {
    id: 'mat_xii_umum_1',
    grade: 'XII',
    category: 'UMUM',
    subjectTag: 'Penalaran Data & Probabilitas Keputusan',
    title: 'Membaca Data Statistik dan Bias Pengambilan Keputusan',
    summary:
      'Menjelang kelulusan SMA, siswa perlu mahir membaca grafik statistik, memahami perbedaan korelasi dan kausalitas, serta menghindari bias dalam keputusan penting.',
    keyPoints: [
      'Korelasi antara dua variabel tidak otomatis berarti variabel satu menyebabkan variabel lainnya (korelasi ≠ kausalitas).',
      'Sampel survei yang tidak representatif menghasilkan kesimpulan yang bias terhadap populasi luas.',
      'Mean sensitif terhadap nilai ekstrem (outlier), sedangkan median lebih stabil menggambarkan nilai tengah distribusi miring.',
    ],
    realLifeExample:
      'Saat membandingkan peluang diterima program studi, calon mahasiswa melihat distribusi nilai median dan daya tampung dibanding hanya terpaku pada satu cerita viral.',
    diagramTitle: 'Waspadai 3 Jebakan Interpretasi Data',
    diagramNodes: [
      { label: 'Outlier pada Mean', value: 'Gunakan Median', note: 'Satu nilai sangat besar bisa mendongkrak rata-rata' },
      { label: 'Korelasi ≠ Kausal', value: 'Cari Variabel Lain', note: 'Dua hal naik bersamaan belum tentu saling sebab' },
      { label: 'Bias Sampel', value: 'Acak & Merata', note: 'Survei di satu komunitas saja tidak mewakili semua' },
    ],
    quickCheck: {
      question:
        'Nilai ujian 5 siswa adalah 70, 72, 74, 75, dan 99. Ukuran pemusatan data yang paling stabil menggambarkan mayoritas nilai kelompok tersebut adalah...',
      options: ['Jangkauan (Range)', 'Median (74)', 'Nilai maksimum (99)', 'Selisih kuartil'],
      correctIndex: 1,
      explanation:
        'Median (74) tidak terpengaruh oleh satu nilai ekstrem (99), sehingga lebih representatif untuk mayoritas kelompok.',
    },
    xpBonus: 45,
  },
  {
    id: 'mat_xii_umum_2',
    grade: 'XII',
    category: 'UMUM',
    subjectTag: 'Perencanaan Karier & Etika Kecerdasan Buatan',
    title: 'Etika Teknologi Masa Depan dan Kesiapan Pasca-SMA',
    summary:
      'Perkembangan otomatisasi dan sistem cerdas menuntut lulusan SMA memiliki kombinasi literasi etika digital, kemampuan belajar sepanjang hayat, dan pemecahan masalah kompleks.',
    keyPoints: [
      'Penggunaan teknologi otomatis harus tetap menjaga akuntabilitas manusia, transparansi, dan perlindungan hak cipta serta privasi.',
      'Pemetaan minat, bakat, peluang industri, dan rencana cadangan membantu transisi yang tenang menuju perguruan tinggi atau dunia kerja.',
      'Keterampilan kolaborasi lintas disiplin menjadi pembeda utama tenaga manusia di masa depan.',
    ],
    realLifeExample:
      'Dalam menyusun portofolio karya ilmiah remaja, siswa mencantumkan seluruh rujukan secara jujur dan menguji kebenaran fakta secara mandiri.',
    diagramTitle: 'Peta Kesiapan Lulusan Abad 21',
    diagramNodes: [
      { label: 'Kompetensi Inti', value: 'Kritis & Kreatif', note: 'Mampu merumuskan masalah baru dan solusinya' },
      { label: 'Etika Digital', value: 'Integritas Data', note: 'Menghormati privasi & keaslian karya' },
      { label: 'Adaptabilitas', value: 'Lifelong Learning', note: 'Terus memperbarui keterampilan lintas bidang' },
    ],
    quickCheck: {
      question:
        'Manakah sikap yang mencerminkan integritas akademik saat memanfaatkan perangkat digital untuk menyusun karya tulis?',
      options: [
        'Menyalin seluruh paragraf dari internet tanpa mencantumkan sumber',
        'Memverifikasi keakuratan data, mengolah dengan pemahaman sendiri, dan menuliskan daftar pustaka lengkap',
        'Mengubah nama penulis asli menjadi nama sendiri',
        'Menggunakan data survei fiktif agar grafik terlihat rapi',
      ],
      correctIndex: 1,
      explanation:
        'Verifikasi fakta, pengolahan orisinal, dan pencantuman sumber merupakan fondasi integritas akademik.',
    },
    xpBonus: 45,
  },
];

export function getMaterialsByTrack(grade: GradeLevel, category: CategoryType): LearningMaterial[] {
  return LEARNING_MATERIALS.filter((m) => m.grade === grade && m.category === category);
}
