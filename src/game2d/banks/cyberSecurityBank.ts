import { CYBER_SECURITY_SLIDES } from '../../data/cyberSecurityMaterials.ts';
import type { ActivityQuestion, GradeLevel } from '../../types/game.ts';

interface SlideLinkedQuestionSpec {
  id: string;
  levelNumber: number;
  slideNumber: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  pointIndex: 0 | 1 | 2 | 3;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const SLIDE_LINKED_QUESTION_SPECS: SlideLinkedQuestionSpec[] = [
  // =========================================================================
  // LEVEL 1 — Slide 1: Mengenal Dunia Animasi 3D (7 Soal)
  // =========================================================================
  {
    id: 'l1_q1',
    levelNumber: 1,
    slideNumber: 1,
    pointIndex: 0,
    prompt: 'Apa pengertian yang tepat dari animasi tiga dimensi (3D)?',
    options: [
      'Seni dan teknik menggerakkan objek digital bervolume di dalam ruang virtual tiga dimensi',
      'Kumpulan foto datar yang ditempel di papan tulis secara berurutan',
      'Tulisan teks bergerak tanpa gambar atau objek sama sekali',
      'Rekaman audio latar yang diputar berulang pada video musik',
    ],
    correctIndex: 0,
    explanation:
      'Animasi 3D adalah teknik memberi gerakan dan kehidupan pada objek atau karakter bervolume yang memiliki panjang, lebar, serta tinggi di ruang virtual.',
  },
  {
    id: 'l1_q2',
    levelNumber: 1,
    slideNumber: 1,
    pointIndex: 0,
    prompt: 'Objek 3D memiliki volume dan kedalaman karena tersusun atas tiga ukuran sumbu utama, yaitu...',
    options: [
      'Sumbu A, B, dan C',
      'Panjang (X), lebar (Y), dan tinggi (Z)',
      'Warna, garis, dan bingkai saja',
      'Suara, teks, dan kecepatan putar',
    ],
    correctIndex: 1,
    explanation:
      'Setiap objek 3D memiliki ukuran panjang (X), lebar/kedalaman (Y), dan tinggi (Z) sehingga tampak bervolume dari segala sisi.',
  },
  {
    id: 'l1_q3',
    levelNumber: 1,
    slideNumber: 1,
    pointIndex: 1,
    prompt: 'Perbedaan utama antara animasi 2D dan animasi 3D adalah...',
    options: [
      'Animasi 2D selalu tidak bersuara, sedangkan animasi 3D selalu tanpa warna',
      'Animasi 2D dibuat pada bidang datar (X, Y), sedangkan animasi 3D dibangun di ruang bervolume (X, Y, Z)',
      'Animasi 2D tidak bisa menampilkan karakter manusia, sedangkan animasi 3D tidak bisa menampilkan hewan',
      'Animasi 2D dapat diputar 360 derajat di ruang nyata, sedangkan animasi 3D hanya dilihat dari atas',
    ],
    correctIndex: 1,
    explanation:
      'Animasi 2D bekerja di bidang datar dua sumbu (X, Y), sedangkan animasi 3D memiliki kedalaman ruang tiga sumbu (X, Y, Z) sehingga sudut pandang dapat diputar bebas.',
  },
  {
    id: 'l1_q4',
    levelNumber: 1,
    slideNumber: 1,
    pointIndex: 1,
    prompt: 'Mengapa animasi 3D efisien saat kamera berputar 360 derajat mengelilingi karakter?',
    options: [
      'Karena satu model karakter 3D dapat dilihat dari berbagai sudut kamera tanpa menggambar ulang seluruh tubuh',
      'Karena kamera 3D otomatis menghapus bagian belakang karakter agar tidak terlihat',
      'Karena animasi 3D tidak membutuhkan gambar atau frame sama sekali',
      'Karena karakter 3D hanya memiliki satu sisi datar seperti kertas',
    ],
    correctIndex: 0,
    explanation:
      'Karakter 3D berbentuk utuh di ruang virtual sehingga cukup dibuat satu kali lalu dapat disorot dari arah depan, samping, atas, maupun belakang.',
  },
  {
    id: 'l1_q5',
    levelNumber: 1,
    slideNumber: 1,
    pointIndex: 2,
    prompt: 'Manakah yang termasuk ciri khas utama dari animasi tiga dimensi (3D)?',
    options: [
      'Memiliki volume padat, kedalaman ruang, serta interaksi cahaya dan bayangan yang nyata',
      'Seluruh benda harus datar dan tidak boleh memiliki bayangan sama sekali',
      'Hanya dapat dilihat menggunakan kaca pembesar khusus di atas kertas',
      'Tidak bisa menggunakan sudut kamera close-up maupun wide shot',
    ],
    correctIndex: 0,
    explanation:
      'Ciri khas animasi 3D meliputi kesan volume dan kedalaman ruang, bayangan realistis akibat interaksi cahaya, serta sudut kamera sinematik yang dinamis.',
  },
  {
    id: 'l1_q6',
    levelNumber: 1,
    slideNumber: 1,
    pointIndex: 3,
    prompt: 'Berikut ini yang merupakan contoh penerapan animasi 3D dalam kehidupan sehari-hari adalah...',
    options: [
      'Buku tulis bergaris polos di atas meja',
      'Film animasi layar lebar, karakter video game modern, iklan produk 3D, dan simulasi edukasi IPA',
      'Mesin tik mekanik yang mencetak huruf di kertas karbon',
      'Penggaris plastik datar untuk menggambar garis lurus',
    ],
    correctIndex: 1,
    explanation:
      'Animasi 3D banyak dijumpai dalam film animasi bioskop, game 3D, iklan produk komersial, serta video simulasi pembelajaran seperti tata surya dan anatomi.',
  },
  {
    id: 'l1_q7',
    levelNumber: 1,
    slideNumber: 1,
    pointIndex: 3,
    prompt: 'Bagaimana animasi 3D membantu pembelajaran IPA atau biologi di sekolah?',
    options: [
      'Menghapus seluruh penjelasan guru di dalam kelas',
      'Memvisualisasikan organ tubuh atau tata surya dalam bentuk bervolume yang mudah dipahami siswa',
      'Mengganti seluruh peralatan laboratorium menjadi kertas koran',
      'Membuat gambar menjadi buram agar sulit diamati',
    ],
    correctIndex: 1,
    explanation:
      'Visualisasi edukasi 3D memungkinkan siswa mengamati bentuk bervolume dan cara kerja organ jantung maupun peredaran planet dari berbagai sisi.',
  },

  // =========================================================================
  // LEVEL 2 — Slide 2: Mengenal Objek dan Karakter 3D (7 Soal)
  // =========================================================================
  {
    id: 'l2_q1',
    levelNumber: 2,
    slideNumber: 2,
    pointIndex: 0,
    prompt: 'Dalam dunia 3D, bentuk geometris sederhana siap pakai yang menjadi bahan awal pemodelan disebut...',
    options: [
      'Primitive shapes (bentuk dasar)',
      'Audio tracks (jalur suara)',
      'Pixel filters (efek warna foto)',
      'Subtitle layers (lapisan teks)',
    ],
    correctIndex: 0,
    explanation:
      'Primitive shapes adalah objek geometris dasar seperti Cube, Sphere, Cylinder, dan Cone yang dipakai sebagai fondasi awal membuat objek maupun karakter 3D.',
  },
  {
    id: 'l2_q2',
    levelNumber: 2,
    slideNumber: 2,
    pointIndex: 0,
    prompt: 'Empat bentuk dasar objek 3D yang paling umum digunakan sebagai titik awal pembuatan model adalah...',
    options: [
      'Lingkaran datar, garis putus-putus, panah, dan bingkai teks',
      'Cube (kubus), Sphere (bola), Cylinder (tabung), dan Cone (kerucut)',
      'Kuas cat, penghapus karet, penggaris besi, dan spidol warna',
      'Kertas, kanvas, bingkai foto, dan tinta printer',
    ],
    correctIndex: 1,
    explanation:
      'Cube, Sphere, Cylinder, dan Cone merupakan empat primitive shape utama yang dapat digabungkan untuk menyusun berbagai benda dan bagian tubuh karakter.',
  },
  {
    id: 'l2_q3',
    levelNumber: 2,
    slideNumber: 2,
    pointIndex: 1,
    prompt: 'Apa fungsi unsur Vertex di dalam struktur jaring wireframe (Mesh) objek 3D?',
    options: [
      'Menentukan musik latar yang diputar saat adegan berjalan',
      'Menjadi titik sudut koordinat dalam ruang 3D tempat bertemunya garis tepi',
      'Mengatur tingkat kecerahan layar monitor pengguna',
      'Menyimpan file video hasil ekspor akhir berformat .mp4',
    ],
    correctIndex: 1,
    explanation:
      'Vertex adalah titik sudut koordinat di ruang 3D. Dua vertex dihubungkan oleh Edge, dan susunan tertutup Edge membentuk Face.',
  },
  {
    id: 'l2_q4',
    levelNumber: 2,
    slideNumber: 2,
    pointIndex: 1,
    prompt: 'Garis lurus yang menghubungkan dua buah Vertex dalam struktur wireframe objek 3D disebut...',
    options: ['Edge', 'Face', 'Rig', 'Render'],
    correctIndex: 0,
    explanation:
      'Edge adalah garis rusuk yang menghubungkan dua titik Vertex, sedangkan Face adalah bidang permukaan tertutup yang terbentuk oleh minimal tiga Edge.',
  },
  {
    id: 'l2_q5',
    levelNumber: 2,
    slideNumber: 2,
    pointIndex: 1,
    prompt: 'Bidang permukaan tertutup yang menyusun kulit luar objek 3D dan dibentuk oleh minimal tiga Edge disebut...',
    options: ['Vertex', 'Face', 'Timeline', 'Light'],
    correctIndex: 1,
    explanation:
      'Face merupakan bidang permukaan tertutup (segitiga atau segiempat) pada Mesh yang membentuk tampilan fisik luar objek maupun karakter 3D.',
  },
  {
    id: 'l2_q6',
    levelNumber: 2,
    slideNumber: 2,
    pointIndex: 2,
    prompt: 'Apa yang membedakan karakter 3D dengan benda mati sederhana di dalam sebuah adegan animasi?',
    options: [
      'Karakter 3D dirancang sebagai tokoh cerita dengan proporsi tubuh dan ekspresi agar mampu berakting dan berkomunikasi dengan penonton',
      'Karakter 3D tidak tersusun dari Vertex, Edge, dan Face sama sekali',
      'Karakter 3D hanya boleh berbentuk kotak polos tanpa warna',
      'Karakter 3D tidak dapat ditampilkan di dalam software animasi',
    ],
    correctIndex: 0,
    explanation:
      'Karakter 3D adalah tokoh animasi (seperti manusia, hewan, atau robot) yang didesain memiliki proporsi tubuh dan ekspresi jelas untuk menyampaikan cerita.',
  },
  {
    id: 'l2_q7',
    levelNumber: 2,
    slideNumber: 2,
    pointIndex: 3,
    prompt: 'Langkah awal yang tepat untuk mengembangkan objek sederhana menjadi karakter rubah 3D adalah...',
    options: [
      'Langsung merender layar kosong sebelum membuat satu objek pun',
      'Menyusun gabungan bentuk dasar seperti Cube, Cylinder, Sphere, dan Cone (blocking), lalu merapikan Vertex, Edge, dan Face',
      'Menghapus semua Vertex agar objek tidak terlihat di layar',
      'Mengubah objek 3D menjadi tulisan teks paragraf',
    ],
    correctIndex: 1,
    explanation:
      'Pembuatan karakter diawali dengan menyusun bentuk dasar (blocking) sebagai badan, kepala, kaki, dan telinga, baru kemudian membentuk detail Mesh-nya.',
  },

  // =========================================================================
  // LEVEL 3 — Slide 3: Dasar Pemodelan 3D (3D Modeling) (7 Soal)
  // =========================================================================
  {
    id: 'l3_q1',
    levelNumber: 3,
    slideNumber: 3,
    pointIndex: 0,
    prompt: 'Apa yang dimaksud dengan 3D modeling dalam pembuatan animasi 3D?',
    options: [
      'Proses merekam suara pengisi suara karakter di studio rekaman',
      'Proses merancang, menyusun, dan membentuk objek atau karakter digital berdimensi tiga di komputer',
      'Proses mengunggah video selesai ke media sosial',
      'Proses mencetak brosur kertas berwarna menggunakan printer',
    ],
    correctIndex: 1,
    explanation:
      '3D modeling adalah tahap membentuk objek dan karakter digital tiga dimensi secara bertahap hingga kontur permukaan Mesh rapi dan siap diberi tekstur serta gerakan.',
  },
  {
    id: 'l3_q2',
    levelNumber: 3,
    slideNumber: 3,
    pointIndex: 1,
    prompt: 'Teknik dasar modeling yang menarik atau memanjangkan sebuah bidang Face untuk membentuk lengan, kaki, atau ekor karakter disebut...',
    options: ['Extrude', 'Mute', 'Zoom', 'Playback'],
    correctIndex: 0,
    explanation:
      'Extrude adalah teknik memperpanjang atau menarik bidang Face terpilih untuk menambah volume baru seperti membentuk lengan, kaki, telinga, atau ekor.',
  },
  {
    id: 'l3_q3',
    levelNumber: 3,
    slideNumber: 3,
    pointIndex: 1,
    prompt: 'Mengapa fitur Mirror sangat berguna saat memodelkan karakter 3D yang simetris?',
    options: [
      'Karena Mirror otomatis menghapus sisi kiri agar karakter hanya memiliki satu tangan',
      'Karena bentuk yang dibuat di satu sisi otomatis tercemin ke sisi berlawanan sehingga kiri dan kanan seimbang',
      'Karena Mirror berfungsi untuk mempercepat koneksi internet saat menonton video',
      'Karena Mirror mengubah animasi 3D menjadi sketsa pensil hitam putih',
    ],
    correctIndex: 1,
    explanation:
      'Fitur Mirror mencerminkan penyuntingan sisi kanan ke sisi kiri (atau sebaliknya) secara otomatis sehingga telinga, mata, lengan, dan kaki karakter simetris.',
  },
  {
    id: 'l3_q4',
    levelNumber: 3,
    slideNumber: 3,
    pointIndex: 2,
    prompt: 'Tiga perintah transformasi dasar untuk memindahkan posisi, memutar arah, dan mengubah ukuran objek 3D secara berurutan adalah...',
    options: [
      'Copy, Paste, dan Delete',
      'Move, Rotate, dan Scale',
      'Save, Print, dan Close',
      'Play, Pause, dan Stop',
    ],
    correctIndex: 1,
    explanation:
      'Move menggeser posisi, Rotate memutar arah atau kemiringan, dan Scale mengubah ukuran besar-kecil objek pada sumbu X, Y, maupun Z.',
  },
  {
    id: 'l3_q5',
    levelNumber: 3,
    slideNumber: 3,
    pointIndex: 2,
    prompt: 'Alat transformasi manakah yang harus dipakai jika kamu ingin memipihkan atau memperbesar bagian kepala karakter di Blender?',
    options: ['Scale', 'Render', 'Outliner', 'Mute'],
    correctIndex: 0,
    explanation:
      'Scale digunakan untuk mengubah proporsi ukuran—memperbesar, memperkecil, atau memipihkan objek secara merata maupun pada satu sumbu tertentu.',
  },
  {
    id: 'l3_q6',
    levelNumber: 3,
    slideNumber: 3,
    pointIndex: 3,
    prompt: 'Blender merupakan contoh perangkat lunak pemodelan dan animasi 3D yang populer karena...',
    options: [
      'Gratis, open-source, dan menyediakan fitur lengkap mulai dari modeling, texturing, rigging, animasi, hingga rendering',
      'Hanya dapat menulis dokumen surat dan tabel angka akuntansi',
      'Hanya bisa memutar lagu MP3 tanpa menampilkan gambar 3D',
      'Memerlukan biaya langganan mahal bahkan hanya untuk membuka menu utama',
    ],
    correctIndex: 0,
    explanation:
      'Blender adalah software grafis 3D gratis dan open-source yang lengkap untuk membuat model karakter, material, rigging, animasi, sampai rendering akhir.',
  },
  {
    id: 'l3_q7',
    levelNumber: 3,
    slideNumber: 3,
    pointIndex: 3,
    prompt: 'Dalam antarmuka Blender, area tengah untuk melihat dan membentuk objek serta panel kanan atas yang berisi daftar semua objek adegan adalah...',
    options: [
      '3D Viewport dan Outliner',
      'Recycle Bin dan Calculator',
      'Browser Tab dan Bookmark',
      'Audio Mixer dan Equalizer',
    ],
    correctIndex: 0,
    explanation:
      '3D Viewport adalah kanvas kerja utama tempat melihat serta mengedit model 3D, sedangkan Outliner menampilkan daftar seluruh objek seperti karakter, kamera, dan lampu.',
  },

  // =========================================================================
  // LEVEL 4 — Slide 4: Material, Tekstur, dan Pewarnaan Karakter 3D (7 Soal)
  // =========================================================================
  {
    id: 'l4_q1',
    levelNumber: 4,
    slideNumber: 4,
    pointIndex: 0,
    prompt: 'Apa fungsi utama Material pada sebuah objek atau karakter 3D?',
    options: [
      'Mengatur kecepatan berjalan kaki karakter di sepanjang lantai',
      'Menentukan sifat fisik permukaan objek dalam menyerap serta memantulkan cahaya beserta warna dasarnya',
      'Mengubah ukuran file video setelah proses ekspor selesai',
      'Menghapus seluruh Vertex dan Edge dari ruang kerja Blender',
    ],
    correctIndex: 1,
    explanation:
      'Material mengatur warna dasar (Base Color) dan sifat permukaan objek 3D saat berinteraksi dengan cahaya, misalnya tampak doff, halus, atau mengilap.',
  },
  {
    id: 'l4_q2',
    levelNumber: 4,
    slideNumber: 4,
    pointIndex: 0,
    prompt: 'Mengapa pemilihan warna dasar karakter perlu disesuaikan dengan latar belakang adegan animasi?',
    options: [
      'Agar karakter mudah dibedakan (kontras), menarik dilihat, dan selaras dengan suasana cerita',
      'Agar karakter menyatu hilang dan tidak terlihat oleh penonton',
      'Karena warna dasar otomatis mematikan fungsi kamera di Blender',
      'Agar semua objek di layar berubah menjadi warna abu-abu polos',
    ],
    correctIndex: 0,
    explanation:
      'Warna yang kontras dan serasi menjaga keterbacaan visual karakter terhadap latar belakang serta membangun kesan kepribadian tokoh.',
  },
  {
    id: 'l4_q3',
    levelNumber: 4,
    slideNumber: 4,
    pointIndex: 1,
    prompt: 'Apa fungsi Tekstur saat diterapkan pada model karakter atau objek 3D?',
    options: [
      'Menambahkan detail corak permukaan seperti serat kayu, bulu halus, sisik, atau pola kain tanpa memperberat jumlah Vertex',
      'Membuat objek berhenti total dan tidak bisa dipindahkan lagi',
      'Menggantikan peran tulang rigging agar karakter melompat sendiri',
      'Menghapus bayangan di bawah kaki karakter secara permanen',
    ],
    correctIndex: 0,
    explanation:
      'Tekstur menempelkan gambar atau corak detail (kayu, kain, bulu, batu) ke permukaan Mesh sehingga visual karakter lebih kaya tanpa menambah poligon berlebihan.',
  },
  {
    id: 'l4_q4',
    levelNumber: 4,
    slideNumber: 4,
    pointIndex: 2,
    prompt: 'Manakah perbandingan yang paling tepat antara permukaan objek yang kasar (matte) dengan yang mengkilap (glossy/metallic)?',
    options: [
      'Permukaan kasar memantulkan cermin tajam, sedangkan permukaan mengkilap selalu gelap tanpa pantulan',
      'Permukaan kasar menyebarkan cahaya secara lembut (doff) seperti kain atau kayu, sedangkan permukaan mengkilap memantulkan kilau tajam seperti logam atau kaca',
      'Permukaan kasar hanya ada di animasi 2D, sedangkan permukaan mengkilap hanya ada di kertas lukis',
      'Keduanya menghasilkan pantulan cahaya yang identik sama persis',
    ],
    correctIndex: 1,
    explanation:
      'Tingkat Roughness tinggi menghasilkan permukaan kasar/doff (kain, tanah liat, kayu), sedangkan Roughness rendah atau Metallic tinggi menghasilkan kilau tajam.',
  },
  {
    id: 'l4_q5',
    levelNumber: 4,
    slideNumber: 4,
    pointIndex: 2,
    prompt: 'Jika baju zirah ksatria 3D masih tampak seperti plastik kusam, pengaturan material apa yang perlu diubah?',
    options: [
      'Menaikkan nilai Metallic dan menurunkan Roughness agar memantulkan kilau logam nyata',
      'Menghapus seluruh lampu di adegan agar baju menjadi hitam total',
      'Mengganti karakter menjadi kotak kubus tanpa warna',
      'Memindahkan baju zirah keluar dari jangkauan sudut pandang kamera',
    ],
    correctIndex: 0,
    explanation:
      'Menaikkan sifat logam (Metallic) dan menurunkan kekasaran (Roughness) membuat permukaan terlihat memantulkan cahaya layaknya baja atau emas sungguhan.',
  },
  {
    id: 'l4_q6',
    levelNumber: 4,
    slideNumber: 4,
    pointIndex: 3,
    prompt: 'Bagaimana pengaruh material dan tekstur terhadap tampilan visual sebuah film atau klip animasi 3D?',
    options: [
      'Tidak berpengaruh apa-apa selama bentuk kotaknya sudah ada',
      'Menentukan kejelasan jenis bahan benda, memperkuat gaya artistik (kartun atau realistis), serta menghidupkan suasana cerita',
      'Hanya berfungsi sebagai hiasan di panel Outliner dan tidak muncul saat render',
      'Membuat kecepatan frame video turun menjadi nol secara otomatis',
    ],
    correctIndex: 1,
    explanation:
      'Material, tekstur, dan pewarnaan membedakan benda (kayu vs logam vs kain), menegaskan suasana emosi adegan, dan membuat animasi terasa meyakinkan.',
  },
  {
    id: 'l4_q7',
    levelNumber: 4,
    slideNumber: 4,
    pointIndex: 1,
    prompt: 'Penerapan tekstur dan material yang tepat pada karakter rubah 3D di hutan misalnya adalah...',
    options: [
      'Bulu badan bertekstur lembut sedikit doff agar hangat, sedangkan mata dibuat halus mengkilap agar tampak berbinar hidup',
      'Seluruh tubuh termasuk bulu dan mata dibuat dari batu bata kasar tanpa warna',
      'Menghapus warna putih dan oranye sehingga karakter menjadi transparan tak terlihat',
      'Menempelkan teks angka frame di seluruh wajah karakter',
    ],
    correctIndex: 0,
    explanation:
      'Kombinasi tekstur bulu lembut (matte/rough lembut) pada tubuh dengan material halus mengilap di bagian mata memberi kesan karakter yang ekspresif dan hidup.',
  },

  // =========================================================================
  // LEVEL 5 — Slide 5: Rigging: Membuat Karakter Siap Bergerak (7 Soal)
  // =========================================================================
  {
    id: 'l5_q1',
    levelNumber: 5,
    slideNumber: 5,
    pointIndex: 0,
    prompt: 'Apa pengertian dari Rigging dalam proses pembuatan animasi karakter 3D?',
    options: [
      'Proses memasang sistem kerangka tulang dan kontrol gerak di dalam model 3D agar bagian tubuh karakter bisa digerakkan',
      'Proses memberi warna cat merah dan biru pada permukaan tembok rumah',
      'Proses menulis dialog percakapan tokoh sebelum film direkam',
      'Proses mengekspor hasil akhir video ke format .mp4',
    ],
    correctIndex: 0,
    explanation:
      'Rigging memasang sistem rangka kendali gerak (tulang dan sendi digital) di dalam model 3D sehingga karakter yang tadinya kaku siap diposekan.',
  },
  {
    id: 'l5_q2',
    levelNumber: 5,
    slideNumber: 5,
    pointIndex: 1,
    prompt: 'Dalam software animasi 3D seperti Blender, kesatuan sistem kerangka tulang digital disebut _____, sedangkan setiap ruas penyusunnya disebut _____.',
    options: [
      'Timeline; Keyframe',
      'Armature; Bone',
      'Outliner; Camera',
      'Roughness; Metallic',
    ],
    correctIndex: 1,
    explanation:
      'Armature adalah kerangka rangka tulang digital secara keseluruhan, sedangkan setiap segmen tulang pembentuk bagian tubuh disebut Bone.',
  },
  {
    id: 'l5_q3',
    levelNumber: 5,
    slideNumber: 5,
    pointIndex: 1,
    prompt: 'Fungsi utama Bone pada bagian lengan, kaki, leher, dan ekor karakter 3D adalah...',
    options: [
      'Sebagai penggerak ruas bagian tubuh agar karakter bisa menekuk, menoleh, melangkah, atau mengibas secara terstruktur',
      'Untuk menambah lampu sorot berwarna kuning di langit',
      'Untuk mengganti jenis huruf judul pembuka video',
      'Untuk menghapus bagian ekor agar ukuran file lebih kecil',
    ],
    correctIndex: 0,
    explanation:
      'Setiap Bone mewakili segmen anatomi tubuh karakter sehingga animator dapat memutar atau menggeser bagian tubuh tersebut pada sendi yang tepat.',
  },
  {
    id: 'l5_q4',
    levelNumber: 5,
    slideNumber: 5,
    pointIndex: 2,
    prompt: 'Bagaimana hubungan antara Rigging dengan permukaan kulit (Mesh) saat karakter 3D digerakkan?',
    options: [
      'Tulang hanya berjalan keluar dari tubuh karakter tanpa menyentuh kulit sama sekali',
      'Armature diikatkan ke Mesh (skinning) sehingga ketika Bone diputar, permukaan tubuh karakter ikut bergerak mulus mengikutinya',
      'Rigging otomatis mengubah model 3D menjadi gambar datar 2D',
      'Rigging memutus hubungan antara kepala dan badan agar terpisah',
    ],
    correctIndex: 1,
    explanation:
      'Melalui proses pengikatan (binding/skinning), permukaan Mesh mengikuti pergerakan dan rotasi Bone di dalamnya secara terkoordinasi.',
  },
  {
    id: 'l5_q5',
    levelNumber: 5,
    slideNumber: 5,
    pointIndex: 3,
    prompt: 'Mengapa struktur tulang dalam Armature disusun secara hierarki (tulang induk dan tulang anak)?',
    options: [
      'Supaya gerakan berlangsung berantai alami—misalnya saat tulang bahu diangkat, lengan bawah dan tangan ikut terbawa',
      'Supaya saat kepala diputar, tangan kanan ikut lepas melayang ke atas',
      'Supaya tulang tidak boleh saling terhubung satu sama lain',
      'Supaya karakter hanya bisa berdiri diam dalam satu pose saja',
    ],
    correctIndex: 0,
    explanation:
      'Hierarki induk-anak pada tulang membuat gerak anatomi berantai berjalan wajar layaknya rangka makhluk hidup saat bergerak.',
  },
  {
    id: 'l5_q6',
    levelNumber: 5,
    slideNumber: 5,
    pointIndex: 3,
    prompt: 'Jika lipatan siku karakter terlihat penyok aneh saat tangan ditekuk, langkah perbaikan rigging yang paling tepat adalah...',
    options: [
      'Memeriksa agar letak sendi Bone tepat berada di titik tekukan siku serta memastikan ruas Mesh cukup rapi',
      'Menghapus seluruh tulang lengan dan membiarkan tangan membeku',
      'Mengubah warna kulit lengan menjadi transparan sepenuhnya',
      'Mengganti kamera menjadi menghadap ke lantai studio',
    ],
    correctIndex: 0,
    explanation:
      'Penempatan ujung Bone tepat pada posisi sendi anatomi serta kepadatan ruas Mesh di daerah lipatan mencegah lipatan Mesh tampak patah.',
  },
  {
    id: 'l5_q7',
    levelNumber: 5,
    slideNumber: 5,
    pointIndex: 0,
    prompt: 'Mengapa karakter umumnya diposisikan berdiri netral (T-pose atau A-pose) sebelum proses rigging dimulai?',
    options: [
      'Agar pemasangan tulang Armature di lengan, bahu, kaki, dan badan lebih mudah, simetris, dan bebas tumpang tindih',
      'Karena karakter tidak diperbolehkan menekuk tangan selama video berlangsung',
      'Karena software animasi akan menutup otomatis jika tangan ditekuk',
      'Agar warna baju karakter berubah menjadi putih polos',
    ],
    correctIndex: 0,
    explanation:
      'Posisi netral T-pose atau A-pose memberi ruang jelas di ketiak dan sela kaki sehingga tulang dan ikatan kulit Mesh terpasang rapi simetris.',
  },

  // =========================================================================
  // LEVEL 6 — Slide 6: Teknik Dasar Animasi 3D (7 Soal)
  // =========================================================================
  {
    id: 'l6_q1',
    levelNumber: 6,
    slideNumber: 6,
    pointIndex: 0,
    prompt: 'Bagaimana ilusi gerakan yang halus tercipta di dalam animasi 3D?',
    options: [
      'Dengan memutar rangkaian gambar atau frame berurutan secara cepat (umumnya 24–30 frame per detik)',
      'Dengan mencetak satu gambar diam lalu menempelkannya di dinding kelas',
      'Dengan mematikan layar monitor selama lima menit berturut-turut',
      'Dengan menggambar ulang seluruh latar belakang memakai spidol warna',
    ],
    correctIndex: 0,
    explanation:
      'Pemutaran berurutan sekitar 24 hingga 30 frame per detik (FPS) membuat perubahan pose antarkunci terlihat mengalir mulus oleh mata manusia.',
  },
  {
    id: 'l6_q2',
    levelNumber: 6,
    slideNumber: 6,
    pointIndex: 1,
    prompt: 'Apa peran Timeline dan Keyframe ketika animator menggerakkan karakter 3D?',
    options: [
      'Timeline mencatat daftar tekstur gambar, sedangkan Keyframe memilih warna cat dinding',
      'Timeline mengatur garis waktu nomor frame, sedangkan Keyframe menandai pose atau posisi kunci pada frame tertentu',
      'Timeline berfungsi menyimpan musik audio, sedangkan Keyframe mengatur kekuatan lampu sorot',
      'Timeline menghapus karakter yang salah, sedangkan Keyframe merender hasil akhir .mp4',
    ],
    correctIndex: 1,
    explanation:
      'Timeline merupakan garis waktu urutan frame, dan Keyframe mengunci keadaan objek pada waktu tertentu agar komputer menghitung gerak transisinya.',
  },
  {
    id: 'l6_q3',
    levelNumber: 6,
    slideNumber: 6,
    pointIndex: 1,
    prompt: 'Apa keuntungan utama sistem Keyframe sehingga animator tidak perlu mengatur setiap frame satu per satu secara manual?',
    options: [
      'Komputer melakukan interpolasi otomatis untuk mengisi gerakan halus di antara dua Keyframe yang sudah ditentukan',
      'Komputer menghapus seluruh frame tengah sehingga animasi langsung meloncat patah',
      'Animator tidak perlu memasang tulang atau model objek sama sekali',
      'Timeline otomatis memendek menjadi satu frame saja',
    ],
    correctIndex: 0,
    explanation:
      'Dengan cukup mencatat pose awal dan pose tujuan sebagai Keyframe, komputer mengisi transisi gerakan di antaranya secara otomatis (interpolasi).',
  },
  {
    id: 'l6_q4',
    levelNumber: 6,
    slideNumber: 6,
    pointIndex: 2,
    prompt: 'Tiga jenis perubahan properti objek yang paling dasar direkam menggunakan Keyframe di animasi 3D adalah...',
    options: [
      'Posisi (Location), Rotasi (Rotation), dan Ukuran (Scale)',
      'Judul film, nama pencipta, dan tanggal rilis',
      'Volume speaker, kecerahan layar, dan ukuran font',
      'Jenis kertas, tinta warna, dan ketebalan bingkai',
    ],
    correctIndex: 0,
    explanation:
      'Keyframe dapat merekam perubahan Location (berpindah tempat), Rotation (berputar/menekuk sendi), dan Scale (memipih/meregang) di sepanjang waktu.',
  },
  {
    id: 'l6_q5',
    levelNumber: 6,
    slideNumber: 6,
    pointIndex: 3,
    prompt: 'Urutan Keyframe yang paling logis untuk menganimasikan karakter rubah melompat ke atas lalu mendarat adalah...',
    options: [
      'Frame 0 pose persiapan jongkok -> Frame 15 puncak lompatan di udara -> Frame 30 pose mendarat',
      'Frame 0 pose tidur di lantai -> Frame 15 posisi yang sama persis -> Frame 30 menghapus karakter',
      'Frame 0 berada di udara -> Frame 15 tidak ada keyframe -> Frame 30 hilang dari kamera',
      'Mengubah warna baju tanpa mengubah posisi tubuh sama sekali',
    ],
    correctIndex: 0,
    explanation:
      'Pose awalan menumpu (Frame 0), pose puncak melayang (Frame 15), dan pose mendarat (Frame 30) membentuk lengkung gerakan lompatan yang jelas dan hidup.',
  },
  {
    id: 'l6_q6',
    levelNumber: 6,
    slideNumber: 6,
    pointIndex: 3,
    prompt: 'Untuk menganimasikan karakter berjalan (walk cycle), bagian tubuh apa yang umumnya digerakkan secara berlawanan seimbang?',
    options: [
      'Langkah kaki kanan dan kiri bergantian diikuti ayunan lengan berlawanan arah secara berulang',
      'Kedua kaki terkunci rapat tanpa ditekuk sambil hanya menggerakkan ujung hidung',
      'Kepala diputar 360 derajat ke belakang sementara tubuh diam membeku',
      'Mengubah ukuran seluruh tubuh menjadi sepuluh kali lebih besar di tiap langkah',
    ],
    correctIndex: 0,
    explanation:
      'Gerakan berjalan alami dihasilkan dari rangkaian Keyframe kaki melangkah bergantian yang diimbangi ayunan tangan berlawanan untuk keseimbangan.',
  },
  {
    id: 'l6_q7',
    levelNumber: 6,
    slideNumber: 6,
    pointIndex: 2,
    prompt: 'Bagaimana cara membuat animasi objek atau karakter berputar satu putaran penuh selama 48 frame?',
    options: [
      'Merekam Keyframe Rotation 0° pada Frame 1 dan Keyframe Rotation 360° pada Frame 48',
      'Merekam Keyframe Scale 0 pada Frame 1 dan Scale 0 pada Frame 48',
      'Mematikan Timeline agar nomor frame tidak bisa berjalan',
      'Mengubah warna objek menjadi biru di Frame 1 dan merah di Frame 48',
    ],
    correctIndex: 0,
    explanation:
      'Perubahan nilai sudut Rotation dari 0° ke 360° antara dua Keyframe membuat komputer memutar objek satu lingkaran penuh sepanjang durasi tersebut.',
  },

  // =========================================================================
  // LEVEL 7 — Slide 7: Kamera, Pencahayaan, dan Rendering (7 Soal)
  // =========================================================================
  {
    id: 'l7_q1',
    levelNumber: 7,
    slideNumber: 7,
    pointIndex: 0,
    prompt: 'Apa fungsi utama objek Kamera (Camera) dalam produksi adegan animasi 3D?',
    options: [
      'Menjadi mata penonton untuk menentukan sudut pandang dan bingkai adegan yang masuk ke gambar atau video akhir',
      'Menjadi sumber panas yang membuat kulit karakter berubah warna',
      'Sebagai tempat menempelkan struktur tulang Armature karakter',
      'Sebagai alat pemodelan Vertex dan Edge di mode edit Mesh',
    ],
    correctIndex: 0,
    explanation:
      'Kamera 3D menentukan bagian mana dari adegan virtual yang terekam dan bagaimana sudut pandang penonton melihat aksi karakter.',
  },
  {
    id: 'l7_q2',
    levelNumber: 7,
    slideNumber: 7,
    pointIndex: 0,
    prompt: 'Jika ingin menonjolkan ekspresi wajah karakter yang sedang terkejut atau senang, teknik sudut pandang kamera yang paling sesuai adalah...',
    options: [
      'Close-up (pengambilan gambar jarak dekat ke area wajah karakter)',
      'Extreme wide shot dari luar angkasa sehingga karakter tampak seperti titik kecil',
      'Mengarahkan kamera membelakangi karakter menghadap tembok kosong',
      'Menghapus Kamera dari daftar Outliner sebelum proses render',
    ],
    correctIndex: 0,
    explanation:
      'Shot Close-up mendekatkan bingkai kamera ke wajah karakter agar ekspresi dan emosi tersampaikan kuat kepada penonton.',
  },
  {
    id: 'l7_q3',
    levelNumber: 7,
    slideNumber: 7,
    pointIndex: 1,
    prompt: 'Mengapa pengaturan Pencahayaan (Lighting) sangat penting dalam adegan animasi 3D?',
    options: [
      'Tanpa sumber cahaya adegan akan gelap saat dirender, sementara cahaya membentuk bayangan, volume, serta suasana adegan',
      'Karena lampu virtual membuat komputer dapat mencetak objek plastik di luar layar',
      'Karena pencahayaan menggantikan fungsi Timeline agar tidak perlu Keyframe',
      'Supaya seluruh karakter terlihat datar tanpa bayangan sama sekali',
    ],
    correctIndex: 0,
    explanation:
      'Pencahayaan menerangi model, menonjolkan kedalaman bentuk 3D lewat gradasi terang-gelap dan bayangan, serta membangun nuansa pagi, senja, atau malam.',
  },
  {
    id: 'l7_q4',
    levelNumber: 7,
    slideNumber: 7,
    pointIndex: 1,
    prompt: 'Dalam tata cahaya dasar adegan 3D, lampu utama yang menjadi sumber cahaya terkuat penentu arah bayangan disebut...',
    options: ['Key Light', 'Timeline Track', 'Wireframe Mesh', 'Vertex Snap'],
    correctIndex: 0,
    explanation:
      'Key Light adalah lampu utama dalam tata cahaya adegan, sering didampingi Fill Light untuk melembutkan bayangan dan Back Light untuk memisahkan tepi karakter dari latar.',
  },
  {
    id: 'l7_q5',
    levelNumber: 7,
    slideNumber: 7,
    pointIndex: 2,
    prompt: 'Apa pengertian yang tepat dari proses Rendering dalam animasi 3D?',
    options: [
      'Proses komputer menghitung seluruh data adegan 3D (bentuk, gerakan, material, cahaya, bayangan, kamera) menjadi gambar atau video jadi',
      'Proses menggambar sketsa pensil ide awal karakter di buku gambar',
      'Proses memutar sudut pandang viewport menggunakan mouse secara manual',
      'Proses memasang sendi tulang di dalam tubuh karakter',
    ],
    correctIndex: 0,
    explanation:
      'Rendering adalah tahap komputasi akhir yang mengubah seluruh data adegan 3D virtual menjadi tampilan gambar datar berkualitas tinggi atau rangkaian frame video.',
  },
  {
    id: 'l7_q6',
    levelNumber: 7,
    slideNumber: 7,
    pointIndex: 3,
    prompt: 'Apa perbedaan antara Render Image dan Render Animation saat menghasilkan keluaran visual?',
    options: [
      'Render Image menghasilkan satu gambar tunggal (.png/.jpg), sedangkan Render Animation menghitung rentang frame di Timeline menjadi video utuh (.mp4)',
      'Render Image hanya memproses suara, sedangkan Render Animation menghapus seluruh warna',
      'Render Image digunakan untuk membuat teks, sedangkan Render Animation membuat tulang rigging',
      'Keduanya tidak menghasilkan file apa pun di komputer',
    ],
    correctIndex: 0,
    explanation:
      'Render Image mengekspor satu frame diam yang terpilih, sedangkan Render Animation merender seluruh rentang frame Timeline menjadi klip animasi bergerak.',
  },
  {
    id: 'l7_q7',
    levelNumber: 7,
    slideNumber: 7,
    pointIndex: 3,
    prompt: 'Mengapa sebuah adegan bisa menghasilkan gambar render hitam gelap padahal di layar pratinjau solid terlihat terang?',
    options: [
      'Karena belum ada sumber lampu aktif (Light) atau arah Kamera aktif tidak menghadap ke karakter saat rendering dilakukan',
      'Karena karakter belum diberi nama di Outliner dengan huruf kapital',
      'Karena ukuran layar monitor pengguna terlalu besar',
      'Karena mode solid otomatis menyimpan file dalam bentuk audio saja',
    ],
    correctIndex: 0,
    explanation:
      'Mode solid viewport memakai lampu pratinjau internal, sedangkan hasil render final bergantung sepenuhnya pada sumber Light yang aktif dan arah bidikan Camera.',
  },

  // =========================================================================
  // LEVEL 8 — Slide 8: Proses Pembuatan dan Penerapan Animasi 3D (7 Soal)
  // =========================================================================
  {
    id: 'l8_q1',
    levelNumber: 8,
    slideNumber: 8,
    pointIndex: 0,
    prompt: 'Tahap paling awal sebelum membuka software 3D dalam proses pembuatan animasi adalah...',
    options: [
      'Menentukan ide cerita dan menyusun storyboard untuk merancang alur adegan',
      'Langsung menjalankan Render Animation ke format video .mp4',
      'Mengatur warna mengilap logam sebelum ada model objeknya',
      'Menghapus seluruh file proyek yang tersimpan di komputer',
    ],
    correctIndex: 0,
    explanation:
      'Menyiapkan ide cerita dan storyboard sejak awal membuat proses modeling, animasi, dan pengambilan sudut kamera lebih terarah dan hemat waktu.',
  },
  {
    id: 'l8_q2',
    levelNumber: 8,
    slideNumber: 8,
    pointIndex: 0,
    prompt: 'Urutan lengkap tahapan produksi animasi 3D dari awal hingga menjadi video akhir yang runtut adalah...',
    options: [
      'Ide & Storyboard -> 3D Modeling -> Material & Tekstur -> Rigging -> Animasi Keyframe -> Kamera, Lighting & Rendering',
      'Rendering -> Ide Cerita -> Rigging -> Menghapus Mesh -> Animasi Keyframe -> Sketsa Kertas',
      'Kamera & Lampu -> Sketsa Ide -> Rigging Tanpa Model -> Ekspor Video -> Modeling',
      'Texturing -> Storyboard -> Rendering -> Membuat Bentuk Kubus -> Memberi Tulang',
    ],
    correctIndex: 0,
    explanation:
      'Alur kerja animasi 3D berjalan bertahap: konsep/storyboard, pembentukan model 3D, pewarnaan material & tekstur, rigging, animasi keyframe, lalu penataan kamera/cahaya & rendering.',
  },
  {
    id: 'l8_q3',
    levelNumber: 8,
    slideNumber: 8,
    pointIndex: 1,
    prompt: 'Selain di film layar lebar dan video game, bagaimana animasi 3D diterapkan dalam bidang pendidikan dan periklanan?',
    options: [
      'Untuk simulasi interaktif pelajaran sains/sejarah di kelas serta menampilkan detail produk secara menarik di iklan komersial',
      'Hanya untuk menggantikan papan tulis menjadi papan kayu biasa tanpa gambar',
      'Untuk memblokir siswa agar tidak dapat mengakses materi pembelajaran visual',
      'Untuk mencetak kuitansi belanja di kasir toko kelontong',
    ],
    correctIndex: 0,
    explanation:
      'Di pendidikan animasi 3D membantu simulasi konsep rumit secara visual, sementara di periklanan mampu memamerkan produk 3D dari sudut dinamis.',
  },
  {
    id: 'l8_q4',
    levelNumber: 8,
    slideNumber: 8,
    pointIndex: 2,
    prompt: 'Manakah contoh penerapan animasi dan visualisasi 3D di luar film dan game dalam industri kreatif modern?',
    options: [
      'Visualisasi arsitektur bangunan virtual, simulasi medis/teknik, pameran museum digital, serta avatar virtual (VTuber)',
      'Menulis surat pos menggunakan mesin tik manual dengan pita karbon',
      'Menghitung kembalian uang tunai dengan sempoa kayu tradisional',
      'Menyalin catatan buku menggunakan pensil gambar 2B saja',
    ],
    correctIndex: 0,
    explanation:
      'Industri kreatif modern memakai animasi 3D untuk arsitektur bangunan, simulasi pelatihan medis dan teknik, instalasi seni digital, serta avatar kreator.',
  },
  {
    id: 'l8_q5',
    levelNumber: 8,
    slideNumber: 8,
    pointIndex: 3,
    prompt: 'Peran kreatif apa saja yang dapat ditekuni siswa SMA jika mendalami keahlian animasi 3D sejak dini?',
    options: [
      '3D Modeler, Texture Artist, Rigger karakter, Animator, Lighting Artist, hingga kreator game atau konten edukasi indie',
      'Hanya terbatas menjadi penjaga gerbang parkiran tanpa melibatkan komputer',
      'Hanya membaca buku teks sejarah tanpa pernah berkarya digital',
      'Tidak ada peluang kerja karena animasi 3D sudah berhenti digunakan',
    ],
    correctIndex: 0,
    explanation:
      'Industri animasi, game, dan konten digital membuka peluang karier luas mulai dari pemodel karakter, perancang tekstur, rigger, hingga animator indie.',
  },
  {
    id: 'l8_q6',
    levelNumber: 8,
    slideNumber: 8,
    pointIndex: 0,
    prompt: 'Dalam proyek kelompok film pendek animasi 3D di sekolah, mengapa pembagian peran sesuai alur produksi sangat dianjurkan?',
    options: [
      'Agar pengerjaan storyboard, modeling, rigging, animasi, hingga rendering terkoordinasi rapi dan selesai tepat waktu',
      'Agar setiap anggota mengulang pekerjaan yang sama persis secara terpisah-pisah',
      'Supaya hasil render akhir hanya berupa gambar hitam putih kosong',
      'Supaya tidak ada satu pun siswa yang menyentuh tahap animasi dan kamera',
    ],
    correctIndex: 0,
    explanation:
      'Pembagian tugas sesuai pipeline produksi (konsep, modeling/tekstur, rigging/animasi, lighting/render) menjaga konsistensi kualitas dan efisiensi tim.',
  },
  {
    id: 'l8_q7',
    levelNumber: 8,
    slideNumber: 8,
    pointIndex: 3,
    prompt: 'Faktor apa yang membuat pelajar SMA saat ini lebih mudah memulai belajar animasi 3D secara mandiri?',
    options: [
      'Tersedianya software gratis seperti Blender beserta sumber belajar dan komunitas kreatif digital yang luas',
      'Karena seluruh film animasi 3D dibuat tanpa menggunakan komputer maupun software',
      'Karena animasi 3D hanya boleh dibuat oleh perusahaan yang berusia di atas seratus tahun',
      'Karena setiap proyek 3D wajib dikerjakan di atas kertas lukis cat air',
    ],
    correctIndex: 0,
    explanation:
      'Hadirnya Blender yang gratis dan open-source serta tutorial daring memudahkan pelajar bereksperimen membuat aset dan animasi 3D sendiri.',
  },

  // =========================================================================
  // LEVEL 9 — Sintesis Tahap Aset, Rigging & Gerakan (Slides 1–6) (7 Soal)
  // =========================================================================
  {
    id: 'l9_q1',
    levelNumber: 9,
    slideNumber: 1,
    pointIndex: 2,
    prompt: 'Ketika sebuah film animasi 3D memperlihatkan bayangan pohon jatuh melengkung mengikuti kontur wajah karakter, ciri khas apa yang sedang tampak?',
    options: [
      'Interaksi cahaya dan bayangan pada objek bervolume dalam ruang 3D yang nyata',
      'Animasi 2D datar yang tidak memiliki sumbu kedalaman Z',
      'Efek penghapusan otomatis seluruh tekstur warna',
      'Tampilan Outliner yang sedang disembunyikan oleh pengguna',
    ],
    correctIndex: 0,
    explanation:
      'Salah satu ciri khas animasi 3D adalah interaksi cahaya dengan volume permukaan objek sehingga menghasilkan bayangan dan dimensi yang realistis.',
  },
  {
    id: 'l9_q2',
    levelNumber: 9,
    slideNumber: 2,
    pointIndex: 1,
    prompt: 'Saat melihat model karakter rubah dalam mode wireframe, titik-titik sudut berwarna terang, garis penghubungnya, dan bidang tertutup di antaranya berturut-turut adalah...',
    options: [
      'Vertex, Edge, dan Face',
      'Camera, Light, dan Timeline',
      'Bone, Armature, dan Rig',
      'Render, Keyframe, dan Audio',
    ],
    correctIndex: 0,
    explanation:
      'Struktur wireframe Mesh tersusun dari Vertex (titik sudut), Edge (garis rusuk), dan Face (bidang permukaan tertutup).',
  },
  {
    id: 'l9_q3',
    levelNumber: 9,
    slideNumber: 3,
    pointIndex: 2,
    prompt: 'Siswa menaruh Cube di tengah layar, memutar arah hadapnya 45°, lalu memperkecil lebar sumbu X agar berbentuk tiang pipih. Urutan alat transformasi yang dipakai adalah...',
    options: [
      'Move/letak awal -> Rotate -> Scale',
      'Rendering -> Rigging -> Storyboard',
      'Audio -> Camera -> Timeline',
      'Key Light -> Fill Light -> Render Image',
    ],
    correctIndex: 0,
    explanation:
      'Mengubah lokasi memakai Move, memutar kemiringan sudut memakai Rotate, dan mengubah ukuran panjang/lebar memakai Scale.',
  },
  {
    id: 'l9_q4',
    levelNumber: 9,
    slideNumber: 4,
    pointIndex: 2,
    prompt: 'Dalam sebuah adegan ada meja kayu kasar, cangkir keramik halus, dan piala emas mengkilap. Urutan sifat permukaan material ketiganya adalah...',
    options: [
      'Meja kasar (matte/rough tinggi), cangkir halus, dan piala emas mengkilap (metallic tinggi/roughness rendah)',
      'Ketiganya memiliki nilai metallic 100% agar menyerupai kaca cermin semua',
      'Meja mengilap seperti emas dan piala emas bertekstur tanah liat kusam',
      'Ketiganya tidak boleh diberi material agar tidak terlihat cahaya lampu',
    ],
    correctIndex: 0,
    explanation:
      'Perbedaan tingkat Roughness, Metallic, dan tekstur membedakan benda kasar (kayu), halus (keramik), hingga berkilau tajam (logam emas).',
  },
  {
    id: 'l9_q5',
    levelNumber: 9,
    slideNumber: 5,
    pointIndex: 2,
    prompt: 'Karakter 3D sudah selesai dimodelkan dan diberi tekstur indah, namun lengannya masih kaku saat dicoba untuk pose melambaikan tangan. Tahap apa yang belum dilakukan?',
    options: [
      'Rigging — memasang kerangka Bone (Armature) dan mengikatkannya ke permukaan Mesh',
      'Rendering — mengekspor gambar menjadi format file .jpg',
      'Menghapus seluruh Face di bagian wajah karakter',
      'Membuat dua buah Camera di sisi belakang adegan',
    ],
    correctIndex: 0,
    explanation:
      'Model baru dapat ditekuk dan digerakkan secara terstruktur setelah melewati tahap Rigging dan pengikatan Armature ke Mesh.',
  },
  {
    id: 'l9_q6',
    levelNumber: 9,
    slideNumber: 5,
    pointIndex: 1,
    prompt: 'Jika seorang animator ingin menggerakkan ekor karakter rubah agar melengkung luwes di empat titik sepanjang ekor, apa yang perlu dipasang saat rigging?',
    options: [
      'Rangkaian beberapa segmen Bone berurutan di sepanjang ekor dalam Armature',
      'Hanya satu titik Vertex tanpa tulang sama sekali',
      'Sebuah lampu sorot tambahan di belakang badan rubah',
      'Kotak teks judul pada bagian bawah layar',
    ],
    correctIndex: 0,
    explanation:
      'Memasang beberapa segmen Bone yang saling terhubung di sepanjang ekor memungkinkan ekor melengkung lembut saat dianimasikan.',
  },
  {
    id: 'l9_q7',
    levelNumber: 9,
    slideNumber: 6,
    pointIndex: 3,
    prompt: 'Mengapa gerakan lompatan yang langsung berpindah dari Frame 1 ke Frame 3 tanpa pose awalan jongkok terlihat kaku dan tidak alami?',
    options: [
      'Karena durasi antar Keyframe terlalu sempit (timing terlalu cepat) serta tidak ada pose antisipasi/persiapan melompat',
      'Karena Timeline selalu wajib dimulai dari angka Frame 1000',
      'Karena karakter lompat tidak membutuhkan sumbu tinggi (Z) sama sekali',
      'Karena kamera dilarang merekam gerakan melompat ke atas',
    ],
    correctIndex: 0,
    explanation:
      'Jarak frame pada Timeline dan penyisipan pose persiapan (seperti menekuk lutut sebelum melompat) menentukan keluwesan dan bobot gerakan animasi.',
  },

  // =========================================================================
  // LEVEL 10 — Sintesis Akhir Produksi & Penerapan Animasi 3D (Slides 3–8) (7 Soal)
  // =========================================================================
  {
    id: 'l10_q1',
    levelNumber: 10,
    slideNumber: 3,
    pointIndex: 3,
    prompt: 'Saat mengedit proyek karakter yang memiliki puluhan properti di Blender, panel mana yang paling cepat membantu memilih objek "Camera" atau "Fox_Character" yang tertutup objek lain?',
    options: [
      'Panel Outliner yang menampilkan daftar hierarki seluruh objek di adegan',
      'Kotak warna palet di luar aplikasi Blender',
      'Tombol mute audio pada speaker laptop',
      'Hanya menggeser Zoom berulang kali tanpa batas',
    ],
    correctIndex: 0,
    explanation:
      'Panel Outliner memudahkan kreator memilih, menamai, atau mengatur visibilitas tiap elemen adegan walau posisinya terhalang di 3D Viewport.',
  },
  {
    id: 'l10_q2',
    levelNumber: 10,
    slideNumber: 4,
    pointIndex: 3,
    prompt: 'Sebuah adegan malam hari ingin menampilkan boneka kain hangat sekaligus pedang baja berkilau. Kombinasi material yang paling tepat untuk mendukung visual cerita adalah...',
    options: [
      'Boneka kain diberi tekstur tenun lembut dengan permukaan matte/kasar, sedangkan bilah pedang diberi material metallic halus mengkilap',
      'Keduanya dibuat dari material kaca bening transparan seluruhnya',
      'Boneka kain dibuat mengilap seperti cermin, sedangkan pedang dibuat bertekstur bulu kusam',
      'Menghilangkan semua material agar keduanya berwarna abu-abu default',
    ],
    correctIndex: 0,
    explanation:
      'Pemilihan material sesuai sifat asli bahan membuat penonton langsung mengenali kelembutan kain boneka dan ketajaman kilau logam pedang.',
  },
  {
    id: 'l10_q3',
    levelNumber: 10,
    slideNumber: 5,
    pointIndex: 3,
    prompt: 'Saat menggerakkan tulang bahu ke atas, seluruh lengan bawah, tangan, hingga jari karakter ikut terangkat bersamaan. Prinsip rigging apa yang bekerja?',
    options: [
      'Struktur tulang hierarkis induk-anak (parent-child) di dalam Armature',
      'Penghapusan seluruh Vertex pada bagian bahu dan siku',
      'Pengaturan resolusi video menjadi 4K saat proses render',
      'Pemindahan posisi Kamera menjauhi objek utama',
    ],
    correctIndex: 0,
    explanation:
      'Hubungan induk-anak antar Bone memastikan tulang anak (lengan bawah dan jari) otomatis mengikuti gerakan tulang induk (bahu).',
  },
  {
    id: 'l10_q4',
    levelNumber: 10,
    slideNumber: 6,
    pointIndex: 2,
    prompt: 'Sebuah animasi karakter mendarat ke tanah lalu tubuhnya sedikit memipih sesaat sebelum kembali tegak. Kombinasi Keyframe apa yang direkam animator?',
    options: [
      'Perubahan Posisi (Location) turun ke lantai dan perubahan Ukuran (Scale) sesaat agar pantulan terasa lentur hidup',
      'Hanya mematikan lampu adegan selama setengah detik',
      'Menghapus Armature lalu menggambar ulang sketsa di kertas',
      'Mengubah sudut kamera ke belakang tembok tanpa menyentuh karakter',
    ],
    correctIndex: 0,
    explanation:
      'Memadukan Keyframe Location dan sedikit Scale (efek squash & stretch) memberi kesan elastis dan bobot realistis saat mendarat.',
  },
  {
    id: 'l10_q5',
    levelNumber: 10,
    slideNumber: 7,
    pointIndex: 2,
    prompt: 'Setelah semua gerakan Keyframe karakter selesai diuji, langkah komputasi terakhir untuk menghasilkan file video .mp4 siap tonton dengan cahaya dan bayangan penuh adalah...',
    options: [
      'Rendering (Render Animation) dengan kamera aktif dan pencahayaan yang sudah diatur',
      'Mengubah kembali seluruh model 3D menjadi kotak Cube mentah',
      'Menghapus seluruh Keyframe di Timeline agar video berdurasi nol detik',
      'Mematikan seluruh sumber cahaya agar adegan benar-benar gelap',
    ],
    correctIndex: 0,
    explanation:
      'Rendering (khususnya Render Animation untuk video) menggabungkan seluruh geometri, material, rigging/pose keyframe, pencahayaan, dan tangkapan kamera menjadi file video jadi.',
  },
  {
    id: 'l10_q6',
    levelNumber: 10,
    slideNumber: 8,
    pointIndex: 0,
    prompt: 'Seorang siswa melewatkan tahap Rigging dan langsung mencoba menganimasikan lengan karakter dari puluhan ribu titik Vertex secara manual. Mengapa hal ini kurang tepat dalam alur produksi 3D?',
    options: [
      'Karena tanpa Rigging (Armature dan Bone), menggerakkan bagian tubuh karakter sulit rapi, lambat, dan rentan merusak bentuk Mesh',
      'Karena tahap Rigging hanya boleh dilakukan setelah video selesai dirender ke format .mp4',
      'Karena karakter 3D tidak boleh memiliki Vertex saat digerakkan di Timeline',
      'Karena di Blender hanya kamera yang boleh digerakkan dengan Bone',
    ],
    correctIndex: 0,
    explanation:
      'Alur produksi yang baik menempatkan Rigging setelah modeling/texturing agar karakter mempunyai kerangka kontrol sendi yang mudah dan bersih untuk dianimasikan.',
  },
  {
    id: 'l10_q7',
    levelNumber: 10,
    slideNumber: 8,
    pointIndex: 1,
    prompt: 'Proyek P5 Kurikulum Merdeka membuat animasi 3D edukasi daur ulang sampah untuk siswa sekolah berhasil memadukan storyboard, model Blender, material warna, rig karakter, keyframe, serta rendering. Manfaat nyata karya tersebut adalah...',
    options: [
      'Menghasilkan media pembelajaran visual kreatif yang menarik sekaligus melatih kecakapan teknologi animasi 3D di dunia nyata',
      'Membuktikan bahwa animasi 3D hanya berguna untuk menghafal daftar angka acak',
      'Mengharuskan penonton memakai komputer server mahal hanya untuk memutar file video .mp4',
      'Menghilangkan pentingnya perencanaan ide dan kerja sama dalam berkarya',
    ],
    correctIndex: 0,
    explanation:
      'Menguasai alur lengkap produksi animasi 3D membekali siswa untuk berkarya di bidang edukasi, film pendek, game, periklanan, dan industri kreatif masa depan.',
  },
];

function buildActivityQuestion(spec: SlideLinkedQuestionSpec): ActivityQuestion {
  const slide = CYBER_SECURITY_SLIDES.find((s) => s.slideNumber === spec.slideNumber);
  if (!slide) {
    throw new Error(`Slide ${spec.slideNumber} not found in CYBER_SECURITY_SLIDES`);
  }
  const point = slide.points[spec.pointIndex];
  if (!point) {
    throw new Error(`Point ${spec.pointIndex} not found on Slide ${slide.slideNumber}`);
  }

  const slotIndex = ((Number(spec.id.split('_q')[1]) || 1) - 1) % 7;
  const slotLocation: ActivityQuestion['slotLocation'] =
    slotIndex === 0
      ? 'Quiz Box 1'
      : slotIndex === 1
        ? 'Quiz Box 2'
        : slotIndex === 2
          ? 'Quiz Box 3'
          : slotIndex === 3
            ? 'NPC Penjaga 1'
            : slotIndex === 4
              ? 'NPC Penjaga 2'
              : slotIndex === 5
                ? 'NPC Penjaga 3'
                : 'NPC Penjaga 4';

  return {
    id: spec.id,
    type: 'multiple_choice',
    educationStage: 'SMA',
    subjectGroup: 'Dunia Animasi Tiga Dimensi (3D)',
    subjectName: 'Dunia Animasi 3D',
    materiId: `slide_${slide.slideNumber}`,
    materiTitle: `Slide ${slide.slideNumber}: ${slide.title}`,
    submateri: point.heading,
    learningObjective: slide.learningObjective,
    levelNumber: spec.levelNumber,
    questionNumber: slotIndex + 1,
    slotLocation,
    modeTag: 'Pilihan Ganda',
    instruction: 'Pilih satu jawaban yang paling tepat (A–D).',
    prompt: spec.prompt,
    options: [...spec.options],
    correctIndex: spec.correctIndex,
    explanation: spec.explanation,
    reference: `${slide.topicTag} · ${point.heading}`,
    xpReward: 40 + spec.levelNumber * 5,
    pointsReward: 50 + spec.levelNumber * 6,
  };
}

export const CYBER_SECURITY_LEVEL_QUESTIONS: Record<number, ActivityQuestion[]> = (() => {
  const map: Record<number, ActivityQuestion[]> = {};
  for (let lvl = 1; lvl <= 10; lvl += 1) {
    map[lvl] = SLIDE_LINKED_QUESTION_SPECS.filter((s) => s.levelNumber === lvl).map(
      buildActivityQuestion
    );
  }
  return map;
})();

export function getSlideLinkedLevelQuestions(
  levelNumber: number,
  _grade: GradeLevel = 'UMUM'
): ActivityQuestion[] {
  const safeLevel = Math.min(10, Math.max(1, Math.round(levelNumber)));
  return (CYBER_SECURITY_LEVEL_QUESTIONS[safeLevel] || []).map((q) => ({
    ...q,
    options: q.options ? [...q.options] : undefined,
  }));
}

export const GAME_LEVEL_QUESTIONS_BY_GRADE: Record<GradeLevel, Record<number, ActivityQuestion[]>> = {
  X: CYBER_SECURITY_LEVEL_QUESTIONS,
  XI: CYBER_SECURITY_LEVEL_QUESTIONS,
  XII: CYBER_SECURITY_LEVEL_QUESTIONS,
  UMUM: CYBER_SECURITY_LEVEL_QUESTIONS,
};

export function validateSlideQuestionAlignment(): {
  isValid: boolean;
  totalQuestions: number;
  errors: string[];
} {
  const errors: string[] = [];
  const seenIds = new Set<string>();
  const seenPrompts = new Set<string>();
  let totalQuestions = 0;

  for (let lvl = 1; lvl <= 10; lvl += 1) {
    const list = CYBER_SECURITY_LEVEL_QUESTIONS[lvl] || [];
    if (list.length !== 7) {
      errors.push(`Level ${lvl}: expected 7 questions, got ${list.length}`);
    }
    for (const q of list) {
      totalQuestions += 1;
      if (seenIds.has(q.id)) errors.push(`Duplicate question id: ${q.id}`);
      seenIds.add(q.id);

      const normPrompt = q.prompt.trim().toLowerCase();
      if (seenPrompts.has(normPrompt)) errors.push(`Duplicate question prompt: ${q.id}`);
      seenPrompts.add(normPrompt);

      if (q.type !== 'multiple_choice' || !q.options || q.options.length !== 4) {
        errors.push(`${q.id}: must be multiple_choice with 4 options`);
      } else if (new Set(q.options.map((o) => o.trim().toLowerCase())).size !== 4) {
        errors.push(`${q.id}: options must be 4 distinct strings`);
      }

      if (typeof q.correctIndex !== 'number' || q.correctIndex < 0 || q.correctIndex > 3) {
        errors.push(`${q.id}: invalid correctIndex`);
      }

      if (!q.explanation?.trim()) errors.push(`${q.id}: missing explanation`);
      if (!q.reference?.trim()) errors.push(`${q.id}: missing reference`);

      const slideMatch = /^slide_([1-8])$/.exec(q.materiId || '');
      if (!slideMatch) {
        errors.push(`${q.id}: invalid slide materiId '${q.materiId}'`);
      } else {
        const slideNum = Number(slideMatch[1]);
        const slide = CYBER_SECURITY_SLIDES.find((s) => s.slideNumber === slideNum);
        if (!slide) {
          errors.push(`${q.id}: missing Slide ${slideNum} in CYBER_SECURITY_SLIDES`);
        } else {
          const expectedTitle = `Slide ${slide.slideNumber}: ${slide.title}`;
          if (q.materiTitle !== expectedTitle) {
            errors.push(`${q.id}: materiTitle mismatch with Slide ${slideNum}`);
          }
          if (!slide.points.some((p) => p.heading === q.submateri)) {
            errors.push(`${q.id}: submateri '${q.submateri}' not found in Slide ${slideNum}`);
          }
        }
      }
    }
  }

  return {
    isValid: errors.length === 0,
    totalQuestions,
    errors,
  };
}
