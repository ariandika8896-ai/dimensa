import type { CyberDiagramKey } from '../types/game.ts';

export interface MaterialKeyPoint {
  heading: string;
  detail: string;
}

export interface MaterialCreationStep {
  title: string;
  detail: string;
}

export interface MaterialCaseExample {
  label: string;
  title: string;
  scenario: string;
  lesson: string;
}

export interface CyberMaterialSlide {
  slideNumber: number;
  title: string;
  subtitle: string;
  topicTag: string;
  learningObjective: string;
  diagramKey: CyberDiagramKey;
  diagramCaption: string;
  overview: string;
  processTitle: string;
  processIntro: string;
  processSteps: MaterialCreationStep[];
  points: MaterialKeyPoint[];
  dailyExamples: string[];
  caseExample: MaterialCaseExample;
  takeaway: string;
}

export const CYBER_SECURITY_DECK_TITLE = 'Mengenal Dunia Animasi Tiga Dimensi (3D)';

export const CYBER_SECURITY_SLIDES: CyberMaterialSlide[] = [
  {
    slideNumber: 1,
    title: 'Mengenal Dunia Animasi 3D',
    subtitle:
      'Memahami pengertian animasi tiga dimensi, objek 3D, perbedaan animasi 2D dan 3D, ciri khas animasi 3D, serta contohnya dalam kehidupan sehari-hari.',
    topicTag: 'Slide 1 · Pengenalan Animasi 3D',
    learningObjective:
      'Peserta didik mampu menjelaskan pengertian animasi 3D dan objek 3D, membedakan animasi 2D dan 3D, mengenali ciri khasnya, serta menyebutkan contoh animasi 3D di sekitar kita.',
    diagramKey: 'animasi_2d_3d',
    diagramCaption:
      'Perbandingan karakter animasi 2D yang datar (sumbu X dan Y) dengan karakter animasi 3D bervolume (sumbu X, Y, dan Z).',
    overview:
      'Animasi tiga dimensi (3D) adalah seni dan teknik menggerakkan objek atau karakter digital yang memiliki panjang, lebar, serta tinggi di dalam ruang virtual tiga dimensi. Berbeda dari gambar kartun datar di atas kertas atau kanvas (2D), animasi 3D menghadirkan volume padat, bayangan alami dari lampu studio, dan sudut pandang kamera yang bebas diputar dari depan, samping, maupun belakang.',
    processTitle: 'Proses Pembuatan Adegan Dasar Ruang 3D',
    processIntro:
      'Untuk menghasilkan tampilan objek bervolume seperti pada gambar perbandingan 3D di atas, kreator melewati langkah berikut:',
    processSteps: [
      {
        title: 'Menyiapkan ruang koordinat tiga sumbu (X, Y, Z)',
        detail:
          'Membuka ruang kerja virtual berdimensi tiga di atas lantai grid sehingga objek tidak lagi berada di bidang datar dua arah.',
      },
      {
        title: 'Menempatkan objek bervolume ke dalam adegan',
        detail:
          'Memasukkan model karakter atau benda yang memiliki sisi depan, samping, atas, dan belakang utuh di atas titik koordinat.',
      },
      {
        title: 'Menambahkan cahaya untuk memunculkan kedalaman',
        detail:
          'Menyalakan sumber cahaya agar muncul gradasi terang serta bayangan lembut yang menegaskan bentuk volume karakter.',
      },
      {
        title: 'Menguji sudut pandang kamera di sekeliling objek',
        detail:
          'Memutar kamera mengelilingi karakter untuk memastikan bentuk 3D terlihat utuh dari berbagai sisi sebelum dianimasikan.',
      },
    ],
    points: [
      {
        heading: 'Pengertian Objek 3D dan Animasi Tiga Dimensi (3D)',
        detail:
          'Objek 3D adalah bentuk digital yang tersusun dari tiga dimensi utama—panjang (X), lebar atau kedalaman (Y), dan tinggi (Z)—sehingga memiliki volume nyata dan dapat diputar dilihat dari depan, samping, maupun belakang. Animasi 3D adalah proses memberi gerakan, ekspresi, serta kehidupan pada objek atau karakter 3D tersebut dari waktu ke waktu secara berurutan.',
      },
      {
        heading: 'Perbedaan Animasi 2D dan Animasi 3D',
        detail:
          'Animasi 2D dibuat pada bidang datar (dua sumbu: X dan Y) seperti lukisan kartun datar di kertas/kanvas yang digambar per lembar. Sebaliknya, animasi 3D dibangun di ruang virtual bervolume (tiga sumbu: X, Y, Z) seperti karakter game atau film berbayang nyata sehingga dapat diputar 360 derajat dan disorot dari sudut kamera mana pun tanpa menggambar ulang seluruh tubuh.',
      },
      {
        heading: 'Ciri Khas Animasi Tiga Dimensi',
        detail:
          'Ciri utama animasi 3D terletak pada kesan volume padat dan kedalaman ruang, interaksi cahaya serta bayangan alami di permukaan karakter, perspektif kamera yang dinamis layaknya rekaman kamera nyata, serta kemampuan mendaur ulang satu model karakter untuk beragam adegan.',
      },
      {
        heading: 'Contoh Animasi 3D dalam Kehidupan Sehari-hari',
        detail:
          'Kita sangat sering menjumpai animasi 3D dalam film animasi layar lebar, karakter dan dunia video game petualangan, iklan produk minuman atau perangkat 3D di televisi maupun media sosial, visualisasi edukasi sains (seperti simulasi tata surya atau anatomi organ jantung), hingga presentasi arsitektur bangunan.',
      },
    ],
    dailyExamples: [
      'Menonton film animasi 3D di bioskop di mana karakter tampak bervolume, berbayang lembut, dan bergerak luwes di berbagai sudut kamera.',
      'Memainkan video game petualangan 3D yang memungkinkan kamera berputar mengelilingi tokoh utama.',
      'Melihat animasi 3D penjelasan cara kerja organ jantung atau peredaran planet pada video pembelajaran IPA.',
    ],
    caseExample: {
      label: 'Studi Kasus',
      title: 'Mengapa Studio Modern Memilih Animasi 3D untuk Adegan Kamera Memutar',
      scenario:
        'Sebuah tim ekstrakurikuler multimedia SMA ingin membuat video pendek dengan adegan kamera berputar 360 derajat mengelilingi maskot sekolah. Jika memakai animasi 2D, mereka harus menggambar ulang setiap sudut wajah dari awal hingga akhir frame. Dengan animasi 3D, cukup membuat satu model karakter 3D lalu menggerakkan kameranya mengelilingi karakter tersebut.',
      lesson:
        'Keunggulan ruang bervolume (X, Y, Z) membuat animasi 3D efisien untuk sudut kamera dinamis dan visual yang terasa nyata.',
    },
    takeaway:
      'Animasi 3D menggerakkan objek bervolume (panjang, lebar, tinggi) dengan pencahayaan, bayangan, serta perspektif ruang nyata yang banyak hadir di film, game, iklan, dan media belajar.',
  },
  {
    slideNumber: 2,
    title: 'Mengenal Objek dan Karakter 3D',
    subtitle:
      'Memahami pengertian objek 3D, bentuk dasar (primitive), pengenalan karakter 3D, unsur vertex, edge, dan face, serta pengembangan menjadi karakter animasi.',
    topicTag: 'Slide 2 · Objek, Karakter & Struktur Wireframe',
    learningObjective:
      'Peserta didik mampu menjelaskan unsur pembentuk objek 3D (vertex, edge, face), mengenali bentuk dasar 3D, serta memahami bagaimana bentuk sederhana dikembangkan menjadi karakter 3D.',
    diagramKey: 'karakter_wireframe',
    diagramCaption:
      'Ilustrasi karakter 3D beserta struktur wireframe yang memperlihatkan titik bercahaya Vertex, garis cyan Edge, bidang permukaan Face, empat bentuk dasar, dan gizmo transformasi XYZ.',
    overview:
      'Setiap objek dan karakter yang kita lihat dalam animasi 3D tersusun dari kerangka jaring digital yang disebut Mesh atau wireframe. Meski tampak rumit, hampir semua karakter animasi berawal dari penggabungan bentuk geometris sederhana—seperti Cube, Sphere, Cylinder, dan Cone—yang kemudian dibentuk detail menggunakan gizmo sumbu X, Y, dan Z.',
    processTitle: 'Proses Pembuatan Struktur Objek dan Karakter 3D',
    processIntro:
      'Tahapan menyusun komponen jaring wireframe dari bentuk geometris sederhana menjadi siluet karakter utuh adalah sebagai berikut:',
    processSteps: [
      {
        title: 'Memilih bentuk dasar (primitive) sebagai fondasi',
        detail:
          'Menempatkan objek dasar seperti Sphere untuk kepala, Cube untuk badan, serta Cylinder atau Cone untuk lengan, kaki, dan telinga.',
      },
      {
        title: 'Mengatur posisi dan ukuran dengan gizmo XYZ',
        detail:
          'Menggeser, memutar, dan menyesuaikan ukuran tiap blok dasar hingga tersusun siluet tubuh yang seimbang.',
      },
      {
        title: 'Menggeser titik Vertex dan garis Edge',
        detail:
          'Menarik beberapa titik sudut (Vertex) dan garis penghubungnya (Edge) di bagian wajah, tubuh, atau tangan agar bentuknya mengikuti lekuk karakter.',
      },
      {
        title: 'Merapikan bidang permukaan (Face) karakter',
        detail:
          'Memastikan seluruh permukaan tertutup (Face) tersusun rapi tanpa celah atau lipatan kasar di sisi kiri maupun kanan.',
      },
    ],
    points: [
      {
        heading: 'Pengertian Objek 3D dan Bentuk Dasar (Primitive)',
        detail:
          'Objek 3D digital tersusun dari bentuk geometris dasar siap pakai (primitive shapes) sebagai bahan fondasi sebelum dibentuk lebih detail. Empat bentuk dasar yang paling sering digunakan ialah Cube (kubus/kotak untuk badan), Sphere (bola untuk kepala), Cylinder (tabung untuk kaki atau batang), dan Cone (kerucut untuk telinga runcing).',
      },
      {
        heading: 'Unsur Pembentuk Mesh: Vertex, Edge, dan Face',
        detail:
          'Struktur rangka permukaan objek 3D (wireframe) tersusun dari tiga unsur utama: Vertex berupa titik sudut koordinat bercahaya di ruang 3D (seperti pada wajah dan jari tangan), Edge berupa garis lurus berwarna cyan yang menghubungkan dua vertex, dan Face berupa bidang permukaan tertutup yang dibentuk oleh minimal tiga edge.',
      },
      {
        heading: 'Pengenalan Karakter 3D',
        detail:
          'Karakter 3D adalah objek 3D bervolume khusus yang dirancang menjadi tokoh cerita atau maskot—bisa berbentuk manusia, hewan, monster lucu, maupun robot—dengan proporsi kepala, badan, telinga, tangan, kaki, serta ekspresi wajah seimbang agar penonton mudah merasa terhubung.',
      },
      {
        heading: 'Mengembangkan Objek Sederhana Menjadi Karakter Animasi',
        detail:
          'Pembuatan karakter dimulai dari penggabungan bentuk dasar (blocking): menyusun blok kotak, bola, dan tabung, lalu mengatur posisi Vertex, Edge, dan Face menggunakan gizmo transformasi sumbu X, Y, Z hingga terbentuk siluet karakter utuh yang siap dianimasikan.',
      },
    ],
    dailyExamples: [
      'Menyusun objek Cube untuk badan karakter dan Sphere untuk kepalanya sebagai tahap awal desain.',
      'Mengamati jaring wireframe (titik Vertex dan garis Edge cyan) di mode pratinjau untuk memastikan lekukan wajah dan tangan karakter rapi.',
      'Menarik beberapa Vertex di bagian atas kubus agar sisi atasnya mengecil membentuk atap atau moncong karakter hewan.',
    ],
    caseExample: {
      label: 'Studi Kasus',
      title: 'Membangun Karakter dari Blok Bentuk Dasar',
      scenario:
        'Seorang siswa kelas XI ingin memodelkan karakter tokoh cerita rakyat dalam bentuk 3D. Alih-alih bingung membentuk tubuh sekaligus, ia memulai dengan satu Cube untuk badan, empat Cylinder kecil untuk lengan serta kaki, satu Sphere untuk kepala, lalu merapikan susunan Vertex, Edge, dan Face hingga terbentuk karakter lengkap.',
      lesson:
        'Memahami Vertex, Edge, Face, dan bentuk primitive membantu siapa saja menyusun karakter 3D bertahap dengan proporsi tepat.',
    },
    takeaway:
      'Karakter 3D dibangun dari jaring Mesh (Vertex, Edge, Face) yang umumnya diawali dengan menyusun bentuk dasar Cube, Sphere, Cylinder, dan Cone.',
  },
  {
    slideNumber: 3,
    title: 'Dasar Pemodelan 3D (3D Modeling)',
    subtitle:
      'Memahami pengertian 3D modeling, proses membentuk objek dan karakter, teknik dasar pemodelan, transformasi posisi/ukuran/rotasi, serta pengenalan software Blender.',
    topicTag: 'Slide 3 · 3D Modeling & Software Blender',
    learningObjective:
      'Peserta didik mampu menjelaskan proses 3D modeling, menerapkan transformasi Move, Rotate, dan Scale, serta mengenal antarmuka dasar software Blender.',
    diagramKey: 'modeling_blender',
    diagramCaption:
      'Proses pembuatan karakter 3D di ruang kerja Blender menggunakan Viewport 3D, Toolbar transformasi (Move, Rotate, Scale), dan daftar objek pada panel Outliner.',
    overview:
      'Pemodelan 3D (3D modeling) adalah tahap membentuk objek dan karakter tiga dimensi di komputer menggunakan perangkat lunak gratis dan open-source seperti Blender. Melalui 3D Viewport di bagian tengah, Toolbar alat di kiri, daftar objek Outliner di kanan atas, serta alat transformasi, bentuk mentah dapat dibentuk menjadi karakter animasi yang simetris dan rapi.',
    processTitle: 'Proses Pembuatan Model Karakter di Blender',
    processIntro:
      'Langkah praktik membentuk karakter dan perlengkapannya di ruang kerja Blender dilakukan secara berurutan:',
    processSteps: [
      {
        title: 'Menyiapkan ruang kerja Viewport dan Outliner',
        detail:
          'Membuka Blender, memilih objek di panel Outliner (seperti karakter atau Camera), lalu mengaktifkan fitur Mirror agar sisi kiri dan kanan otomatis seimbang.',
      },
      {
        title: 'Menarik bidang baru dengan teknik Extrude',
        detail:
          'Memilih bidang Face pada badan dasar dan menariknya keluar bertahap untuk membentuk lengan, kaki, kerah pakaian, maupun aksesori.',
      },
      {
        title: 'Menambah garis lipatan dengan Loop Cut',
        detail:
          'Menambahkan ruas garis melingkar pada leher, bahu, siku, dan lutut supaya lekukan tubuh karakter terbentuk halus.',
      },
      {
        title: 'Mengatur letak, putaran, dan skala objek',
        detail:
          'Menggunakan alat Move untuk memindahkan bagian tubuh, Rotate untuk mengarahkan kemiringan, dan Scale untuk memperbesar atau mengecilkan ukuran detail.',
      },
    ],
    points: [
      {
        heading: 'Pengertian dan Proses 3D Modeling',
        detail:
          '3D modeling adalah proses merancang, menyusun, dan memahat bentuk digital tiga dimensi di dalam ruang virtual. Prosesnya dimulai dari menyiapkan bentuk dasar (blocking), menyempurnakan kontur tubuh, tangan, kaki, atau benda (detailing), hingga memastikan permukaan Mesh rapi saat digerakkan nanti.',
      },
      {
        heading: 'Teknik Dasar Membentuk Objek 3D',
        detail:
          'Selain menggabungkan bentuk dasar, pemodel menggunakan teknik dasar seperti Extrude (menarik atau memanjangkan bidang Face untuk membentuk lengan, kaki, atau ekor), Loop Cut (menambah ruas garis agar lekukan lebih halus), dan Mirror (mencerminkan sisi kiri dan kanan secara otomatis agar karakter simetris).',
      },
      {
        heading: 'Transformasi Objek: Posisi (Move), Rotasi (Rotate), dan Ukuran (Scale)',
        detail:
          'Mengolah objek di ruang 3D bertumpu pada tiga kendali transformasi utama pada sumbu X, Y, dan Z: Move untuk menggeser lokasi objek (seperti menempatkan telinga di kepala), Rotate untuk memutar kemiringan atau arah hadap, dan Scale untuk memperbesar, memperkecil, atau memipihkan ukuran objek.',
      },
      {
        heading: 'Pengenalan Software Pemodelan 3D (Blender)',
        detail:
          'Blender adalah software animasi 3D gratis dan open-source yang populer di sekolah maupun studio profesional. Area pentingnya meliputi 3D Viewport (layar kerja tengah untuk melihat dan mengedit objek), Toolbar (panel alat Move, Rotate, Scale di kiri), dan Outliner (daftar seluruh objek adegan seperti karakter, properti, atau Camera di kanan atas).',
      },
    ],
    dailyExamples: [
      'Mengaktifkan fitur Mirror di Blender saat membuat telinga dan lengan karakter agar kiri-kanan sama persis.',
      'Memilih objek karakter atau Camera dengan cepat melalui daftar di panel Outliner tanpa terhalang objek lain.',
      'Menggunakan navigasi Orbit (putar pandangan), Pan (geser layar), dan Zoom untuk mengecek sudut belakang model di 3D Viewport.',
    ],
    caseExample: {
      label: 'Studi Kasus',
      title: 'Mengapa Tangan Kiri dan Kanan Karakter Menjadi Tidak Seimbang',
      scenario:
        'Saat membentuk karakter pahlawan super di Blender, seorang siswa membuat lengan kanan dan kiri secara terpisah tanpa menyalin atau memakai Mirror, sehingga panjangnya berbeda. Setelah ia memodelkan satu sisi lalu menerapkan cermin simetri dan merapikan posisi dengan Move serta Scale, proporsi karakter menjadi seimbang.',
      lesson:
        'Teknik Mirror, Extrude, serta penguasaan Move, Rotate, dan Scale di Blender membuat pemodelan karakter jauh lebih cepat dan presisi.',
    },
    takeaway:
      '3D modeling di Blender membentuk karakter melalui teknik seperti Extrude dan Mirror serta pengaturan posisi (Move), rotasi (Rotate), dan ukuran (Scale).',
  },
  {
    slideNumber: 4,
    title: 'Material, Tekstur, dan Pewarnaan Karakter 3D',
    subtitle:
      'Memahami pengertian material, fungsi tekstur, pemberian warna karakter, variasi permukaan kasar/halus/mengkilap, dan pengaruhnya terhadap visual animasi.',
    topicTag: 'Slide 4 · Material, Tekstur & Shading 3D',
    learningObjective:
      'Peserta didik mampu membedakan material, tekstur, dan warna pada karakter 3D serta menjelaskan pengaruh sifat permukaan terhadap hasil visual animasi.',
    diagramKey: 'material_tekstur',
    diagramCaption:
      'Variasi karakter 3D yang sama dengan tampilan material berbeda: kasar matte (kayu), halus matte (cat warna), logam mengilap, dan kaca bening transparan.',
    overview:
      'Setelah bentuk 3D selesai dibuat, tampilannya masih berupa model abu-abu polos tanpa warna. Tahap pemberian material, tekstur, dan pewarnaan (texturing & shading) menentukan palet warna utama serta bagaimana kulit, kain baju, kayu, logam zirah, atau kaca bereaksi terhadap sorotan cahaya.',
    processTitle: 'Proses Pembuatan Material dan Tekstur Karakter 3D',
    processIntro:
      'Agar permukaan model polos berubah menjadi material kayu, cat halus, logam, atau kaca seperti pada tampilan di atas, langkahnya adalah:',
    processSteps: [
      {
        title: 'Membuat dan membagi slot material bagian tubuh',
        detail:
          'Memilih bagian model tertentu—seperti kulit, baju, ikat kepala, atau pelindung zirah—lalu menetapkan material terpisah sesuai jenis bahannya.',
      },
      {
        title: 'Menentukan warna dasar (Base Color)',
        detail:
          'Memilih kombinasi palet warna utama yang cerah dan kontras agar identitas karakter langsung terlihat jelas.',
      },
      {
        title: 'Menambahkan tekstur corak permukaan',
        detail:
          'Menempelkan pola gambar seperti serat kayu, rajutan kain, atau motif kulit pada material sehingga detail tampak nyata.',
      },
      {
        title: 'Mengatur tingkat Roughness dan Metallic',
        detail:
          'Menyetel kekasaran permukaan menjadi doff untuk kayu/kain, halus untuk cat, atau menaikkan sifat Metallic agar pelindung zirah berkilau seperti logam.',
      },
    ],
    points: [
      {
        heading: 'Pengertian Material dan Pemberian Warna Karakter 3D',
        detail:
          'Material adalah aturan sifat fisik permukaan suatu objek 3D—bagaimana benda tersebut menyerap atau memantulkan cahaya. Melalui pengaturan warna dasar (Base Color) yang selaras dan kontras, karakter memperoleh identitas visual yang mencolok serta menarik perhatian penonton.',
      },
      {
        heading: 'Fungsi Tekstur pada Objek dan Karakter',
        detail:
          'Tekstur adalah pola gambar atau corak detail yang ditempelkan di atas permukaan model 3D, seperti serat kayu nyata pada model pertama, bulu halus, pola sisik, rajutan kain baju, atau bintik kulit. Tekstur membuat karakter tampak kaya detail tanpa harus menambah terlalu banyak Vertex berat.',
      },
      {
        heading: 'Perbedaan Permukaan: Kasar, Halus, dan Mengkilap',
        detail:
          'Tingkat kekasaran (Roughness) dan sifat logam (Metallic) membedakan karakter bahan: permukaan kasar (matte/rough) menyebarkan cahaya sehingga tampak doff seperti kain, tanah liat, atau kayu; permukaan halus matte tampak merata seperti plastik cat; sedangkan permukaan mengkilap (glossy/metallic) memantulkan kilau tajam seperti emas, krom, atau kaca.',
      },
      {
        heading: 'Pengaruh Material terhadap Tampilan Visual Animasi',
        detail:
          'Pemilihan material dan warna yang tepat langsung membangun suasana cerita dan membedakan benda nyata. Baju zirah ksatria terasa kokoh jika memakai material logam mengilap, sedangkan boneka atau pakaian kain terasa hangat jika diberi tekstur lembut dan permukaan tidak mengilap.',
      },
    ],
    dailyExamples: [
      'Membedakan kilau helm dan baju besi mengilap dengan tekstur sweter rajut yang lembut dan redup pada satu karakter game.',
      'Menambahkan tekstur pola serat kayu pada properti tongkat dan batu kasar pada lantai hutan.',
      'Mengatur warna utama pakaian agar tetap kontras terhadap latar belakang adegan.',
    ],
    caseExample: {
      label: 'Studi Kasus',
      title: 'Karakter Terlihat Seperti Plastik Meski Memakai Kostum Baju Zirah',
      scenario:
        'Sebuah tim animasi siswa sudah mewarnai pelindung dada karakter dengan warna abu-abu keperakan, namun saat diuji hasilnya tampak seperti plastik mainan kusam. Setelah nilai Metallic dinaikkan dan Roughness diturunkan, pelindung dada tersebut memantulkan cahaya layaknya logam baja sungguhan.',
      lesson:
        'Warna saja tidak cukup—kombinasi tekstur dan sifat material (kasar, halus, mengilap, metalik) sangat menentukan keaslian tampilan karakter 3D.',
    },
    takeaway:
      'Material mengatur sifat pantulan cahaya (kasar, halus, mengilap), sedangkan tekstur dan warna memberi corak detail serta karakter visual pada model 3D.',
  },
  {
    slideNumber: 5,
    title: 'Rigging: Membuat Karakter Siap Bergerak',
    subtitle:
      'Memahami pengertian rigging, fungsi tulang (bone) pada karakter 3D, pengenalan armature, hubungan rigging dengan gerakan, dan cara kerja struktur tulang.',
    topicTag: 'Slide 5 · Rigging & Armature Karakter',
    learningObjective:
      'Peserta didik mampu menjelaskan pengertian rigging dan armature, fungsi bone serta sendi pada karakter 3D, dan hubungan rigging dengan keluwesan gerakan.',
    diagramKey: 'rigging_armature',
    diagramCaption:
      'Tampilan X-ray semi-transparan kerangka tulang anatomi 3D berwarna putih kebiruan (Armature & Bone) lengkap dari tengkorak hingga jari kaki beserta cincin kontrol sendi di bahu, siku, pergelangan tangan, pinggul, lutut, dan pergelangan kaki.',
    overview:
      'Model karakter 3D yang sudah berbentuk rapi dan berwarna indah tetap masih kaku bagaikan patung sebelum diberi kerangka gerak. Di sinilah tahap Rigging berperan memasang "tulang dan sendi digital" di dalam tubuh karakter agar karakter bisa menekuk siku, menoleh, berlari, atau melambaikan tangan secara alami.',
    processTitle: 'Proses Pembuatan Kerangka Gerak (Rigging) Karakter 3D',
    processIntro:
      'Tahapan menyiapkan sistem tulang di dalam tubuh model 3D hingga siap diposekan terdiri atas langkah berikut:',
    processSteps: [
      {
        title: 'Menyiapkan posisi berdiri netral karakter',
        detail:
          'Memastikan model karakter berada dalam pose simetris (T-pose atau A-pose) agar ruang di sekitar bahu, lengan, dan kaki terbuka rapi.',
      },
      {
        title: 'Menyusun rangkaian tulang (Armature dan Bone)',
        detail:
          'Menempatkan tulang dari pinggul ke tulang belakang, leher, dan kepala, lalu menyambungkan tulang lengan serta kaki tepat di setiap titik sendi.',
      },
      {
        title: 'Mengikatkan tulang ke permukaan Mesh (skinning)',
        detail:
          'Menghubungkan sistem Armature dengan kulit dan pakaian model supaya permukaan tubuh ikut bergerak saat tulang diputar.',
      },
      {
        title: 'Menguji kelenturan gerak melalui kontrol sendi',
        detail:
          'Memutar cincin kontrol pada bahu, siku, pinggul, dan lutut untuk memastikan tubuh karakter menekuk alami tanpa lipatan yang penyok.',
      },
    ],
    points: [
      {
        heading: 'Pengertian Rigging pada Karakter 3D',
        detail:
          'Rigging adalah proses membuat serta memasang sistem rangka kendali gerak di dalam karakter 3D sebelum tahap penganimasian dimulai. Ibarat boneka wayang atau marionette, rigging menyediakan tuas dan sendi supaya animator mudah mengarahkan pose karakter.',
      },
      {
        heading: 'Pengenalan Armature dan Fungsi Tulang (Bone)',
        detail:
          'Di software seperti Blender, rangkaian tulang digital secara keseluruhan disebut Armature, sedangkan setiap ruas penyusunnya disebut Bone. Setiap Bone mewakili bagian tubuh tertentu—seperti tulang belakang, leher, kepala, lengan atas, lengan bawah, paha, betis, dan jari—yang saling terhubung berurutan.',
      },
      {
        heading: 'Hubungan Rigging dengan Pergerakan Karakter',
        detail:
          'Setelah Armature disusun sesuai anatomi tubuh, kerangka tulang diikatkan ke permukaan Mesh karakter (proses binding/skinning). Ketika lingkaran kontrol sendi bahu diputar, seluruh permukaan kulit dan baju lengan ikut terangkat mulus mengikuti rotasi tulang tersebut tanpa terlepas.',
      },
      {
        heading: 'Bagaimana Struktur Tulang Membantu Gerakan Alami',
        detail:
          'Susunan tulang hierarkis (tulang induk dan tulang anak) memudahkan gerak berantai: ketika pinggul atau dada bergerak dan bahu diangkat, seluruh lengan hingga jari otomatis ikut terbawa. Animator cukup memutar kontrol sendi (rig control) untuk membuat karakter melompat, membungkuk, atau berjalan secara luwes.',
      },
    ],
    dailyExamples: [
      'Membandingkan cara kerja Bone di karakter 3D dengan rangka manusia sungguhan yang memiliki sendi lutut dan siku untuk menekuk.',
      'Memutar kontrol lingkaran sendi di bahu atau pergelangan agar karakter melambaikan tangan dengan mulus.',
      'Menempatkan karakter pada posisi berdiri netral (T-pose atau A-pose) sebelum memasang tulang agar sendi bahu dan pinggul simetris.',
    ],
    caseExample: {
      label: 'Studi Kasus',
      title: 'Lengan Karakter Penyok Saat Ditekuk di Bagian Siku',
      scenario:
        'Saat menguji pose melambaikan tangan, seorang pelajar mendapati bagian lengan karakter 3D terlipat patah karena letak ujung Bone siku tidak sejajar dengan lekukan model dan belum punya pembagian ruas Mesh yang cukup. Setelah ujung Bone ditempatkan tepat di titik sendi siku, lipatan tangan langsung terlihat alami.',
      lesson:
        'Posisi Bone dalam Armature harus mengikuti anatomi sendi karakter agar permukaan Mesh bergerak lentur tanpa cacat.',
    },
    takeaway:
      'Rigging memasang kerangka tulang (Bone) di dalam sistem Armature sehingga kulit Mesh karakter 3D dapat ditekuk dan digerakkan secara teratur.',
  },
  {
    slideNumber: 6,
    title: 'Teknik Dasar Animasi 3D',
    subtitle:
      'Memahami pengertian gerakan dalam animasi 3D, peran keyframe dan timeline, perubahan posisi/rotasi/ukuran, serta contoh pose berjalan, melompat, dan berputar.',
    topicTag: 'Slide 6 · Keyframe, Timeline & Teknik Gerak',
    learningObjective:
      'Peserta didik mampu menjelaskan fungsi Timeline dan Keyframe, menerapkan perubahan posisi, rotasi, dan ukuran, serta merangkai pose gerakan dasar karakter.',
    diagramKey: 'teknik_animasi_keyframe',
    diagramCaption:
      'Karakter 3D dalam tiga pose berurutan—persiapan jongkok (Frame 0), puncak lompatan (Frame 15), dan mendarat (Frame 30)—yang direkam sebagai penanda Keyframe wajik pada Timeline.',
    overview:
      'Setelah karakter memiliki rig tulang yang siap, tahap berikutnya adalah menganimasikannya. Animasi 3D tidak dikerjakan dengan menggambar ulang tiap detik video, melainkan dengan menentukan pose penting pada titik waktu tertentu agar komputer menghitung gerak transisinya di sepanjang lintasan.',
    processTitle: 'Proses Pembuatan Gerakan Animasi pada Timeline',
    processIntro:
      'Untuk menghidupkan aksi lompatan atau gerakan karakter di dalam software 3D, animator mengikuti urutan kerja berikut:',
    processSteps: [
      {
        title: 'Menentukan pose persiapan pada Frame 0',
        detail:
          'Memilih Frame 0 di Timeline, memutar sendi kaki serta tangan ke posisi jongkok bersiap, lalu merekam Keyframe pertama.',
      },
      {
        title: 'Mengatur pose puncak gerakan di pertengahan waktu',
        detail:
          'Menggeser penanda Timeline ke Frame 15, memindahkan posisi karakter melayang ke atas dengan pose melompat, lalu merekam Keyframe kedua.',
      },
      {
        title: 'Merekam pose mendarat dan perubahan ukuran lentur',
        detail:
          'Melanjutkan ke Frame 30 untuk merekam posisi turun menyentuh lantai dengan sedikit rotasi serta peregangan Scale agar pendaratan terasa hidup.',
      },
      {
        title: 'Memutar pratinjau dan menyempurnakan jarak antar-frame',
        detail:
          'Menjalankan Timeline agar komputer mengisi gerak halus di antara Keyframe (interpolasi), lalu mengatur jeda frame apabila gerakan terasa terlalu cepat atau lambat.',
      },
    ],
    points: [
      {
        heading: 'Pengertian Gerakan dalam Animasi 3D',
        detail:
          'Gerakan animasi 3D tercipta ketika rangkaian gambar (frame) diputar cepat berurutan—umumnya 24 hingga 30 frame per detik (FPS)—sehingga perubahan posisi atau pose karakter di sepanjang lintasan terlihat mengalir mulus seperti gerak nyata di mata manusia.',
      },
      {
        heading: 'Pengenalan Timeline dan Keyframe',
        detail:
          'Timeline adalah panel garis waktu berisi deretan nomor frame (misalnya Frame 0 sampai 45) untuk mengatur kapan suatu aksi terjadi. Keyframe adalah penanda titik kunci (berbentuk ikon wajik kuning) di Timeline yang merekam pose tertentu; komputer otomatis mengisi gerakan halus di antara dua Keyframe (interpolasi).',
      },
      {
        heading: 'Gerakan dari Perubahan Posisi, Rotasi, dan Ukuran',
        detail:
          'Gerakan dasar dapat direkam di Keyframe melalui tiga perubahan utama: perubahan Posisi/Location (karakter berpindah tempat atau melayang ke atas), perubahan Rotasi/Rotation (menekuk lutut, mengayunkan kaki, menoleh, atau berputar badan), serta perubahan Ukuran/Scale (efek memipih atau meregang saat melompat agar gerak terasa lentur hidup).',
      },
      {
        heading: 'Contoh Gerakan Karakter: Berjalan, Melompat, dan Berputar',
        detail:
          'Untuk animasi melompat: rekam Keyframe pose persiapan jongkok di Frame 0, pose melayang di puncak lintasan pada Frame 15, dan pose mendarat di Frame 30. Untuk berjalan, animator merangkai pose langkah kaki kanan dan kiri bergantian sambil mengayun tangan secara berulang (walk cycle).',
      },
    ],
    dailyExamples: [
      'Menandai Keyframe pada Frame 0 (persiapan), Frame 15 (puncak lompat), dan Frame 30 (mendarat) di Timeline.',
      'Memutar sendi bahu dan pinggul pada dua Keyframe berbeda supaya gerakan berjalan terlihat seimbang.',
      'Mengubah rotasi badan 0° pada Frame 1 menjadi 360° pada Frame 48 agar objek koin atau karakter berputar penuh.',
    ],
    caseExample: {
      label: 'Studi Kasus',
      title: 'Gerakan Lompatan Terasa Terlalu Cepat dan Kaku',
      scenario:
        'Seorang siswa menaruh Keyframe pose di tanah pada Frame 1 dan langsung posisi tinggi di Frame 3, lalu lupa menambahkan pose menumpu sebelum melompat. Akibatnya karakter tampak seperti melesat tiba-tiba tanpa tenaga. Dengan menambah jeda frame menjadi 15 frame dan menyisipkan pose awalan menekuk lutut, lompatan terlihat luwes.',
      lesson:
        'Jarak antar Keyframe pada Timeline (timing) dan pose persiapan sangat menentukan natural tidaknya gerakan animasi 3D.',
    },
    takeaway:
      'Teknik dasar animasi 3D mengandalkan Keyframe pada Timeline untuk merekam perubahan pose, posisi, rotasi, dan ukuran secara berurutan.',
  },
  {
    slideNumber: 7,
    title: 'Kamera, Pencahayaan, dan Rendering',
    subtitle:
      'Memahami fungsi kamera dan pengaturan sudut pandang, peran pencahayaan dalam adegan, pengertian rendering, dan proses menghasilkan visual/video akhir.',
    topicTag: 'Slide 7 · Kamera, Lighting & Rendering',
    learningObjective:
      'Peserta didik mampu menjelaskan fungsi kamera dan pencahayaan dalam adegan 3D serta memahami proses Rendering yang mengubah adegan 3D menjadi gambar atau video.',
    diagramKey: 'kamera_lighting_render',
    diagramCaption:
      'Tahap penataan panggung virtual: penempatan lampu sorot studio dan sudut pandang Kamera sebelum diproses Rendering menjadi hasil adegan 3D final di monitor.',
    overview:
      'Sebelum sebuah adegan animasi 3D dapat ditonton di layar sebagai film atau gambar jadi, kreator harus berperan layaknya sutradara dan penata kamera. Pengaturan sudut kamera, tata cahaya lampu studio virtual, dan proses Rendering merupakan jembatan terakhir menuju karya visual final.',
    processTitle: 'Proses Penataan Kamera, Cahaya, hingga Rendering Akhir',
    processIntro:
      'Langkah mengubah panggung studio virtual 3D menjadi gambar atau video siap tonton berlangsung sebagai berikut:',
    processSteps: [
      {
        title: 'Menempatkan dan mengarahkan Camera adegan',
        detail:
          'Menggeser posisi kamera virtual ke sudut pandang pilihan (seperti eye-level atau close-up) lalu memeriksa bingkainya lewat Camera View.',
      },
      {
        title: 'Menata sumber cahaya (Key, Fill, dan Back Light)',
        detail:
          'Memasang lampu utama untuk menerangi karakter dan membentuk bayangan lantai, lalu menambahkan lampu pengisi agar sisi gelap tetap terlihat detail.',
      },
      {
        title: 'Menentukan resolusi dan rentang frame keluaran',
        detail:
          'Memilih ukuran gambar akhir (misalnya 1920×1080), menentukan format berkas (.png/.jpg atau .mp4), serta mengatur frame awal dan akhir di Timeline.',
      },
      {
        title: 'Menjalankan proses Rendering hingga selesai',
        detail:
          'Memulai Render Image untuk satu gambar tunggal atau Render Animation agar komputer menghitung cahaya, material, bayangan, dan gerak menjadi hasil final.',
      },
    ],
    points: [
      {
        heading: 'Fungsi Kamera dan Pengaturan Sudut Pandang',
        detail:
          'Kamera 3D berfungsi sebagai "mata penonton" yang menentukan bagian adegan mana yang masuk ke bingkai layar akhir. Pengaturan sudut pandang (camera angle)—seperti eye-level (sejajar mata), close-up (jarak dekat menyorot ekspresi wajah), wide shot (menampilkan latar luas), atau kamera bergerak mengikuti karakter—sangat memengaruhi fokus emosi cerita.',
      },
      {
        heading: 'Fungsi Pencahayaan (Lighting) dalam Adegan 3D',
        detail:
          'Tanpa sumber cahaya aktif, adegan 3D akan tampak gelap gulita saat di-render. Pencahayaan (Lighting) menggunakan lampu virtual—seperti lampu utama (Key Light), lampu pengisi bayangan lembut (Fill Light), dan lampu tepi belakang (Back Light)—untuk menonjolkan bentuk volume karakter, menciptakan bayangan lembut di lantai, dan membangun suasana pagi, senja, atau malam.',
      },
      {
        heading: 'Pengertian Rendering dalam Animasi 3D',
        detail:
          'Rendering adalah proses perhitungan akhir oleh komputer yang menggabungkan seluruh data adegan 3D—bentuk Mesh, gerakan karakter, warna, tekstur, pantulan material, arah cahaya, bayangan, serta bingkai kamera—menjadi gambar datar berkualitas tinggi atau rangkaian frame video sinematik.',
      },
      {
        heading: 'Proses Mengubah Adegan 3D Menjadi Visual atau Video',
        detail:
          'Setelah sudut kamera diuji (Camera View) dan pencahayaan seimbang, kreator memilih resolusi (misalnya Full HD 1920×1080), menentukan rentang frame awal hingga akhir di Timeline, lalu menjalankan Render Image untuk satu gambar resolusi tinggi (.png/.jpg) atau Render Animation untuk file video utuh (.mp4).',
      },
    ],
    dailyExamples: [
      'Menekan tombol pratinjau Camera View di Blender agar kepala karakter tidak terpotong di tepi bingkai video.',
      'Menambahkan lampu studio hangat untuk menerangi karakter sekaligus membentuk bayangan alami di bawah kaki.',
      'Menunggu komputer merender seluruh 120 frame dari Timeline untuk dijadikan klip video animasi berdurasi 5 detik.',
    ],
    caseExample: {
      label: 'Studi Kasus',
      title: 'Hasil Render Video Hitam Gelap Padahal di Layar Kerja Terlihat Terang',
      scenario:
        'Saat bekerja di mode pratinjau solid 3D Viewport, semua karakter terlihat jelas. Namun ketika siswa mengekspor video final lewat Render Animation, layar hasilnya tampak gelap dan hanya menyorot dinding kosong. Penyebabnya adalah tidak ada lampu aktif di adegan serta posisi Camera masih menghadap arah yang salah.',
      lesson:
        'Mode kerja biasa hanyalah pratinjau; hasil akhir sangat bergantung pada posisi Kamera aktif dan sumber Pencahayaan saat proses Rendering.',
    },
    takeaway:
      'Kamera menentukan sudut pandang penonton, pencahayaan menghidupkan dimensi dan bayangan, lalu Rendering mengubah seluruh adegan 3D menjadi gambar atau video jadi.',
  },
  {
    slideNumber: 8,
    title: 'Proses Pembuatan dan Penerapan Animasi 3D',
    subtitle:
      'Merangkum seluruh tahapan produksi animasi 3D dari ide hingga hasil akhir, penerapan animasi 3D di berbagai bidang, dan peluang kreativitas masa depan.',
    topicTag: 'Slide 8 · Alur Produksi & Penerapan Animasi 3D',
    learningObjective:
      'Peserta didik mampu mengurutkan tahapan produksi animasi 3D dari awal hingga akhir serta menganalisis penerapan dan peluang kreativitas animasi 3D di berbagai industri.',
    diagramKey: 'proses_penerapan_3d',
    diagramCaption:
      'Kolase alur produksi lengkap animasi 3D dari sketsa konsep (panel 1), modeling, material tekstur, pencahayaan & kamera, keyframing, hingga hasil film animasi akhir (panel 6).',
    overview:
      'Membuat karya animasi 3D yang memukau merupakan kerja berurutan yang memadukan imajinasi seni dan kecakapan teknologi. Bermula dari sketsa kertas konsep sederhana hingga menjadi video akhir yang siap tayang di berbagai platform, keterampilan animasi 3D membuka peluang luas di dunia kreatif modern.',
    processTitle: 'Proses Pembuatan Karya Animasi 3D Secara Menyeluruh',
    processIntro:
      'Untuk merampungkan proyek animasi 3D yang utuh bersama tim atau secara mandiri, tahapan lengkap berikut dijalankan berurutan:',
    processSteps: [
      {
        title: 'Menyusun ide cerita dan sketsa storyboard',
        detail:
          'Merumuskan jalan cerita, menggambar sketsa desain tokoh di kertas (seperti panel 1), dan merencanakan urutan adegan sebelum membuka komputer.',
      },
      {
        title: 'Membangun model 3D, material, dan kerangka rigging',
        detail:
          'Membuat bentuk tokoh dan lingkungan di software 3D, menempelkan warna serta tekstur bahan, lalu memasang tulang Armature agar siap bergerak.',
      },
      {
        title: 'Menganimasikan tokoh serta menata lampu dan kamera',
        detail:
          'Merekam rangkaian pose Keyframe pada Timeline di tiap adegan sekaligus mengarahkan kamera serta tata cahaya panggung.',
      },
      {
        title: 'Merender video final dan menerapkannya ke media tujuan',
        detail:
          'Mengekspor seluruh rangkaian frame menjadi film animasi jadi untuk ditayangkan sebagai film pendek, aset video game, iklan, atau media edukasi.',
      },
    ],
    points: [
      {
        heading: 'Tahapan Awal Hingga Akhir Pembuatan Animasi 3D',
        detail:
          'Alur produksi animasi 3D berjalan sistematis: (1) Ide Cerita & Storyboard untuk merancang sketsa konsep dan alur adegan; (2) 3D Modeling untuk membentuk karakter dan latar; (3) Material & Texturing untuk warna dan detail permukaan; (4) Rigging untuk memasang tulang gerak; (5) Animasi Keyframe untuk menghidupkan gerakan; serta (6) Kamera, Lighting & Rendering menjadi film animasi akhir.',
      },
      {
        heading: 'Penerapan Animasi 3D di Film, Game, Pendidikan, dan Iklan',
        detail:
          'Animasi 3D berperan besar di film layar lebar dan efek visual (VFX), pengembangan video game petualangan 3D interaktif, media pembelajaran sains interaktif sekolah (simulasi sains, sejarah, hingga praktik virtual), serta iklan komersial yang menampilkan produk dari berbagai sudut menarik.',
      },
      {
        heading: 'Peran Animasi 3D dalam Industri Kreatif Modern',
        detail:
          'Selain hiburan dan periklanan, animasi 3D banyak dipakai di visualisasi arsitektur bangunan masa depan sebelum pembangunan fisik dimulai, simulasi medis dan teknik, pameran museum digital, hingga konten kreator media sosial dan avatar virtual interaktif (VTuber) yang berkembang pesat.',
      },
      {
        heading: 'Peluang Kreativitas Siswa di Dunia Animasi 3D',
        detail:
          'Dengan hadirnya software gratis seperti Blender serta tutorial belajar mandiri, pelajar SMA kini dapat mulai berkarya membuat film pendek atau aset game 3D sendiri sejak dini—sebagai 3D Modeler, Texture Artist, Rigger, Animator karakter, Lighting Artist, hingga kreator game atau konten edukasi indie.',
      },
    ],
    dailyExamples: [
      'Menyusun storyboard 4 kotak di kertas sebelum memodelkan karakter dan lingkungan agar proyek video kelompok selesai tepat waktu.',
      'Membuat video simulasi 3D proses daur ulang sampah atau tata surya untuk tugas proyek P5 Kurikulum Merdeka.',
      'Mengunggah portofolio karakter 3D hasil render sendiri sebagai langkah awal menekuni karier industri kreatif digital.',
    ],
    caseExample: {
      label: 'Studi Kasus',
      title: 'Kolaborasi Proyek Film Pendek 3D di Kelas SMA',
      scenario:
        'Empat siswa bekerja sama membuat animasi edukasi berdurasi 45 detik tentang keselamatan berkendara. Agar tidak kacau, mereka membagi tugas mengikuti alur produksi: satu orang menggambar ide & storyboard, satu orang membuat model 3D & tekstur jalanan, satu orang mengatur rig & keyframe karakter, dan satu orang menata kamera, cahaya, serta rendering.',
      lesson:
        'Mengikuti urutan tahapan produksi animasi 3D—dari konsep hingga rendering—membuat pengerjaan karya kolaboratif terstruktur dan berhasil.',
    },
    takeaway:
      'Produksi animasi 3D memadukan tahapan ide, modeling, texturing, rigging, animasi, dan rendering yang penerapannya membuka banyak peluang kreatif di film, game, pendidikan, iklan, dan industri digital.',
  },
];

export const TOTAL_MATERIAL_SLIDES = CYBER_SECURITY_SLIDES.length;
