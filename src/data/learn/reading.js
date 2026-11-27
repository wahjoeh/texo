// Konten learning path Reading. Passage dan soal ditulis orisinal (tidak disalin dari buku ETS).
export const readingPath = {
  id: 'reading',
  title: 'Reading Comprehension',
  label: 'Reading',
  icon: '📖',
  color: 'blue',
  description: 'Kuasai 8 tipe soal Reading TOEFL ITP, dari ide utama sampai inferensi, lewat strategi yang jelas dan latihan passage akademik.',
  lessons: [
    // ------------------------------------------------------------------ 1
    {
      id: 'reading-strategy',
      title: 'Kenali format & strategi waktu',
      duration: '12 menit',
      level: 'Dasar',
      objective: 'Setelah materi ini kamu bisa membagi waktu Section 3 dengan tepat dan memakai alur skim → baca soal → cari bukti untuk setiap passage.',
      intro: 'Section 3 bukan tes membaca santai: kamu harus menjawab 50 soal dari sekitar 5 passage dalam 55 menit, dan waktu itu sudah termasuk membaca petunjuk. Banyak peserta kehabisan waktu bukan karena bahasa Inggrisnya lemah, tetapi karena membaca setiap kata terlalu teliti. Dengan alur kerja yang tepat, kamu bisa menjawab lebih cepat sekaligus lebih akurat.',
      questionTypes: [
        'What does the passage mainly discuss?',
        'According to the passage, ...',
        'The word "X" in paragraph 1 refers to',
        'The word "X" in paragraph 3 is closest in meaning to',
        'It can be inferred from paragraph 2 that',
      ],
      sections: [
        {
          heading: 'Format Section 3 dalam satu pandangan',
          body: [
            'Section 3 Reading Comprehension berisi 50 soal pilihan ganda (A–D) yang dikerjakan dalam 55 menit. Biasanya ada sekitar 5 passage akademik, masing-masing 250–350 kata, diikuti 8–12 soal. Topiknya beragam: sains alam, biologi, sejarah Amerika Utara, seni, geografi, atau ilmu sosial. Kamu tidak perlu pengetahuan khusus tentang topiknya, karena semua jawaban ada (tersurat atau tersirat) di dalam teks.',
            'Soal dalam satu passage umumnya mengikuti urutan isi teks: soal ide utama di awal, lalu soal detail dari paragraf 1, paragraf 2, dan seterusnya. Pola ini sangat membantu: kalau soal nomor 4 membahas paragraf 2, kemungkinan besar jawaban soal nomor 5 ada sedikit di bawahnya.',
          ],
          points: [
            'Tipe soal yang paling sering muncul: ide utama, detail tersurat, NOT/EXCEPT, kata rujukan, kosakata dalam konteks, inferensi, tujuan penulis, dan lokasi informasi.',
            'Tidak ada pengurangan nilai untuk jawaban salah, jadi jangan pernah mengosongkan jawaban.',
            'Petunjuk (directions) selalu sama; pahami dari sekarang supaya di hari tes kamu bisa langsung mulai.',
          ],
        },
        {
          heading: 'Hitung waktumu: sekitar 11 menit per passage',
          body: [
            '55 menit dibagi 5 passage berarti kira-kira 11 menit per passage, atau sedikit di atas 1 menit per soal. Gunakan sekitar 2 menit untuk skim, lalu 8–9 menit untuk menjawab soal. Sisakan 2–3 menit di akhir untuk mengisi jawaban yang belum terjawab.',
            'Pantau waktu setiap selesai satu passage, bukan setiap soal. Kalau di passage ketiga kamu sudah memakai lebih dari 35 menit, percepat langkahmu di dua passage terakhir.',
          ],
          formula: 'Waktu ideal per passage ≈ 2 menit skim + 8–9 menit menjawab = ±11 menit',
        },
        {
          heading: 'Alur kerja: skim → baca soal → cari bukti',
          body: [
            'Langkah pertama, skim: baca judul (jika ada), kalimat pertama setiap paragraf, dan kalimat terakhir passage. Tujuannya hanya menangkap topik dan "peta" isi, misalnya: paragraf 1 = definisi, paragraf 2 = manfaat, paragraf 3 = ancaman. Jangan berhenti pada kata sulit.',
            'Langkah kedua, baca soal dan tangkap kata kuncinya (nama, angka, istilah). Langkah ketiga, kembali ke paragraf yang tepat dan baca 2–3 kalimat di sekitar kata kunci itu dengan teliti. Jawaban yang benar hampir selalu berupa parafrase dari kalimat tersebut, bukan salinan kata per kata.',
          ],
          examples: [
            {
              text: 'Question: According to the passage, why did the settlers move to the valley? → Kata kunci: settlers, valley, why.',
              note: 'Cari kata "valley" di teks, lalu baca kalimat sebelum dan sesudahnya untuk menemukan alasan (because, since, so that).',
            },
          ],
        },
        {
          heading: 'Eliminasi dan jangan terpaku pada satu soal',
          body: [
            'Di TOEFL ITP, sering kali lebih mudah membuang tiga jawaban salah daripada langsung menemukan yang benar. Coret opsi yang (1) tidak disebut di teks, (2) bertentangan dengan teks, (3) terlalu sempit atau terlalu luas, atau (4) memakai kata yang sama persis dengan teks tetapi maknanya berbeda.',
            'Kalau setelah 90 detik kamu masih ragu, pilih jawaban terbaik dari sisa opsi, beri tanda, dan lanjutkan. Satu soal sulit bernilai sama dengan satu soal mudah, jadi jangan korbankan tiga soal mudah demi satu soal yang membingungkan.',
          ],
          points: [
            'Opsi dengan kata mutlak (always, never, all, only) sering salah kecuali teks memang setegas itu.',
            'Jawaban benar harus bisa kamu tunjuk buktinya di teks.',
          ],
        },
      ],
      strategy: [
        'Lihat jam di awal dan targetkan selesai satu passage setiap ±11 menit.',
        'Skim 1–2 menit: kalimat pertama tiap paragraf dan kalimat penutup, lalu buat peta singkat di kepala.',
        'Baca soal, garis bawahi kata kunci di pikiranmu, lalu temukan paragraf yang relevan.',
        'Baca teliti 2–3 kalimat di sekitar kata kunci, cocokkan maknanya (bukan kata-katanya) dengan opsi.',
        'Eliminasi opsi yang tidak didukung teks, lalu pilih yang tersisa.',
        'Jika macet lebih dari 90 detik, tebak dengan cerdas, tandai, dan lanjut.',
      ],
      traps: [
        'Membaca seluruh passage kata per kata sebelum melihat soal: menghabiskan waktu dan informasinya cepat terlupa.',
        'Memilih opsi karena ada kata yang sama persis dengan teks (word-match trap); ETS sering memakai kata dari teks di opsi yang salah.',
        'Menjawab berdasarkan pengetahuan umum, bukan isi passage. Opsi yang "benar di dunia nyata" belum tentu dinyatakan di teks.',
        'Mengosongkan jawaban di akhir waktu. Tidak ada penalti, jadi isi semua lembar jawaban.',
      ],
      check: 'Coba kerjakan passage latihan ini dengan timer 11 menit; kalau lewat, catat di langkah mana waktumu paling banyak terbuang.',
      passage: {
        title: 'Mangrove Forests',
        paragraphs: [
          'Mangroves are trees and shrubs that grow along tropical and subtropical coastlines, where fresh water from rivers meets the salt water of the sea. Few plants can survive in such conditions, since salt draws water out of most plant tissues and the muddy soil contains very little oxygen. Mangroves, however, have developed a remarkable set of adaptations. Some species filter salt at their roots, while others store excess salt in older leaves, which eventually fall from the tree. Many mangroves also produce specialized roots that grow upward out of the mud. At low tide, **they** absorb oxygen directly from the air and pass it to the rest of the plant.',
          'Mangrove forests are valuable to both wildlife and people. The tangled roots slow the movement of water, causing sediment to settle and gradually building up the shoreline. The same roots provide sheltered nurseries for young fish, crabs, and shrimp, many of which later move to open waters where they are caught commercially. In addition, mangroves act as a natural barrier against storms. Studies of recent hurricanes have shown that coastal villages located behind wide belts of mangroves generally suffered less flooding than villages without such protection.',
          'Despite these benefits, mangrove forests have been shrinking for decades. Large areas have been cleared to make room for shrimp farms, tourist resorts, and coastal roads. Because mangroves grow slowly and require very specific conditions, restoring a damaged forest can take many years. Several countries now protect their remaining mangroves by law, and some communities have begun replanting projects along **degraded** shorelines.',
        ],
      },
    },

    // ------------------------------------------------------------------ 2
    {
      id: 'main-idea',
      title: 'Topik, ide utama & judul terbaik',
      duration: '10 menit',
      level: 'Dasar',
      objective: 'Setelah materi ini kamu bisa membedakan topik, ide utama, dan detail, lalu memilih judul atau pernyataan ide utama yang cakupannya pas.',
      intro: 'Hampir setiap passage di TOEFL ITP dibuka dengan soal ide utama, dan jawabannya menentukan seberapa baik kamu memahami seluruh teks. Kesalahan paling umum bukan karena tidak paham, melainkan karena memilih jawaban yang terlalu sempit atau terlalu luas. Di materi ini kamu belajar mengukur "cakupan" jawaban dengan tepat.',
      questionTypes: [
        'What does the passage mainly discuss?',
        'What is the main idea of the passage?',
        'Which of the following would be the best title for the passage?',
        'What is the main idea of paragraph 2?',
        'The passage focuses on which of the following?',
      ],
      sections: [
        {
          heading: 'Topik vs ide utama vs detail',
          body: [
            'Topik adalah "tentang apa" teks itu, biasanya cukup satu frasa: mangrove forests, the telegraph. Ide utama adalah topik ditambah apa yang dikatakan penulis tentang topik itu: "Mangrove forests are valuable but are disappearing." Detail adalah fakta, contoh, angka, atau nama yang mendukung ide utama.',
            'Soal ide utama menanyakan gambaran besar yang mencakup semua paragraf. Jawaban yang hanya cocok dengan satu paragraf atau satu contoh adalah detail, bukan ide utama.',
          ],
          formula: 'Ide utama = topik + apa yang dikatakan penulis tentang topik',
          examples: [
            {
              text: 'Many desert animals avoid the heat by being active only at night. Kangaroo rats stay in cool burrows during the day, and some lizards bury themselves in sand.',
              note: 'Topik: desert animals. Ide utama: hewan gurun menghindari panas dengan cara tertentu. "Kangaroo rats stay in burrows" hanyalah detail/contoh.',
            },
          ],
        },
        {
          heading: 'Di mana mencari ide utama?',
          body: [
            'Dalam teks akademik berbahasa Inggris, ide utama paragraf biasanya ada di kalimat pertama (topic sentence). Ide utama seluruh passage sering muncul di paragraf pertama, lalu dikembangkan di paragraf-paragraf berikutnya. Kadang penulis membuka dengan latar belakang atau pertanyaan, dan ide utamanya baru muncul di kalimat kedua atau ketiga, sering setelah kata seperti however atau but.',
            'Cara tercepat: baca kalimat pertama setiap paragraf, lalu tanyakan, "Apa benang merah yang menghubungkan semua kalimat ini?" Jawaban yang benar harus mencakup benang merah tersebut.',
          ],
          examples: [
            {
              text: 'For centuries, people believed that bats were blind. In fact, most bats see quite well, and many also use sound to find their way in the dark.',
              note: 'Kalimat pertama hanya latar (kepercayaan lama). Ide utama muncul setelah "In fact": kelelawar sebenarnya bisa melihat dan memakai suara untuk navigasi.',
            },
          ],
        },
        {
          heading: 'Uji cakupan: terlalu sempit, terlalu luas, atau pas?',
          body: [
            'ETS hampir selalu menyediakan tiga tipe pengecoh untuk soal ide utama. Opsi terlalu sempit hanya membahas satu detail atau satu paragraf. Opsi terlalu luas membahas topik yang jauh lebih umum daripada isi passage. Opsi melenceng membahas hal yang disebut sekilas atau bahkan tidak disebut sama sekali.',
            'Untuk soal judul terbaik (best title), aturannya sama: judul yang baik mencakup seluruh isi passage, tidak hanya satu bagian. Judul yang terdengar menarik tetapi hanya menyentuh satu contoh tetap salah.',
          ],
          points: [
            'Terlalu sempit: "The diet of the kangaroo rat" (hanya satu contoh).',
            'Terlalu luas: "Animals around the world" (passage hanya tentang hewan gurun).',
            'Pas: "How desert animals survive extreme heat".',
          ],
        },
        {
          heading: 'Ide utama satu paragraf',
          body: [
            'Soal seperti "What is the main idea of paragraph 2?" hanya meminta gambaran besar paragraf itu. Jangan terpancing opsi yang benar tetapi berasal dari paragraf lain, dan jangan pilih satu detail kecil dari paragraf tersebut. Biasanya topic sentence paragraf ditambah kalimat penutupnya sudah cukup untuk menjawab.',
          ],
        },
      ],
      strategy: [
        'Baca kalimat pertama setiap paragraf dan kalimat terakhir passage.',
        'Rumuskan ide utama dengan kata-katamu sendiri dalam satu kalimat sebelum melihat opsi.',
        'Untuk setiap opsi, tanyakan: apakah ini mencakup SEMUA paragraf?',
        'Coret opsi yang hanya cocok dengan satu paragraf (terlalu sempit) atau yang jauh lebih umum dari teks (terlalu luas).',
        'Pilih opsi yang paling dekat dengan rumusanmu, meski kata-katanya berbeda.',
      ],
      traps: [
        'Detail yang menarik: opsi yang menyebut fakta paling mencolok di teks (angka, nama terkenal) tetapi hanya dari satu paragraf.',
        'Kata kunci yang sama dengan paragraf pertama: paragraf pembuka kadang hanya latar, sehingga opsi yang meniru kalimat pertama bisa menjebak.',
        'Judul yang terlalu luas, misalnya "The History of Communication" untuk teks yang hanya membahas satu jalur telegraf.',
        'Opsi yang benar menurut pengetahuan umum tetapi tidak dibahas di passage.',
      ],
      check: 'Setelah memilih jawaban ide utama, pastikan kamu bisa menunjuk minimal satu kalimat dari setiap paragraf yang mendukungnya.',
      passage: {
        title: 'The First Transcontinental Telegraph',
        paragraphs: [
          'In the 1850s, news traveled slowly between the eastern United States and California. A letter carried by ship or stagecoach could take three weeks or more to cross the continent, and even the famous Pony Express, which began operating in 1860, needed about ten days. Business owners, newspapers, and government officials all wanted a faster connection, and many believed that the electric telegraph could provide it.',
          'In 1860 Congress offered financial support to any company that could build a telegraph line linking the two coasts. Two crews began work the following summer, one moving west from Nebraska and the other moving east from California. The builders faced serious difficulties. Across the treeless plains, wooden poles had to be hauled in by wagon from distant forests, and in the deserts of Nevada and Utah, workers struggled to find enough water for themselves and their animals. Even so, the crews worked far faster than expected, sometimes setting up more than twenty kilometers of line in a single day.',
          'The two lines were joined in Salt Lake City in October 1861, only about four months after construction began. Messages that had once taken days could now be sent across the country in minutes. The effect was immediate: two days after the line opened, the Pony Express announced that it would end its service. Although the telegraph was expensive to use and carried only short messages, it marked the beginning of nearly instant long-distance communication in North America.',
        ],
      },
    },

    // ------------------------------------------------------------------ 3
    {
      id: 'scanning-details',
      title: 'Detail tersurat (According to the passage)',
      duration: '10 menit',
      level: 'Dasar',
      objective: 'Setelah materi ini kamu bisa menemukan detail dengan cepat lewat scanning kata kunci dan mengenali jawaban benar yang ditulis dalam bentuk parafrase.',
      intro: 'Soal detail adalah tipe soal terbanyak di Section 3, jadi ini sumber poin paling "murah". Jawabannya tertulis jelas di teks, tetapi ETS hampir tidak pernah menyalinnya kata per kata. Kuncinya adalah menemukan lokasi informasi dengan cepat dan mengenali parafrase.',
      questionTypes: [
        'According to the passage, ...',
        'According to paragraph 2, ...',
        'The passage states that ...',
        'Which of the following is true about X, according to the passage?',
        'What does the author say about X?',
      ],
      sections: [
        {
          heading: 'Scanning: cari, jangan baca',
          body: [
            'Scanning berarti menggerakkan mata dengan cepat untuk menemukan satu hal spesifik, seperti saat mencari nama di daftar. Untuk soal detail, pilih kata kunci yang paling mudah terlihat di teks: nama orang/tempat, angka, tahun, istilah ilmiah, atau kata yang diawali huruf kapital.',
            'Setelah menemukan kata kunci, berhentilah scanning dan mulai membaca teliti kalimat itu beserta satu kalimat sebelum dan sesudahnya. Jawaban sering "tumpah" ke kalimat berikutnya.',
          ],
          examples: [
            {
              text: 'Q: According to the passage, when did the first public library in the town open? → Scan angka tahun atau kata "library".',
              note: 'Angka dan huruf kapital adalah kata kunci terbaik karena mudah dilihat sekilas.',
            },
          ],
        },
        {
          heading: 'Kenali parafrase',
          body: [
            'Jawaban benar biasanya mengulang makna teks dengan kata lain: sinonim, bentuk kata berbeda, atau susunan kalimat yang dibalik (aktif ↔ pasif). Sebaliknya, opsi yang memakai kata-kata persis dari teks perlu dicurigai, karena sering menggabungkan kata yang benar dengan makna yang salah.',
          ],
          examples: [
            {
              text: 'Text: "The bridge was closed because heavy rains had weakened its supports." → Correct option: "Its structure had been damaged by bad weather."',
              note: 'Heavy rains → bad weather; weakened its supports → structure had been damaged. Maknanya sama, kata-katanya berbeda.',
            },
            {
              text: 'Wrong option: "Heavy rains closed the supports of the bridge."',
              note: 'Memakai kata yang sama (heavy rains, supports, closed) tetapi hubungan maknanya salah. Inilah word-match trap.',
            },
          ],
          points: [
            'Sinonim: increase → grow, rise; reduce → lower, cut; cause → lead to, result in.',
            'Perubahan bentuk: survive → survival; protect → protection.',
            'Aktif ↔ pasif: "Farmers planted the seeds" = "The seeds were planted by farmers".',
          ],
        },
        {
          heading: 'Gunakan urutan soal',
          body: [
            'Soal detail biasanya mengikuti urutan teks. Kalau soal sebelumnya ada di awal paragraf 2, soal berikutnya kemungkinan besar ada di tengah atau akhir paragraf 2, atau di paragraf 3. Jika soal menyebut nomor paragraf ("According to paragraph 2"), langsung ke paragraf itu dan jangan membuang waktu di tempat lain.',
          ],
          formula: 'Kata kunci soal → lokasi di teks → baca 1 kalimat sebelum + kalimat target + 1 kalimat sesudah → cocokkan makna',
        },
      ],
      strategy: [
        'Tentukan 1–2 kata kunci dari soal yang paling mudah dilihat (angka, nama, istilah).',
        'Scan teks sampai menemukan kata kunci atau sinonimnya; manfaatkan petunjuk nomor paragraf.',
        'Baca teliti kalimat target beserta kalimat di sekitarnya.',
        'Rumuskan jawaban sendiri, lalu cari opsi yang maknanya sama (parafrase).',
        'Coret opsi yang menyalin kata dari teks tetapi mengubah hubungan maknanya.',
      ],
      traps: [
        'Word-match trap: opsi yang memakai kata persis dari teks tetapi dari kalimat lain atau dengan makna berbeda.',
        'Informasi benar dari bagian lain: opsinya memang disebut di passage, tetapi tidak menjawab pertanyaan yang ditanyakan.',
        'Angka yang mirip: teks berkata "less than one millimeter", opsi menulis "one centimeter" atau "more than one millimeter".',
        'Opsi yang masuk akal secara logika atau pengetahuan umum, tetapi tidak dinyatakan di teks.',
      ],
      check: 'Untuk setiap jawaban detail, tanyakan: "Kalimat mana di teks yang mengatakan hal ini?" Jika kamu tidak bisa menunjuknya, periksa lagi.',
      passage: {
        title: 'Lichens: A Living Partnership',
        paragraphs: [
          'Lichens are often mistaken for mosses or simple plants, but each lichen is actually a partnership between two very different organisms: a fungus and a partner that can make food through photosynthesis, usually a green alga or a type of bacterium called a cyanobacterium. The fungus forms the body of the lichen and protects its partner from strong sunlight and drying winds. In return, the partner supplies sugars that the fungus cannot produce on its own.',
          'This cooperation allows lichens to live in places where few other organisms can survive. They grow on bare rock, tree bark, old fences, and even the surfaces of gravestones. Some species live in the cold deserts of Antarctica, where they may remain inactive for most of the year and become active only during brief periods when melting snow provides moisture. Lichens grow extremely slowly; certain species in the Arctic expand by less than one millimeter per year, which means that a single large patch may be several thousand years old.',
          'Lichens also play useful roles in nature. As they grow on rock, they release weak acids that slowly break the surface down, helping to form the first thin layers of soil. In northern regions, reindeer depend on lichens as a major winter food. Scientists value lichens for another reason: because they absorb water and nutrients directly from the air, many species are highly sensitive to pollution. When lichens disappear from an area, it is often an early sign that the air quality has declined.',
        ],
      },
    },

    // ------------------------------------------------------------------ 4
    {
      id: 'not-except',
      title: 'Soal NOT / EXCEPT',
      duration: '9 menit',
      level: 'Menengah',
      objective: 'Setelah materi ini kamu bisa menjawab soal NOT/EXCEPT secara sistematis dengan mencocokkan setiap opsi ke teks dan menemukan satu opsi yang tidak didukung.',
      intro: 'Soal NOT/EXCEPT membalik cara berpikir biasa: tiga opsi benar menurut teks, dan kamu justru mencari satu yang salah atau tidak disebut. Soal ini memakan waktu karena kamu harus memeriksa empat hal, tetapi dengan metode centang yang rapi, hasilnya sangat bisa diandalkan.',
      questionTypes: [
        'All of the following are mentioned in the passage EXCEPT',
        'According to the passage, all of the following are true EXCEPT',
        'Which of the following is NOT mentioned as ...?',
        'Which of the following is NOT true about X?',
      ],
      sections: [
        {
          heading: 'Pahami apa yang sebenarnya ditanyakan',
          body: [
            'Kata NOT dan EXCEPT biasanya ditulis dengan huruf kapital. Begitu melihatnya, ubah tujuanmu: tiga opsi akan sesuai dengan teks, dan satu opsi (jawabanmu) akan (1) tidak disebut sama sekali, atau (2) bertentangan dengan teks.',
            'Kesalahan klasik adalah lupa bahwa soalnya bertipe NOT, lalu memilih opsi pertama yang terlihat benar. Sebelum menjawab, ucapkan dalam hati: "Saya mencari yang TIDAK ada."',
          ],
          formula: 'Jawaban NOT/EXCEPT = opsi yang tidak disebut ATAU bertentangan dengan teks',
        },
        {
          heading: 'Metode centang (✓ / ✗)',
          body: [
            'Jawaban untuk soal NOT/EXCEPT sering tersebar: tiga hal yang disebut bisa berada di satu kalimat daftar ("A, B, and C") atau di beberapa kalimat berbeda. Periksa opsi satu per satu, temukan buktinya di teks, dan beri tanda centang. Opsi yang tidak bisa kamu centang adalah jawabanmu.',
            'Cari kalimat yang berisi daftar, karena di sanalah tiga opsi benar biasanya berasal. Waspadai kata penghubung seperti and, also, in addition, another, yang menandai butir-butir daftar.',
          ],
          examples: [
            {
              text: 'Text: "Early settlers built homes from logs, sod, and stone." Q: All of the following were used to build homes EXCEPT (A) logs (B) sod (C) brick (D) stone',
              note: 'Logs ✓, sod ✓, stone ✓, brick ✗. Jawaban: (C).',
            },
          ],
        },
        {
          heading: 'Dua jenis jawaban: tidak disebut vs bertentangan',
          body: [
            'Untuk soal "NOT mentioned", jawabannya biasanya hal yang terdengar masuk akal tetapi tidak ada di teks. Untuk soal "NOT true", jawabannya bisa berupa pernyataan yang kebalikan dari teks, misalnya teks berkata quilt "diberikan sebagai hadiah", lalu opsi berkata quilt "disimpan oleh pembuatnya".',
            'ETS juga suka memasukkan kata dari bagian lain passage ke dalam opsi yang salah. Contohnya, kata "recipes" disebut di paragraf tentang pertemuan sosial, lalu muncul di soal tentang isi quilt. Kata itu memang ada di passage, tetapi tidak dalam konteks yang ditanyakan.',
          ],
          points: [
            'Selalu cocokkan opsi dengan bagian teks yang sesuai konteks soal, bukan sekadar mencari kata yang sama di mana saja.',
            'Jika dua opsi tampak tidak disebut, periksa ulang dengan mencari sinonimnya; salah satunya mungkin diparafrase.',
          ],
        },
      ],
      strategy: [
        'Lingkari NOT/EXCEPT di pikiranmu dan ingat: cari yang TIDAK didukung teks.',
        'Temukan bagian teks yang relevan, terutama kalimat berisi daftar.',
        'Cek opsi satu per satu dan beri ✓ jika ada buktinya (termasuk dalam bentuk parafrase).',
        'Opsi yang tidak mendapat ✓ adalah jawabanmu; pastikan hanya ada satu.',
        'Jika waktumu sempit, dahulukan soal lain yang lebih cepat lalu kembali ke soal ini.',
      ],
      traps: [
        'Lupa tipe soal: memilih opsi yang benar menurut teks, padahal yang dicari justru yang salah.',
        'Kata dari konteks lain: opsi memakai kata yang ada di passage, tetapi dari bagian yang tidak berhubungan dengan pertanyaan.',
        'Parafrase yang tidak dikenali: opsi benar ditulis dengan sinonim sehingga terlihat "tidak disebut".',
        'Opsi yang logis secara umum (misalnya bahan mahal seperti sutra) tetapi tidak ada di teks.',
      ],
      check: 'Sebelum mengunci jawaban, pastikan tiga opsi lainnya benar-benar memiliki bukti di teks.',
      passage: {
        title: 'Quilts in Nineteenth-Century America',
        paragraphs: [
          'For many families in nineteenth-century America, quilts were both practical household objects and a form of artistic expression. A quilt consists of three layers: a decorative top, a soft middle layer called batting, and a plain backing. The layers are held together by lines of stitching, which often form patterns of their own. Because fabric was costly, especially on farms far from towns, quilters frequently reused material from worn-out clothing, flour sacks, and leftover scraps.',
          'Quilting was also an important social activity. At gatherings known as quilting bees, women from neighboring farms met to finish a quilt together. While their hands were busy, participants exchanged news, shared recipes, and discussed community concerns. Such events were especially valued in rural areas, where families might otherwise go weeks without seeing their neighbors. Young girls often learned to sew by working beside older relatives at these gatherings.',
          'Over time, quilters developed hundreds of named designs, such as “Log Cabin,” “Bear’s Paw,” and “Flying Geese.” Some quilts recorded family history, with names, dates, or important events stitched directly into the fabric. Others, called friendship quilts, were made of squares signed by different people and given as a farewell gift to a family moving west. Today, museums collect these quilts not only for their beauty but also for what they reveal about the daily lives of ordinary people, who left few other written records.',
        ],
      },
    },

    // ------------------------------------------------------------------ 5
    {
      id: 'reference',
      title: 'Kata rujukan (refers to)',
      duration: '9 menit',
      level: 'Menengah',
      objective: 'Setelah materi ini kamu bisa menemukan kata benda yang dirujuk oleh it, they, them, this, which, those, atau one dengan mencocokkan jumlah dan makna.',
      intro: 'Soal kata rujukan termasuk yang paling cepat dikerjakan jika kamu tahu tekniknya, karena jawabannya hampir selalu ada beberapa kata sebelum kata yang ditanyakan. Tantangannya, ETS sengaja menaruh beberapa kata benda di dekatnya supaya kamu terkecoh. Teknik substitusi akan membuatmu yakin.',
      questionTypes: [
        'The word "it" in paragraph 1 refers to',
        'The word "they" in paragraph 3 refers to',
        'The phrase "all of which" in paragraph 2 refers to',
        'The word "those" in paragraph 3 refers to',
      ],
      sections: [
        {
          heading: 'Apa itu antecedent?',
          body: [
            'Kata ganti (pronoun) seperti it, they, them, this, these, which, those, dan one menggantikan kata benda yang sudah disebut sebelumnya. Kata benda yang digantikan itu disebut antecedent. Soal "refers to" meminta kamu menemukan antecedent tersebut.',
            'Antecedent biasanya berada di kalimat yang sama atau kalimat sebelumnya, jarang lebih jauh dari itu. Jadi bacalah mundur dari kata yang ditanyakan.',
          ],
          points: [
            'it / its / this / that → kata benda tunggal (atau satu gagasan utuh untuk this/that).',
            'they / them / their / these / those → kata benda jamak.',
            'which / that (relative pronoun) → biasanya kata benda tepat sebelumnya.',
            'one / ones → kata benda yang sama jenisnya, tetapi bukan benda yang sama persis.',
          ],
        },
        {
          heading: 'Tiga filter: jumlah, makna, substitusi',
          body: [
            'Filter 1, jumlah: they tidak mungkin merujuk ke kata tunggal, dan it tidak mungkin merujuk ke kata jamak. Filter 2, makna: kata kerja yang mengikuti pronoun harus masuk akal untuk antecedent. Filter 3, substitusi: ganti pronoun dengan opsi jawaban, lalu baca ulang kalimatnya. Kalau maknanya tetap logis dan sesuai konteks, itulah jawabannya.',
          ],
          formula: 'Antecedent yang benar = cocok jumlah + cocok makna + kalimat tetap logis saat disubstitusi',
          examples: [
            {
              text: 'The scientists collected samples from the lake, but they were too small to analyze.',
              note: 'Kandidat jamak: scientists, samples. Yang "too small to analyze" adalah samples, bukan scientists. Jadi they = samples, meskipun scientists disebut lebih dulu.',
            },
            {
              text: 'Old houses in the region used thick walls, and newer ones copied this design.',
              note: 'ones = houses (rumah lain yang lebih baru), sedangkan this design = penggunaan dinding tebal.',
            },
          ],
        },
        {
          heading: 'Kata benda terdekat belum tentu benar',
          body: [
            'Antecedent yang paling dekat sering kali benar, tetapi ETS suka menaruh kata benda jamak lain di antara pronoun dan antecedent aslinya. Itulah sebabnya filter makna dan substitusi wajib dilakukan. Perhatikan juga frasa seperti "all of which" atau "many of whom": frasa ini biasanya merujuk ke seluruh daftar yang disebut sebelumnya, bukan hanya butir terakhirnya.',
          ],
          examples: [
            {
              text: 'The museum displays tools, maps, and letters, all of which belonged to early traders.',
              note: '"all of which" = tools, maps, and letters (seluruh daftar), bukan hanya "letters".',
            },
          ],
        },
      ],
      strategy: [
        'Temukan kata yang ditanyakan di passage (biasanya dicetak tebal atau disebut paragrafnya).',
        'Tentukan apakah pronoun itu tunggal atau jamak.',
        'Baca mundur dan daftar semua kata benda kandidat yang jumlahnya cocok.',
        'Substitusikan setiap kandidat ke dalam kalimat dan pilih yang maknanya paling logis.',
        'Cocokkan dengan opsi; antecedent kadang ditulis sedikit berbeda (misalnya "a tardigrade’s cells").',
      ],
      traps: [
        'Kata benda terdekat yang jumlahnya cocok tetapi maknanya tidak masuk akal setelah disubstitusi.',
        'Subjek kalimat sebelumnya: terasa "penting" tetapi bukan yang dirujuk pronoun.',
        'Opsi yang hanya mengambil sebagian daftar padahal pronoun (misalnya all of which) merujuk ke seluruh daftar.',
        'Opsi yang tidak cocok jumlahnya, misalnya opsi tunggal untuk they.',
      ],
      check: 'Selalu baca ulang kalimat dengan jawabanmu menggantikan pronoun; jika terdengar aneh, berarti jawabanmu salah.',
      passage: {
        title: 'Tardigrades',
        paragraphs: [
          'Tardigrades are tiny animals, usually less than one millimeter long, that live in moss, soil, fresh water, and the ocean. Under a microscope, **they** look somewhat like small, slow-moving bears with eight stubby legs, which is why they are sometimes called “water bears.” Although tardigrades were first described in the eighteenth century, scientists only recently began to understand the unusual abilities that make these creatures so remarkable.',
          'The most famous of these abilities is the capacity to survive extreme conditions. When its environment dries out, a tardigrade pulls in its legs, loses almost all of the water in its body, and curls into a dry, barrel-shaped form known as a tun. In this state, its metabolism slows to less than one percent of the normal rate. A tun can survive temperatures far below freezing, high levels of radiation, and even the airless conditions of outer space, **all of which** would quickly kill most other animals. When water returns, the tardigrade can rehydrate and resume normal activity within hours.',
          'Researchers have identified special proteins that seem to protect a tardigrade’s cells while **they** are dry. These proteins form a glass-like material that surrounds delicate cell structures and keeps **them** from breaking apart. Scientists hope that similar substances might one day be used to preserve vaccines and medicines without refrigeration, an advance that would be especially valuable in regions where electricity is unreliable. Not every species of tardigrade is equally hardy, however; **those** living in the ocean tend to be less resistant to drying than the ones found in moss.',
        ],
      },
    },

    // ------------------------------------------------------------------ 6
    {
      id: 'vocabulary-context',
      title: 'Kosakata dalam konteks',
      duration: '11 menit',
      level: 'Menengah',
      objective: 'Setelah materi ini kamu bisa menebak arti kata dari konteks (definisi, contoh, kontras, sebab-akibat) dan memilih makna yang tepat untuk kata bermakna ganda.',
      intro: 'Soal "closest in meaning to" bisa muncul 2–3 kali di setiap passage, jadi totalnya bisa mencapai lebih dari 10 soal di Section 3. Kamu tidak harus sudah hafal katanya: konteks kalimat hampir selalu memberi petunjuk. Yang diuji adalah makna kata di dalam passage, bukan makna pertamanya di kamus.',
      questionTypes: [
        'The word "X" in paragraph 1 is closest in meaning to',
        'The phrase "X" in paragraph 2 is closest in meaning to',
        'In paragraph 3, the word "X" could best be replaced by',
      ],
      sections: [
        {
          heading: 'Empat jenis petunjuk konteks',
          body: [
            'Teks akademik sering "menjelaskan" kata sulit di sekitarnya. Kenali empat pola petunjuk berikut, dan kamu akan bisa menebak banyak kata yang belum pernah kamu lihat.',
          ],
          points: [
            'Definisi/penjelasan: ditandai is, means, called, known as, that is, atau tanda koma/kurung.',
            'Contoh: ditandai such as, for example, including. Contoh-contohnya menunjukkan kategori kata itu.',
            'Kontras: ditandai but, however, although, unlike, while. Artinya kebalikan dari kata pembanding.',
            'Sebab-akibat: ditandai because, so, as a result, therefore. Akibatnya menjelaskan sifat sebabnya, dan sebaliknya.',
          ],
          examples: [
            {
              text: 'Unlike his talkative brother, Thomas was reticent and rarely shared his opinions.',
              note: 'Kontras dengan "talkative" + "rarely shared his opinions" → reticent = pendiam, tertutup.',
            },
            {
              text: 'The drought was so severe that the river became completely parched.',
              note: 'Sebab-akibat: kekeringan parah → sungai menjadi parched = sangat kering.',
            },
          ],
        },
        {
          heading: 'Teknik substitusi',
          body: [
            'Setelah memahami konteks, tutup dulu kata aslinya dan isi kekosongan itu dengan kata versimu sendiri (boleh bahasa Indonesia). Lalu masukkan setiap opsi ke dalam kalimat. Opsi yang benar harus bisa menggantikan kata asli tanpa mengubah makna kalimat.',
          ],
          formula: 'Tutup kata → tebak dari konteks → substitusikan tiap opsi → pilih yang maknanya tidak berubah',
          examples: [
            {
              text: 'The new law was meant to curb pollution from factories. (A) measure (B) limit (C) report (D) cause',
              note: 'Undang-undang dibuat untuk "mengurangi/membatasi" polusi. Substitusi: "to limit pollution" logis → (B).',
            },
          ],
        },
        {
          heading: 'Kata bermakna ganda',
          body: [
            'ETS suka memilih kata yang punya beberapa arti, lalu menaruh arti yang paling umum sebagai pengecoh. Contohnya, dense bisa berarti "padat/rapat", "tebal" (kabut), atau "lamban berpikir". Dalam frasa "dense populations", artinya adalah "padat/ramai", bukan arti lainnya.',
          ],
          examples: [
            {
              text: 'The company’s annual report was released in March. / The patient was asked to report any pain.',
              note: 'Kata yang sama, fungsi dan makna berbeda: laporan (kata benda) vs melaporkan (kata kerja). Selalu lihat fungsi kata di kalimat.',
            },
          ],
          points: [
            'Tentukan dulu kelas katanya (noun, verb, adjective); opsi yang benar biasanya kelas katanya sama.',
            'Jangan langsung memilih arti yang paling kamu kenal; uji dengan substitusi.',
          ],
        },
        {
          heading: 'Bangun kosakata akademik',
          body: [
            'Teknik konteks sangat membantu, tetapi kosakata yang luas membuatmu jauh lebih cepat. Fokuslah pada kata akademik umum yang sering muncul di teks sains dan sejarah, seperti abundant, consume, emerge, decline, vary, crucial, gradual, and widespread. Saat latihan, tebak dulu artinya dari konteks, baru periksa kamus. Cara ini melatih dua kemampuan sekaligus.',
          ],
        },
      ],
      strategy: [
        'Temukan kata yang ditanyakan dan baca seluruh kalimatnya, ditambah satu kalimat sebelumnya jika perlu.',
        'Cari penanda petunjuk konteks: definisi, contoh, kontras, atau sebab-akibat.',
        'Tebak artinya dengan kata-katamu sendiri sebelum melihat opsi.',
        'Substitusikan setiap opsi ke kalimat; buang yang mengubah makna atau terdengar janggal.',
        'Untuk kata bermakna ganda, pilih arti yang sesuai konteks, bukan arti yang paling umum.',
      ],
      traps: [
        'Arti kamus yang paling umum, padahal konteks menuntut arti lain (misalnya dense = "padat penduduk", bukan "bodoh").',
        'Opsi yang berhubungan dengan topik kalimat tetapi bukan sinonim kata itu (misalnya hide untuk burrow: berhubungan, tetapi maknanya tidak sama).',
        'Antonim: ETS kadang memasukkan kebalikan arti kata untuk menjebak pembaca yang terburu-buru.',
        'Kata yang mirip bunyi atau ejaan (misalnya coincide vs. collide).',
      ],
      check: 'Baca ulang kalimat dengan opsi pilihanmu; jika maknanya sama dengan kalimat asli, jawabanmu tepat.',
      passage: {
        title: 'Periodical Cicadas',
        paragraphs: [
          'Few insects have life cycles as **remarkable** as those of periodical cicadas, which are found only in the eastern United States. These insects spend most of their lives underground as young nymphs, feeding on fluids from tree roots. Depending on the species, they remain hidden for either thirteen or seventeen years. Then, in a single spring, millions of them dig their way to the surface within a few weeks of one another.',
          'Once above ground, the nymphs climb onto tree trunks and shed their outer skins, becoming winged adults. The adults live for only a few weeks. During this short period, males gather in large groups and produce a loud, buzzing call to attract mates; in areas with **dense** populations, the noise can be almost deafening. After mating, females cut small slits in young branches and lay their eggs inside. The eggs hatch several weeks later, and the tiny nymphs drop to the ground and **burrow** into the soil, where the long cycle begins again.',
          'Scientists have proposed several explanations for the cicadas’ unusual timing. One theory holds that emerging in enormous numbers helps the insects survive predators. Birds, squirrels, and other animals eat great quantities of cicadas, but there are simply too many for predators to **consume** them all. Another idea concerns the length of the cycles themselves. Because thirteen and seventeen are prime numbers, the cycles rarely **coincide** with the population cycles of predators that appear every two, three, or five years. Although neither theory has been fully proven, both suggest that the cicadas’ strange schedule offers real advantages.',
        ],
      },
    },

    // ------------------------------------------------------------------ 7
    {
      id: 'inference',
      title: 'Inferensi & kesimpulan',
      duration: '11 menit',
      level: 'Lanjut',
      objective: 'Setelah materi ini kamu bisa menarik kesimpulan yang didukung teks dan menolak opsi yang terlalu jauh dari bukti.',
      intro: 'Soal inferensi menanyakan hal yang tidak ditulis langsung, tetapi bisa disimpulkan dengan pasti dari teks. Banyak peserta gagal di sini karena "berpikir terlalu jauh" dan memilih kesimpulan yang menarik tetapi tidak didukung. Inferensi TOEFL sebenarnya hanya selangkah dari teks, bukan lompatan besar.',
      questionTypes: [
        'It can be inferred from the passage that',
        'The passage suggests that',
        'Which of the following can be inferred about X?',
        'X most likely ...',
        'The author would most likely agree with which of the following statements?',
      ],
      sections: [
        {
          heading: 'Inferensi = satu langkah logis dari teks',
          body: [
            'Inferensi yang benar adalah kesimpulan yang harus benar jika isi teks benar. Ia tidak tertulis kata per kata, tetapi bisa dibuktikan dengan menunjuk satu atau dua kalimat. Kalau kamu perlu menambahkan banyak asumsi atau pengetahuan luar untuk membenarkan sebuah opsi, opsi itu terlalu jauh.',
          ],
          formula: 'Fakta di teks + logika sederhana = inferensi yang valid (tanpa asumsi tambahan)',
          examples: [
            {
              text: 'Text: "Before the road was paved, the trip to the city took two days. Now it takes three hours."',
              note: 'Inferensi valid: pengaspalan jalan mempercepat perjalanan. Tidak valid: "Semua penduduk kini bekerja di kota" (tidak ada buktinya).',
            },
          ],
        },
        {
          heading: 'Jenis-jenis inferensi yang sering diuji',
          points: [
            'Kebalikan/kondisi tanpa: jika X mencegah Y, maka tanpa X, Y lebih mungkin terjadi.',
            'Sebab yang tersirat: teks menyebut akibat dan beberapa fakta; kamu menyimpulkan penyebabnya.',
            'Keadaan pada suatu waktu: "By 1900 they had disappeared" → populasinya pada 1900 sangat berkurang.',
            'Tujuan tindakan: dari hasil sebuah tindakan, simpulkan apa yang diinginkan pelakunya.',
            'Sikap penulis: dari pilihan kata (however, valuable, unfortunately), simpulkan pandangan penulis.',
          ],
          body: [
            'Kenali pola-pola ini supaya kamu tahu bagian teks mana yang harus dicari. Kata kerja modal di soal seperti most likely, probably, atau suggest menandai soal inferensi.',
          ],
        },
        {
          heading: 'Bedakan inferensi dari pengetahuan umum',
          body: [
            'ETS sering memasang opsi yang benar di dunia nyata atau terdengar masuk akal, tetapi tidak didukung passage. Misalnya, kamu tahu bahwa berang-berang makan kulit kayu, tetapi jika passage tidak menyebutnya, opsi itu tidak bisa disimpulkan dari passage.',
            'Waspadai juga opsi ekstrem. Kata seperti all, every, never, always, atau completely jarang bisa disimpulkan, kecuali teks memang menyatakannya setegas itu. Kata yang lebih lunak seperti some, may, often, atau tend to lebih sering muncul di jawaban benar.',
          ],
          examples: [
            {
              text: 'Text: "Some farmers complain when beaver dams flood their fields." Option: "Every farmer opposes beavers."',
              note: '"Some" tidak sama dengan "every". Opsi ini terlalu ekstrem, jadi salah.',
            },
          ],
        },
        {
          heading: 'Soal "the author would most likely agree"',
          body: [
            'Soal ini menanyakan pendapat penulis secara keseluruhan. Perhatikan nada passage: apakah penulis menyajikan dua sisi (manfaat dan masalah) atau hanya satu? Opsi yang benar biasanya seimbang seperti nada teks. Opsi yang hanya menonjolkan satu sisi secara berlebihan biasanya salah.',
          ],
        },
      ],
      strategy: [
        'Temukan bagian teks yang berhubungan dengan soal melalui kata kunci.',
        'Baca bagian itu dengan teliti dan tanyakan: "Apa yang pasti benar berdasarkan kalimat ini?"',
        'Untuk setiap opsi, cari kalimat pendukungnya; jika tidak ada, coret.',
        'Coret opsi ekstrem (all, never, always) dan opsi yang memerlukan pengetahuan luar.',
        'Pilih opsi yang paling dekat dengan teks, yaitu yang paling "aman", bukan yang paling menarik.',
      ],
      traps: [
        'Lompatan terlalu jauh: kesimpulan yang mungkin benar, tetapi butuh beberapa asumsi tambahan.',
        'Pengetahuan umum: opsi benar di dunia nyata, tetapi tidak ada dasarnya di passage.',
        'Kebalikan dari teks: opsi yang memutarbalikkan hubungan sebab-akibat.',
        'Bahasa ekstrem: all, every, only, completely, padahal teks menggunakan some, often, atau may.',
      ],
      check: 'Untuk setiap jawaban inferensi, ucapkan: "Saya memilih ini karena teks berkata ___." Jika titik-titiknya tidak bisa diisi dengan kalimat dari teks, pikirkan ulang.',
      passage: {
        title: 'Beavers as Ecosystem Engineers',
        paragraphs: [
          'Beavers are among the few animals besides humans that significantly reshape their surroundings. Using their strong front teeth, they cut down trees and build dams of branches, stones, and mud across streams. The water that collects behind a dam forms a pond deep enough that it does not freeze to the bottom in winter. In the middle of the pond, the beavers construct a lodge with underwater entrances, allowing them to come and go without exposing themselves to wolves, coyotes, and other predators on land.',
          'Beaver ponds affect far more than the beavers themselves. As the water spreads out and slows down, it creates wetlands that support frogs, ducks, insects, and many kinds of plants. The ponds also store water during wet seasons and release it slowly during dry ones, helping nearby streams continue to flow in late summer. Moreover, mud and sediment settle at the bottom of the ponds instead of being carried downstream, which tends to keep the water below the dam clearer.',
          'In the 1700s and 1800s, beavers were trapped in enormous numbers for their fur, which was used to make fashionable hats in Europe. By 1900 they had disappeared from much of North America. Since then, protection laws and reintroduction programs have allowed beaver populations to recover in many regions. Today, some land managers deliberately release beavers into damaged streams, and in several cases, wetlands have returned within a few years. Not everyone welcomes the animals, however. Farmers and homeowners sometimes complain when beaver dams flood roads, fields, or valuable trees.',
        ],
      },
    },

    // ------------------------------------------------------------------ 8
    {
      id: 'author-purpose',
      title: 'Tujuan penulis, organisasi & lokasi informasi',
      duration: '12 menit',
      level: 'Lanjut',
      objective: 'Setelah materi ini kamu bisa menjelaskan mengapa penulis menyebut suatu hal, mengenali pola organisasi passage, menebak isi paragraf berikutnya, dan menemukan lokasi informasi.',
      intro: 'Tipe soal ini tidak menanyakan "apa" yang dikatakan teks, tetapi "mengapa" dan "bagaimana" penulis menyusunnya. Soal seperti ini terasa abstrak, padahal polanya sangat terbatas: penulis menyebut sesuatu untuk memberi contoh, membandingkan, membantah, atau menjelaskan. Begitu kamu mengenali fungsi kalimat, jawabannya menjadi jelas.',
      questionTypes: [
        'Why does the author mention X in paragraph 2?',
        'The author mentions X in order to',
        'How is the information in the passage organized?',
        'The paragraph following the passage most likely discusses',
        'Where in the passage does the author explain X?',
      ],
      sections: [
        {
          heading: '"Why does the author mention X?": tanyakan fungsinya',
          body: [
            'Saat penulis menyebut sesuatu yang spesifik (nama, angka, contoh, kejadian), ia selalu punya alasan yang berhubungan dengan ide di sekitarnya. Jangan bertanya "apa itu X?", tetapi "X dipakai untuk mendukung kalimat yang mana?" Biasanya jawabannya ada di kalimat sebelum X, yaitu kalimat umum yang didukung oleh contoh X.',
          ],
          points: [
            'Memberi contoh (to give an example / to illustrate ...).',
            'Membandingkan atau mengontraskan (to contrast X with Y).',
            'Menyajikan pandangan yang kemudian dibantah (to describe a belief that the author rejects).',
            'Menjelaskan sebab atau akibat (to explain why ...).',
            'Memberi bukti atau penekanan (to support the claim that ...).',
          ],
          examples: [
            {
              text: 'Many inventions came about by accident. The microwave oven, for example, was developed after an engineer noticed that a candy bar in his pocket had melted near radar equipment.',
              note: 'Mengapa penulis menyebut candy bar? Untuk memberi contoh penemuan yang terjadi secara kebetulan, bukan untuk membahas cokelat atau radar.',
            },
          ],
        },
        {
          heading: 'Pola organisasi passage',
          body: [
            'Soal organisasi menanyakan bagaimana informasi disusun. Kata penanda membantumu mengenali polanya. Lihat juga hubungan antarparagraf: apakah paragraf 2 melanjutkan, membantah, atau memberi contoh untuk paragraf 1?',
          ],
          points: [
            'Kronologis: in 1820, later, by 1900, then, eventually.',
            'Sebab-akibat: because, as a result, therefore, led to.',
            'Perbandingan/kontras: similarly, however, unlike, whereas.',
            'Masalah-solusi: problem, threat, decline → protect, restore, solution.',
            'Pandangan umum lalu koreksi: many people assume / it is often thought → however, in fact, the real reason.',
          ],
          formula: 'Penanda kata + hubungan antarparagraf = pola organisasi',
        },
        {
          heading: 'Menebak paragraf berikutnya',
          body: [
            'Soal "The paragraph following the passage most likely discusses" hampir selalu dijawab oleh kalimat terakhir passage. Penulis biasanya menutup dengan kalimat yang membuka topik baru, misalnya "The methods used to do this are themselves interesting." Paragraf berikutnya akan membahas topik baru tersebut.',
            'Jangan memilih topik yang sudah dibahas tuntas di awal passage, dan jangan memilih topik yang sama sekali tidak berhubungan dengan kalimat penutup.',
          ],
        },
        {
          heading: 'Soal lokasi: "Where in the passage ...?"',
          body: [
            'Soal lokasi meminta kamu menunjuk bagian teks yang berisi informasi tertentu. Ini sebenarnya soal scanning terbalik: baca dulu informasi yang dicari, ubah menjadi kata kunci atau sinonim, lalu periksa setiap opsi lokasi. Karena opsinya berupa lokasi, kamu cukup membaca bagian yang ditunjuk oleh setiap opsi.',
          ],
          examples: [
            {
              text: 'Q: Where in the passage does the author explain why wooden trusses needed protection?',
              note: 'Kata kunci: trusses, protection, rot. Scan bagian yang berbicara tentang kayu yang membusuk jika terkena hujan dan matahari.',
            },
          ],
        },
      ],
      strategy: [
        'Untuk soal "why mention", baca kalimat yang memuat X ditambah kalimat sebelumnya, lalu tentukan fungsi X.',
        'Ubah fungsi itu ke kata kerja tujuan (to illustrate, to contrast, to explain, to reject).',
        'Untuk soal organisasi, buat peta singkat fungsi tiap paragraf dan cari kata penanda.',
        'Untuk soal paragraf berikutnya, fokus pada kalimat terakhir passage.',
        'Untuk soal lokasi, ubah informasi yang dicari menjadi kata kunci, lalu cek setiap lokasi di opsi.',
      ],
      traps: [
        'Menjawab "apa" alih-alih "mengapa": opsi yang hanya mendeskripsikan X tanpa menjelaskan fungsinya.',
        'Mengira pendapat yang dibantah sebagai pendapat penulis (perhatikan kata however, in fact, the real reason).',
        'Paragraf berikutnya: memilih topik yang sudah selesai dibahas, bukan topik yang dibuka di kalimat terakhir.',
        'Soal lokasi: memilih bagian yang memuat kata yang sama, tetapi tidak berisi penjelasan yang diminta.',
      ],
      check: 'Untuk soal tujuan penulis, lengkapi kalimat ini: "Penulis menyebut X supaya pembaca memahami bahwa ___." Jika bisa, kamu sudah menemukan fungsinya.',
      passage: {
        title: 'Covered Bridges',
        paragraphs: [
          'Travelers in the northeastern United States often notice an unusual sight: wooden bridges enclosed by walls and a roof, so that crossing them feels like passing through a long barn. Between about 1820 and 1900, thousands of these covered bridges were built across rivers and streams in New England, Pennsylvania, and Ohio. Today, fewer than a thousand remain, and many are carefully preserved as historic landmarks.',
          'Many people assume that the roofs were meant to protect travelers from rain and snow, or to keep horses from being frightened by the sight of rushing water below. The real reason, however, was more practical. The main structure of these bridges consisted of heavy wooden beams arranged in triangles, called trusses. When exposed to rain and sun, wooden trusses began to rot within ten or fifteen years. Covered with a roof and walls, the same timbers could last for a century or more. In other words, the cover protected the bridge rather than the people crossing it.',
          'Covered bridges also became part of community life. Because they offered shelter, they served as places where neighbors could meet and talk, and local merchants posted advertisements on their inside walls. Some towns even used them for dances. As steel and concrete bridges replaced wooden ones in the twentieth century, many covered bridges were torn down. In recent decades, however, local historical societies have raised money to repair the survivors. The techniques these groups use to replace old timbers without changing a bridge’s original appearance are a fascinating subject in themselves.',
        ],
      },
    },
  ],
}

export const readingQuestions = {
  'reading-strategy': [
    {
      id: 'reading-reading-strategy-q1',
      format: 'reading',
      usesPassage: true,
      prompt: 'What does the passage mainly discuss?',
      options: {
        A: 'The effects of hurricanes on tropical coastlines',
        B: 'The characteristics, importance, and decline of mangrove forests',
        C: 'Methods used by shrimp farmers to clear coastal land',
        D: 'The ways in which plants absorb oxygen from the air',
      },
      correctOption: 'B',
      explanation: 'Paragraf 1 membahas ciri dan adaptasi mangrove, paragraf 2 manfaatnya ("valuable to both wildlife and people"), dan paragraf 3 penyusutannya ("have been shrinking for decades"). Hanya (B) yang mencakup ketiganya. (A) terlalu sempit karena badai hanya disebut sebagai satu contoh manfaat. (D) juga terlalu sempit karena penyerapan oksigen hanya satu detail di paragraf 1.',
    },
    {
      id: 'reading-reading-strategy-q2',
      format: 'reading',
      usesPassage: true,
      prompt: 'According to the passage, how do some mangroves deal with excess salt?',
      options: {
        A: 'They release it through roots that grow above the mud.',
        B: 'They avoid areas where rivers meet the sea.',
        C: 'They mix it into the muddy soil around them.',
        D: 'They store it in older leaves that later fall off.',
      },
      correctOption: 'D',
      explanation: 'Paragraf 1: "others store excess salt in older leaves, which eventually fall from the tree." (D) adalah parafrase langsung. (A) adalah word-match trap: akar yang tumbuh ke atas memang disebut, tetapi fungsinya untuk menyerap oksigen, bukan membuang garam. (B) bertentangan dengan teks karena mangrove justru tumbuh di tempat air sungai bertemu laut.',
    },
    {
      id: 'reading-reading-strategy-q3',
      format: 'reading',
      usesPassage: true,
      prompt: 'The word "they" in paragraph 1 refers to',
      options: {
        A: 'specialized roots',
        B: 'mangroves',
        C: 'older leaves',
        D: 'tides',
      },
      correctOption: 'A',
      explanation: 'Kalimat sebelumnya menyebut "specialized roots that grow upward out of the mud", lalu "they absorb oxygen directly from the air and pass it to the rest of the plant." Yang meneruskan oksigen ke bagian lain tanaman adalah akar, jadi they = specialized roots. (B) menggoda karena "mangroves" juga jamak, tetapi tidak masuk akal jika mangrove meneruskan oksigen "to the rest of the plant".',
    },
    {
      id: 'reading-reading-strategy-q4',
      format: 'reading',
      usesPassage: true,
      prompt: 'The word "degraded" in paragraph 3 is closest in meaning to',
      options: {
        A: 'crowded',
        B: 'distant',
        C: 'damaged',
        D: 'sandy',
      },
      correctOption: 'C',
      explanation: 'Paragraf 3 membahas hutan yang ditebang dan sulit dipulihkan ("restoring a damaged forest"), lalu masyarakat menanam kembali di garis pantai yang "degraded". Konteksnya kerusakan, jadi degraded = damaged. (A) crowded mungkin terpikir karena resor dan jalan, tetapi tidak menggambarkan kondisi pantai yang perlu ditanami ulang.',
    },
    {
      id: 'reading-reading-strategy-q5',
      format: 'reading',
      usesPassage: true,
      prompt: 'It can be inferred from paragraph 2 that the destruction of mangrove forests could lead to',
      options: {
        A: 'higher levels of salt in nearby rivers',
        B: 'fewer fish and shrimp available to commercial fishers',
        C: 'an increase in the number of hurricanes',
        D: 'faster growth of coastal villages',
      },
      correctOption: 'B',
      explanation: 'Paragraf 2 menyatakan akar mangrove menjadi tempat pembesaran ikan, kepiting, dan udang muda yang kemudian "are caught commercially". Jika mangrove hilang, tempat pembesaran itu hilang, sehingga tangkapan komersial bisa berkurang. (C) keliru: mangrove melindungi dari dampak badai, tetapi tidak memengaruhi jumlah badai. (A) tidak didukung teks sama sekali.',
    },
  ],

  'main-idea': [
    {
      id: 'reading-main-idea-q1',
      format: 'reading',
      usesPassage: true,
      prompt: 'What does the passage mainly discuss?',
      options: {
        A: 'The history of the Pony Express',
        B: 'Problems faced by workers in the Nevada desert',
        C: 'The construction and impact of a telegraph line across the United States',
        D: 'The role of Congress in funding transportation projects',
      },
      correctOption: 'C',
      explanation: 'Paragraf 1 menjelaskan kebutuhan akan komunikasi cepat, paragraf 2 pembangunan jalur telegraf, dan paragraf 3 dampaknya. (C) mencakup seluruh passage. (A) terlalu sempit karena Pony Express hanya disebut sebagai pembanding. (B) hanya detail di paragraf 2, sedangkan (D) terlalu luas dan melenceng karena passage tidak membahas proyek transportasi.',
    },
    {
      id: 'reading-main-idea-q2',
      format: 'reading',
      usesPassage: true,
      prompt: 'Which of the following would be the best title for the passage?',
      options: {
        A: 'Linking a Continent by Wire',
        B: 'Life on the Western Plains',
        C: 'How the Electric Telegraph Was Invented',
        D: 'American Newspapers in the 1850s',
      },
      correctOption: 'A',
      explanation: 'Passage membahas jalur telegraf yang menghubungkan pantai timur dan California, jadi "Linking a Continent by Wire" paling tepat. (C) menggoda karena menyebut telegraf, tetapi passage tidak membahas penemuan telegraf, melainkan pembangunan satu jalur. (B) dan (D) hanya menyentuh hal yang disebut sekilas.',
    },
    {
      id: 'reading-main-idea-q3',
      format: 'reading',
      usesPassage: true,
      prompt: 'What is the main idea of paragraph 2?',
      options: {
        A: 'Congress was unwilling to pay for a telegraph line.',
        B: 'Wooden poles were difficult to obtain on the plains.',
        C: 'Water was scarce in Nevada and Utah.',
        D: 'Despite many difficulties, the line was built quickly.',
      },
      correctOption: 'D',
      explanation: 'Paragraf 2 menyebut kesulitan ("The builders faced serious difficulties") lalu menutup dengan "Even so, the crews worked far faster than expected." (D) merangkum keduanya. (B) dan (C) benar, tetapi hanya contoh kesulitan (terlalu sempit). (A) bertentangan dengan teks karena Kongres justru menawarkan dukungan dana.',
    },
    {
      id: 'reading-main-idea-q4',
      format: 'reading',
      usesPassage: true,
      prompt: 'What is the main point of paragraph 1?',
      options: {
        A: 'Stagecoaches were more reliable than ships.',
        B: 'There was a strong demand for faster communication across the country.',
        C: 'The Pony Express was the fastest mail service in the world.',
        D: 'Newspapers owned most of the early telegraph companies.',
      },
      correctOption: 'B',
      explanation: 'Paragraf 1 menggambarkan lambatnya pengiriman kabar dan menyatakan bahwa banyak pihak "all wanted a faster connection". Itulah poin utamanya. (C) tidak dinyatakan karena teks hanya menyebut Pony Express butuh sekitar sepuluh hari. (A) membandingkan hal yang tidak dibandingkan di teks.',
    },
    {
      id: 'reading-main-idea-q5',
      format: 'reading',
      usesPassage: true,
      prompt: 'Which of the following best expresses the main idea of paragraph 3?',
      options: {
        A: 'The completed telegraph line greatly reduced the time needed to send messages.',
        B: 'Salt Lake City became the most important business center in the West.',
        C: 'The telegraph was too expensive for most people to use.',
        D: 'The Pony Express continued to operate for many years.',
      },
      correctOption: 'A',
      explanation: 'Paragraf 3 menekankan bahwa pesan yang dulu butuh berhari-hari kini "could now be sent across the country in minutes" dan menandai awal komunikasi jarak jauh yang hampir instan. (C) adalah detail kecil yang hanya muncul dalam anak kalimat "Although...". (D) bertentangan dengan teks karena Pony Express berhenti dua hari setelah jalur dibuka.',
    },
  ],

  'scanning-details': [
    {
      id: 'reading-scanning-details-q1',
      format: 'reading',
      usesPassage: true,
      prompt: 'According to the passage, what does the fungus provide for its partner?',
      options: {
        A: 'Sugars produced through photosynthesis',
        B: 'Protection from strong sunlight and drying winds',
        C: 'Nutrients taken from the soil',
        D: 'Water collected from melting snow',
      },
      correctOption: 'B',
      explanation: 'Paragraf 1: "The fungus ... protects its partner from strong sunlight and drying winds." (A) membalik hubungan: gula justru disediakan oleh partner untuk fungus ("the partner supplies sugars"). (D) memakai kata dari paragraf 2 yang tidak berkaitan dengan peran fungus.',
    },
    {
      id: 'reading-scanning-details-q2',
      format: 'reading',
      usesPassage: true,
      prompt: 'According to the passage, lichens in Antarctica become active when',
      options: {
        A: 'temperatures fall below freezing',
        B: 'reindeer feed on them',
        C: 'melting snow supplies moisture',
        D: 'the air becomes polluted',
      },
      correctOption: 'C',
      explanation: 'Scan kata "Antarctica" di paragraf 2: lichen "become active only during brief periods when melting snow provides moisture." (C) adalah parafrasenya (provides → supplies). (B) mengambil kata "reindeer" dari paragraf 3, yang berbicara tentang wilayah utara, bukan Antartika.',
    },
    {
      id: 'reading-scanning-details-q3',
      format: 'reading',
      usesPassage: true,
      prompt: 'According to paragraph 2, certain Arctic lichens grow',
      options: {
        A: 'about one centimeter per year',
        B: 'only on the surfaces of gravestones',
        C: 'faster than most mosses',
        D: 'less than one millimeter per year',
      },
      correctOption: 'D',
      explanation: 'Teks: "certain species in the Arctic expand by less than one millimeter per year." (A) adalah jebakan angka (centimeter, bukan millimeter). (B) memakai kata dari teks, tetapi teks menyebut gravestones sebagai salah satu tempat tumbuh lichen secara umum, bukan "only". (C) tidak disebut sama sekali.',
    },
    {
      id: 'reading-scanning-details-q4',
      format: 'reading',
      usesPassage: true,
      prompt: 'According to the passage, how do lichens help create soil?',
      options: {
        A: 'By releasing weak acids that gradually break down rock',
        B: 'By trapping dust carried by the wind',
        C: 'By decaying quickly after they die',
        D: 'By providing food for reindeer',
      },
      correctOption: 'A',
      explanation: 'Paragraf 3: "they release weak acids that slowly break the surface down, helping to form the first thin layers of soil." (A) adalah parafrasenya (slowly → gradually). (D) memang benar menurut teks, tetapi tidak menjawab pertanyaan tentang pembentukan tanah. (B) dan (C) tidak disebut.',
    },
    {
      id: 'reading-scanning-details-q5',
      format: 'reading',
      usesPassage: true,
      prompt: 'According to the passage, why are lichens useful to scientists?',
      options: {
        A: 'They are easy to grow in laboratories.',
        B: 'They can be used to produce medicines.',
        C: 'They indicate when air quality has worsened.',
        D: 'They can be used to measure the exact age of rocks.',
      },
      correctOption: 'C',
      explanation: 'Paragraf 3: lichen sangat peka terhadap polusi, dan hilangnya lichen "is often an early sign that the air quality has declined." (C) adalah parafrasenya (declined → worsened). (D) menjebak karena teks menyebut lichen bisa berusia ribuan tahun, tetapi tidak mengatakan bahwa ilmuwan memakainya untuk mengukur usia batu.',
    },
  ],

  'not-except': [
    {
      id: 'reading-not-except-q1',
      format: 'reading',
      usesPassage: true,
      prompt: 'According to paragraph 1, all of the following were used as quilting materials EXCEPT',
      options: {
        A: 'worn-out clothing',
        B: 'flour sacks',
        C: 'leftover scraps',
        D: 'newly purchased silk',
      },
      correctOption: 'D',
      explanation: 'Kalimat daftar di paragraf 1: "reused material from worn-out clothing, flour sacks, and leftover scraps." A ✓, B ✓, C ✓. Sutra baru tidak disebut, dan justru bertentangan dengan alasan "Because fabric was costly". Jawaban (D).',
    },
    {
      id: 'reading-not-except-q2',
      format: 'reading',
      usesPassage: true,
      prompt: 'All of the following are mentioned as activities at quilting bees EXCEPT',
      options: {
        A: 'exchanging news',
        B: 'selling finished quilts',
        C: 'sharing recipes',
        D: 'teaching girls to sew',
      },
      correctOption: 'B',
      explanation: 'Paragraf 2 menyebut "exchanged news" (A ✓), "shared recipes" (C ✓), dan gadis-gadis yang "learned to sew by working beside older relatives" (D ✓, parafrase). Tidak ada penyebutan menjual quilt, jadi jawabannya (B). Perhatikan bahwa (D) ditulis dalam bentuk parafrase sehingga mungkin terlihat "tidak disebut" jika kamu hanya mencari kata yang sama.',
    },
    {
      id: 'reading-not-except-q3',
      format: 'reading',
      usesPassage: true,
      prompt: 'Which of the following is NOT one of the layers of a quilt described in the passage?',
      options: {
        A: 'A waterproof lining',
        B: 'A decorative top',
        C: 'A soft middle layer',
        D: 'A plain backing',
      },
      correctOption: 'A',
      explanation: 'Paragraf 1: "three layers: a decorative top, a soft middle layer called batting, and a plain backing." B ✓, C ✓, D ✓. Lapisan tahan air tidak disebut, jadi jawabannya (A). Opsi ini terdengar masuk akal secara umum, dan itulah jebakannya.',
    },
    {
      id: 'reading-not-except-q4',
      format: 'reading',
      usesPassage: true,
      prompt: 'According to the passage, which of the following is NOT true of friendship quilts?',
      options: {
        A: 'They were made of individual squares.',
        B: 'They contained the signatures of different people.',
        C: 'They were usually kept by the families who made them.',
        D: 'They were given to families who were leaving the area.',
      },
      correctOption: 'C',
      explanation: 'Paragraf 3: friendship quilts "were made of squares signed by different people and given as a farewell gift to a family moving west." A ✓, B ✓, D ✓ (moving west = leaving the area). (C) bertentangan dengan teks karena quilt ini diberikan sebagai hadiah, bukan disimpan oleh pembuatnya.',
    },
    {
      id: 'reading-not-except-q5',
      format: 'reading',
      usesPassage: true,
      prompt: 'Which of the following is NOT mentioned as information that some quilts recorded?',
      options: {
        A: 'Names',
        B: 'Dates',
        C: 'Important events',
        D: 'Recipes',
      },
      correctOption: 'D',
      explanation: 'Paragraf 3: "with names, dates, or important events stitched directly into the fabric." A, B, C ✓. (D) adalah jebakan kata dari konteks lain: "recipes" memang ada di passage, tetapi di paragraf 2 sebagai hal yang dibicarakan saat quilting bee, bukan sesuatu yang dijahit pada quilt.',
    },
  ],

  reference: [
    {
      id: 'reading-reference-q1',
      format: 'reading',
      usesPassage: true,
      prompt: 'The word "they" in paragraph 1 refers to',
      options: {
        A: 'legs',
        B: 'moss and soil',
        C: 'tardigrades',
        D: 'bears',
      },
      correctOption: 'C',
      explanation: 'Yang terlihat seperti beruang kecil di bawah mikroskop adalah tardigrade (subjek kalimat sebelumnya). Substitusi: "Under a microscope, tardigrades look somewhat like small, slow-moving bears" sangat logis. (D) tidak mungkin karena kalimatnya akan berbunyi "bears look like bears". (B) jamak, tetapi lumut dan tanah tidak memiliki delapan kaki.',
    },
    {
      id: 'reading-reference-q2',
      format: 'reading',
      usesPassage: true,
      prompt: 'The phrase "all of which" in paragraph 2 refers to',
      options: {
        A: 'the extreme conditions that a tun can survive',
        B: 'the legs of a tardigrade',
        C: 'most other animals',
        D: 'normal rates of metabolism',
      },
      correctOption: 'A',
      explanation: '"all of which" merujuk ke seluruh daftar sebelumnya: "temperatures far below freezing, high levels of radiation, and even the airless conditions of outer space". Semua kondisi inilah yang "would quickly kill most other animals". (C) adalah objek dari kata kerja kill, jadi tidak mungkin sekaligus menjadi rujukannya.',
    },
    {
      id: 'reading-reference-q3',
      format: 'reading',
      usesPassage: true,
      prompt: 'The word "they" in paragraph 3 refers to',
      options: {
        A: 'researchers',
        B: 'special proteins',
        C: 'vaccines',
        D: 'a tardigrade’s cells',
      },
      correctOption: 'D',
      explanation: 'Kalimatnya: protein melindungi "a tardigrade’s cells while they are dry." Yang sedang dalam kondisi kering dan perlu dilindungi adalah sel. Substitusi: "protect a tardigrade’s cells while the cells are dry" logis. (B) menggoda karena proteins adalah kata benda jamak terdekat yang menjadi subjek, tetapi protein bertindak sebagai pelindung, bukan pihak yang kering.',
    },
    {
      id: 'reading-reference-q4',
      format: 'reading',
      usesPassage: true,
      prompt: 'The word "them" in paragraph 3 refers to',
      options: {
        A: 'proteins',
        B: 'delicate cell structures',
        C: 'scientists',
        D: 'medicines',
      },
      correctOption: 'B',
      explanation: 'Protein membentuk material seperti kaca yang "surrounds delicate cell structures and keeps them from breaking apart." Yang dijaga agar tidak pecah adalah struktur sel yang rapuh. (A) tidak logis karena protein adalah pelaku yang menjaga, bukan yang dijaga.',
    },
    {
      id: 'reading-reference-q5',
      format: 'reading',
      usesPassage: true,
      prompt: 'The word "those" in paragraph 3 refers to',
      options: {
        A: 'regions',
        B: 'medicines',
        C: 'species of tardigrade',
        D: 'proteins',
      },
      correctOption: 'C',
      explanation: 'Kalimatnya: "Not every species of tardigrade is equally hardy, however; those living in the ocean tend to be less resistant to drying than the ones found in moss." Yang hidup di laut atau di lumut adalah spesies tardigrade. (A) regions jamak dan muncul tepat sebelumnya, tetapi "regions living in the ocean" tidak masuk akal.',
    },
  ],

  'vocabulary-context': [
    {
      id: 'reading-vocabulary-context-q1',
      format: 'reading',
      usesPassage: true,
      prompt: 'The word "remarkable" in paragraph 1 is closest in meaning to',
      options: {
        A: 'ordinary',
        B: 'extraordinary',
        C: 'brief',
        D: 'recent',
      },
      correctOption: 'B',
      explanation: '"Few insects have life cycles as remarkable as..." lalu dijelaskan siklus 13 atau 17 tahun di bawah tanah, sesuatu yang sangat tidak biasa. Remarkable = extraordinary (luar biasa). (A) adalah antonimnya. (C) brief bertentangan dengan konteks karena siklusnya justru sangat panjang.',
    },
    {
      id: 'reading-vocabulary-context-q2',
      format: 'reading',
      usesPassage: true,
      prompt: 'The word "dense" in paragraph 2 is closest in meaning to',
      options: {
        A: 'slow-moving',
        B: 'heavy',
        C: 'dull',
        D: 'crowded',
      },
      correctOption: 'D',
      explanation: 'Dalam "areas with dense populations, the noise can be almost deafening", suaranya memekakkan karena jumlah serangganya sangat banyak. Dense = crowded (padat). Ini kata bermakna ganda: (B) heavy dan (C) dull (bodoh) adalah arti lain dari dense yang tidak sesuai dengan konteks populasi.',
    },
    {
      id: 'reading-vocabulary-context-q3',
      format: 'reading',
      usesPassage: true,
      prompt: 'The word "burrow" in paragraph 2 is closest in meaning to',
      options: {
        A: 'dig',
        B: 'hide',
        C: 'rest',
        D: 'grow',
      },
      correctOption: 'A',
      explanation: 'Nimfa jatuh ke tanah lalu "burrow into the soil": bergerak masuk ke dalam tanah dengan cara menggali. Paragraf 1 juga memberi petunjuk dengan kata "dig their way to the surface" untuk gerakan sebaliknya. (B) hide menggoda karena hasilnya memang tersembunyi, tetapi hide tidak menggambarkan tindakan menggali, sehingga bukan sinonim terdekat.',
    },
    {
      id: 'reading-vocabulary-context-q4',
      format: 'reading',
      usesPassage: true,
      prompt: 'The word "consume" in paragraph 3 is closest in meaning to',
      options: {
        A: 'count',
        B: 'eat',
        C: 'frighten',
        D: 'find',
      },
      correctOption: 'B',
      explanation: 'Kalimat sebelumnya memberi petunjuk: "Birds, squirrels, and other animals eat great quantities of cicadas, but there are simply too many for predators to consume them all." Consume mengulang ide "eat". Substitusi "too many for predators to eat them all" tetap logis. (D) find tidak cocok dengan konteks memangsa.',
    },
    {
      id: 'reading-vocabulary-context-q5',
      format: 'reading',
      usesPassage: true,
      prompt: 'The word "coincide" in paragraph 3 is closest in meaning to',
      options: {
        A: 'compete',
        B: 'interfere',
        C: 'occur at the same time',
        D: 'change direction',
      },
      correctOption: 'C',
      explanation: 'Konteksnya tentang waktu: siklus 13 dan 17 tahun (bilangan prima) jarang "coincide" dengan siklus predator 2, 3, atau 5 tahun, artinya jarang terjadi pada tahun yang sama. (A) dan (B) berhubungan dengan topik predator dan mangsa, tetapi tidak menggambarkan kesamaan waktu.',
    },
  ],

  inference: [
    {
      id: 'reading-inference-q1',
      format: 'reading',
      usesPassage: true,
      prompt: 'It can be inferred from paragraph 1 that beavers build lodges with underwater entrances mainly to',
      options: {
        A: 'store food for the winter',
        B: 'avoid predators that hunt on land',
        C: 'keep the pond from freezing',
        D: 'catch fish more easily',
      },
      correctOption: 'B',
      explanation: 'Teks: pintu masuk bawah air memungkinkan berang-berang keluar-masuk "without exposing themselves to wolves, coyotes, and other predators on land." Tujuannya adalah menghindari predator darat. (C) membalik sebab-akibat: kedalaman kolamlah yang membuatnya tidak membeku, bukan sarangnya. (A) dan (D) tidak didukung teks.',
    },
    {
      id: 'reading-inference-q2',
      format: 'reading',
      usesPassage: true,
      prompt: 'The passage suggests that a stream without beaver dams would most likely',
      options: {
        A: 'support more kinds of plants',
        B: 'have warmer water in summer',
        C: 'carry more mud downstream',
        D: 'flow more steadily during dry seasons',
      },
      correctOption: 'C',
      explanation: 'Paragraf 2: di kolam berang-berang, lumpur mengendap "instead of being carried downstream". Tanpa bendungan, lumpur itu akan terbawa ke hilir. (D) adalah kebalikannya: kolamlah yang membantu aliran tetap ada di musim kering. (A) juga berlawanan karena lahan basah dari kolam justru mendukung banyak jenis tanaman.',
    },
    {
      id: 'reading-inference-q3',
      format: 'reading',
      usesPassage: true,
      prompt: 'What can be inferred about beaver populations in North America around 1900?',
      options: {
        A: 'They were protected by strict laws.',
        B: 'They were larger than at any earlier time.',
        C: 'They were being released into damaged streams.',
        D: 'They had been greatly reduced by trapping.',
      },
      correctOption: 'D',
      explanation: 'Teks menyebut berang-berang ditangkap "in enormous numbers" pada 1700-an dan 1800-an, dan "By 1900 they had disappeared from much of North America." Jadi pada 1900 populasinya sudah sangat berkurang akibat perburuan. (A) dan (C) baru terjadi "Since then", yaitu setelah 1900. (B) adalah kebalikan dari teks.',
    },
    {
      id: 'reading-inference-q4',
      format: 'reading',
      usesPassage: true,
      prompt: 'Which of the following can be inferred about land managers who release beavers into damaged streams?',
      options: {
        A: 'They hope to restore wetland habitats.',
        B: 'They plan to sell beaver fur.',
        C: 'They want to reduce the number of ducks in the area.',
        D: 'They are opposed by every farmer in the region.',
      },
      correctOption: 'A',
      explanation: 'Paragraf 3 menyebut bahwa setelah pelepasan berang-berang, "wetlands have returned within a few years", dan paragraf 2 menjelaskan manfaat lahan basah. Wajar disimpulkan bahwa tujuannya memulihkan habitat lahan basah. (D) terlalu ekstrem: teks hanya berkata petani "sometimes complain", bukan "every farmer". (B) memakai informasi dari masa lalu yang tidak berhubungan.',
    },
    {
      id: 'reading-inference-q5',
      format: 'reading',
      usesPassage: true,
      prompt: 'The author would most likely agree with which of the following statements?',
      options: {
        A: 'Beavers should be removed from all farmland.',
        B: 'Beavers cause more harm than good.',
        C: 'Beavers can benefit ecosystems, although they sometimes create problems for people.',
        D: 'Beaver populations are still declining throughout North America.',
      },
      correctOption: 'C',
      explanation: 'Penulis menjelaskan banyak manfaat berang-berang (paragraf 2) tetapi juga mengakui keluhan petani dan pemilik rumah ("Not everyone welcomes the animals, however"). Nada yang seimbang ini cocok dengan (C). (A) dan (B) terlalu negatif. (D) bertentangan dengan teks karena populasinya "recover in many regions".',
    },
  ],

  'author-purpose': [
    {
      id: 'reading-author-purpose-q1',
      format: 'reading',
      usesPassage: true,
      prompt: 'Why does the author mention horses in paragraph 2?',
      options: {
        A: 'To describe a common belief about the roofs that the author then rejects',
        B: 'To show that horses were the main users of covered bridges',
        C: 'To explain how heavy wooden beams were transported',
        D: 'To give an example of the dangers of crossing rivers',
      },
      correctOption: 'A',
      explanation: 'Kuda disebut dalam kalimat "Many people assume that the roofs were meant ... to keep horses from being frightened", lalu langsung dibantah: "The real reason, however, was more practical." Jadi penulis menyebut kuda sebagai bagian dari anggapan umum yang ia koreksi. (B) hanya mendeskripsikan, bukan menjelaskan fungsi. (C) tidak disebut di teks.',
    },
    {
      id: 'reading-author-purpose-q2',
      format: 'reading',
      usesPassage: true,
      prompt: 'How is the information in paragraph 2 organized?',
      options: {
        A: 'A process is described in chronological order.',
        B: 'A popular explanation is presented and then corrected.',
        C: 'Two types of bridges are compared.',
        D: 'A problem is described, followed by several possible solutions.',
      },
      correctOption: 'B',
      explanation: 'Penanda "Many people assume ..." lalu "The real reason, however, ..." dan "In other words, the cover protected the bridge rather than the people" menunjukkan pola anggapan umum yang kemudian dikoreksi. (D) menggoda karena ada masalah (kayu membusuk), tetapi hanya ada satu solusi, dan inti paragrafnya adalah koreksi atas anggapan yang keliru.',
    },
    {
      id: 'reading-author-purpose-q3',
      format: 'reading',
      usesPassage: true,
      prompt: 'Where in the passage does the author explain why wooden trusses needed protection?',
      options: {
        A: 'The first sentence of paragraph 1',
        B: 'The first sentence of paragraph 3',
        C: 'The middle of paragraph 2',
        D: 'The last sentence of paragraph 3',
      },
      correctOption: 'C',
      explanation: 'Di tengah paragraf 2: "When exposed to rain and sun, wooden trusses began to rot within ten or fifteen years." Inilah alasan truss perlu dilindungi. (D) memang menyebut kayu tua ("old timbers"), tetapi membahas teknik restorasi, bukan alasan perlindungan. Ini contoh jebakan kata yang mirip.',
    },
    {
      id: 'reading-author-purpose-q4',
      format: 'reading',
      usesPassage: true,
      prompt: 'Why does the author mention that merchants posted advertisements inside the bridges?',
      options: {
        A: 'To criticize the commercial use of historic landmarks',
        B: 'To explain why many covered bridges were torn down',
        C: 'To show that covered bridges were expensive to build',
        D: 'To illustrate how covered bridges became part of community life',
      },
      correctOption: 'D',
      explanation: 'Topic sentence paragraf 3: "Covered bridges also became part of community life." Iklan pedagang, tempat bertemu, dan pesta dansa adalah contoh yang mendukungnya. (A) salah karena penulis tidak bernada mengkritik. (B) keliru karena jembatan dibongkar akibat digantikan jembatan baja dan beton, bukan karena iklan.',
    },
    {
      id: 'reading-author-purpose-q5',
      format: 'reading',
      usesPassage: true,
      prompt: 'The paragraph following the passage most likely discusses',
      options: {
        A: 'the history of steel bridge construction',
        B: 'dances held in small New England towns',
        C: 'the reasons horses are afraid of water',
        D: 'techniques for restoring old covered bridges',
      },
      correctOption: 'D',
      explanation: 'Kalimat terakhir passage membuka topik baru: "The techniques these groups use to replace old timbers without changing a bridge’s original appearance are a fascinating subject in themselves." Paragraf berikutnya kemungkinan besar membahas teknik restorasi tersebut. (B) dan (C) hanya detail yang sudah disebut sekilas, sedangkan (A) tidak menjadi fokus passage.',
    },
  ],
}
