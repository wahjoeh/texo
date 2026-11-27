// Konten learning path Structure & Written Expression. Contoh dan soal ditulis orisinal (tidak disalin dari buku ETS).
export const structurePath = {
  id: 'structure',
  title: 'Structure / Written Expression',
  label: 'Structure',
  icon: '✍️',
  color: 'teal',
  description: 'Kuasai pola grammar yang paling sering diuji di Section 2 TOEFL ITP, dari subjek–verb sampai strategi menemukan kesalahan dengan cepat.',
  lessons: [
    // 1 ─────────────────────────────────────────────
    {
      id: 'sentence-patterns',
      title: 'Subjek & kata kerja utama',
      duration: '10 menit',
      level: 'Dasar',
      objective: 'Setelah materi ini kamu bisa memastikan setiap klausa punya tepat satu subject dan satu verb utama, termasuk pola there is/are dan it sebagai subjek.',
      intro: 'Hampir sepertiga soal Structure sebenarnya hanya menanyakan satu hal: apakah kalimat ini sudah punya subject dan verb utama? ETS sering menghapus subject atau verb, lalu memberi pilihan yang terlihat “nyambung” tetapi justru membuat kalimat kekurangan atau kelebihan unsur.',
      questionTypes: ['Structure', 'Written Expression'],
      sections: [
        {
          heading: 'Rumus dasar: satu klausa = S + V',
          body: [
            'Setiap klausa bahasa Inggris wajib punya subject (pelaku/topik) dan verb utama yang terkonjugasi (berubah sesuai tense dan subjek). Bentuk seperti V-ing, to + V1, atau V3 tanpa “be/have” bukan verb utama — mereka hanya bagian dari frasa.',
            'Langkah pertama di setiap soal: temukan subject dan verb utama kalimat. Kalau salah satunya hilang, jawabannya hampir pasti pilihan yang melengkapinya.',
          ],
          formula: 'Subject + Verb utama (+ object/keterangan)',
          points: [
            'Verb utama: walks, walked, has walked, is walking, was built, can walk.',
            'Bukan verb utama: walking, to walk, built (tanpa be/have) yang berfungsi sebagai keterangan.',
            'Frasa di awal kalimat (In 1850, ... / During the war, ...) tidak pernah menjadi subject.',
          ],
          examples: [
            { wrong: 'The Nile River flowing northward into the Mediterranean Sea.', right: 'The Nile River flows northward into the Mediterranean Sea.', note: '“flowing” bukan verb utama, jadi kalimat belum lengkap.' },
            { wrong: 'In the nineteenth century was built the first railway in Asia.', right: 'In the nineteenth century, the first railway in Asia was built.', note: 'Frasa “In the nineteenth century” bukan subject; subject harus muncul.' },
          ],
        },
        {
          heading: 'There is / there are dan it sebagai subjek',
          body: [
            'Untuk menyatakan “ada”, bahasa Inggris memakai there + be. Subject sebenarnya ada setelah be, sehingga be menyesuaikan dengan noun tersebut (there is a lake / there are many lakes).',
            'Kata it dipakai sebagai subjek “kosong” untuk cuaca, waktu, jarak, dan pola it + be + adjective + to V / that-clause. Penutur Indonesia sering melupakannya karena dalam bahasa Indonesia kita cukup bilang “Penting untuk…”.',
          ],
          formula: 'There + is/are + noun  |  It + is + adjective + to V1 / that + S + V',
          examples: [
            { wrong: 'Are many active volcanoes in Indonesia.', right: 'There are many active volcanoes in Indonesia.', note: 'Kalimat butuh “there” sebagai pengisi posisi subject.' },
            { wrong: 'Is necessary to protect wetlands from pollution.', right: 'It is necessary to protect wetlands from pollution.', note: '“It” wajib hadir sebagai subjek formal.' },
          ],
        },
        {
          heading: 'Kalimat tanpa verb atau dengan dua verb',
          body: [
            'Dua kesalahan klasik yang dicari ETS: (1) kalimat tanpa verb utama, dan (2) kalimat dengan verb utama ganda tanpa penghubung. Jika kamu menemukan dua verb terkonjugasi, harus ada connector (and, because, which, who, that, dll.) di antaranya.',
            'Subject juga tidak boleh diulang dengan pronoun. “The museum, which opened in 1900, it attracts…” salah karena “it” mengulang “the museum”.',
          ],
          points: [
            'Hitung: jumlah verb utama = jumlah klausa; jumlah connector = jumlah klausa − 1.',
            'Coret frasa sisipan di antara koma untuk melihat inti S + V dengan jelas.',
          ],
          examples: [
            { wrong: 'The ancient Maya, who built pyramids in the jungle, they developed a written language.', right: 'The ancient Maya, who built pyramids in the jungle, developed a written language.', note: '“they” mengulang subject “The ancient Maya”.' },
            { text: 'Lightning heats the surrounding air, which expands rapidly and produces thunder.', note: 'Tiga verb utama (heats, expands, produces) dihubungkan oleh “which” dan “and”.' },
          ],
        },
      ],
      strategy: [
        'Coret frasa preposisi dan frasa di antara koma, lalu cari inti kalimat.',
        'Tandai subject dan verb utama; tanyakan apa yang hilang.',
        'Kalau yang hilang subject, pilih noun/pronoun tanpa connector tambahan.',
        'Kalau yang hilang verb, pilih verb terkonjugasi, bukan V-ing atau to V1.',
        'Hitung verb dan connector; pastikan jumlahnya seimbang.',
      ],
      traps: [
        'Pilihan yang menambah “which/that” sehingga verb utama berubah menjadi bagian relative clause.',
        'Pilihan V-ing atau to V1 yang tampak seperti verb padahal bukan verb utama.',
        'Pronoun tambahan (it/they) yang mengulang subject yang sudah ada.',
        '“It is” dipakai di tempat “There are” untuk menyatakan keberadaan.',
      ],
      check: 'Sebelum menjawab, ucapkan dalam hati: “Subject-nya apa? Verb utamanya apa?” — jika salah satunya kosong, itulah yang dicari.',
    },
    // 2 ─────────────────────────────────────────────
    {
      id: 'connectors',
      title: 'Konjungsi & penghubung klausa',
      duration: '10 menit',
      level: 'Dasar',
      objective: 'Setelah materi ini kamu bisa memilih connector yang benar berdasarkan apa yang mengikutinya (klausa atau frasa) dan hubungan maknanya.',
      intro: 'ETS suka menguji pasangan yang artinya mirip tetapi tata bahasanya berbeda, seperti because dan because of, atau although dan despite. Kuncinya bukan hafal arti, melainkan melihat apakah setelahnya ada S + V atau hanya noun phrase.',
      questionTypes: ['Structure', 'Written Expression'],
      sections: [
        {
          heading: 'Klausa vs frasa: aturan paling penting',
          body: [
            'Subordinating conjunction (because, although, when, while, after, since, if) diikuti klausa lengkap (S + V). Preposisi (because of, due to, despite, in spite of, during) diikuti noun phrase atau V-ing, tanpa verb terkonjugasi.',
          ],
          formula: 'because / although + S + V   |   because of / due to / despite / in spite of + noun phrase',
          examples: [
            { wrong: 'The flight was delayed because of the runway was icy.', right: 'The flight was delayed because the runway was icy.', note: 'Setelahnya ada S + V (the runway was), jadi pakai “because”.' },
            { wrong: 'Although its small size, the shrew eats twice its body weight daily.', right: 'Despite its small size, the shrew eats twice its body weight daily.', note: '“its small size” hanya noun phrase → pakai preposisi “despite”.' },
          ],
        },
        {
          heading: 'Coordinating conjunction: and, but, or, so, yet',
          body: [
            'Kelompok ini menghubungkan dua klausa setara, biasanya dengan koma di depannya: S + V, so S + V. Perhatikan maknanya: so = akibat, but/yet = kontras, and = tambahan, or = pilihan.',
            'Jangan menggabungkan dua connector untuk satu hubungan (Although …, but …) — dalam bahasa Inggris itu dobel dan salah.',
          ],
          examples: [
            { wrong: 'Although copper is soft, but it conducts electricity very well.', right: 'Although copper is soft, it conducts electricity very well.', note: 'Satu hubungan kontras cukup satu connector.' },
            { text: 'Ice is less dense than liquid water, so lakes freeze from the top down.', note: '“so” menunjukkan akibat dan diikuti klausa lengkap.' },
          ],
        },
        {
          heading: 'Hitung klausa dan connector',
          body: [
            'Rumus cepat: jumlah connector = jumlah klausa − 1. Dua klausa tanpa connector adalah comma splice; satu klausa dengan connector menjadi fragment.',
            'Connector waktu (when, while, after, before, until, as soon as) juga butuh klausa. Bentuk singkatnya (while studying, after finishing) hanya boleh jika subject-nya sama dengan klausa utama.',
          ],
          points: [
            'Dua klausa + 0 connector → kurang connector.',
            'Satu klausa + 1 connector di depan → kalimat menggantung (fragment).',
            'Makna: because/since (sebab), although/even though (kontras), so (akibat), when/while (waktu).',
          ],
          examples: [
            { wrong: 'Bats hunt at night, they use echolocation to find insects.', right: 'Bats hunt at night, and they use echolocation to find insects.', note: 'Dua klausa butuh satu connector.' },
          ],
        },
      ],
      strategy: [
        'Lihat bagian setelah titik kosong: ada S + V atau hanya noun phrase?',
        'Klausa → pilih conjunction; noun phrase → pilih preposisi.',
        'Tentukan hubungan makna: sebab, akibat, kontras, atau waktu.',
        'Hitung klausa dan connector; buang pilihan yang membuat jumlahnya tidak seimbang.',
        'Waspadai connector ganda (although…but, because…so).',
      ],
      traps: [
        '“because of / due to” di depan klausa lengkap.',
        '“although” di depan noun phrase saja.',
        'Pilihan yang maknanya terbalik (despite untuk hubungan sebab).',
        'Dua connector untuk satu hubungan dalam satu kalimat.',
      ],
      check: 'Tutup connector-nya, lalu lihat kata sesudahnya: kalau ada verb terkonjugasi, pakai conjunction; kalau tidak, pakai preposisi.',
    },
    // 3 ─────────────────────────────────────────────
    {
      id: 'noun-clauses',
      title: 'Noun clause',
      duration: '12 menit',
      level: 'Menengah',
      objective: 'Setelah materi ini kamu bisa memakai that, what, whether, dan how dengan benar saat noun clause berfungsi sebagai subject atau object.',
      intro: 'Noun clause adalah klausa yang menempati posisi noun. Di TOEFL ITP pola ini sering muncul di awal kalimat (“That … is …”, “What … is …”) dan setelah verb seperti believe, show, suggest. Kesalahan favorit ETS adalah tertukarnya “that” dan “what”.',
      questionTypes: ['Structure', 'Written Expression'],
      sections: [
        {
          heading: 'Noun clause sebagai subject',
          body: [
            'Jika sebuah klausa menjadi subject, kalimat akan memiliki dua verb: satu di dalam noun clause dan satu verb utama. Ini wajar, karena connector noun clause (that/what/whether/how) menghubungkan keduanya.',
          ],
          formula: 'That/What/Whether/How + S + V  +  Verb utama …',
          examples: [
            { text: 'That bees can recognize human faces surprised many researchers.', note: 'Noun clause “That bees can recognize human faces” adalah subject; verb utama “surprised”.' },
            { wrong: 'Bees can recognize human faces surprised many researchers.', right: 'That bees can recognize human faces surprised many researchers.', note: 'Tanpa “That”, kalimat punya dua verb tanpa connector.' },
          ],
        },
        {
          heading: 'That vs what',
          body: [
            '“That” hanya penghubung; ia tidak punya peran di dalam klausa, sehingga klausa setelahnya sudah lengkap (S + V + object). “What” sendiri berperan sebagai subject atau object di dalam klausa (artinya “hal yang”), sehingga klausa setelahnya kekurangan satu unsur.',
          ],
          formula: 'that + klausa lengkap   |   what + klausa yang “bolong” (tanpa subject/object)',
          examples: [
            { wrong: 'Researchers found what the ice sheet is melting faster than expected.', right: 'Researchers found that the ice sheet is melting faster than expected.', note: 'Klausa setelahnya sudah lengkap, jadi pakai “that”.' },
            { wrong: 'That surprised the explorers was the size of the cave.', right: 'What surprised the explorers was the size of the cave.', note: '“surprised” butuh subject di dalam klausa → “What”.' },
          ],
        },
        {
          heading: 'Whether, if, dan question words',
          body: [
            'Whether/if berarti “apakah”. Question word (how, why, when, where, who) juga bisa membuka noun clause, tetapi urutannya tetap S + V seperti pernyataan — bukan urutan pertanyaan.',
          ],
          examples: [
            { wrong: 'Scientists do not know why do some birds migrate at night.', right: 'Scientists do not know why some birds migrate at night.', note: 'Di dalam noun clause tidak ada inversi (do/does).' },
          ],
        },
        {
          heading: 'Pola “which means that …”',
          body: [
            'Ungkapan “, which means that + S + V” sering dipakai untuk menyimpulkan. Setelah “that”, subject cukup muncul satu kali. Jangan menambah pronoun yang mengulang subject relative clause di dalamnya.',
          ],
          examples: [
            { wrong: 'Owls have soft feathers, which means that birds that hunt at night they fly silently.', right: 'Owls have soft feathers, which means that they fly silently.', note: 'Subject cukup satu; jangan menumpuk “birds… they”.' },
          ],
        },
      ],
      strategy: [
        'Jika titik kosong di awal kalimat dan ada dua verb, curigai noun clause sebagai subject.',
        'Cek klausa setelah titik kosong: lengkap → that; bolong → what.',
        'Setelah how/why/where, pastikan urutannya S + V (bukan do/does + S).',
        'Untuk makna “apakah”, pilih whether/if.',
        'Pastikan noun clause sebagai subject diikuti verb tunggal (singular).',
      ],
      traps: [
        '“what” di depan klausa yang sudah lengkap (seharusnya that).',
        '“that” di depan klausa yang kehilangan subject/object (seharusnya what).',
        'Urutan pertanyaan di dalam noun clause (how does it work).',
        '“It” atau “The fact” yang menambah subject ganda.',
      ],
      check: 'Tanya: apakah klausa setelah connector sudah lengkap? Lengkap = that, bolong = what.',
    },
    // 4 ─────────────────────────────────────────────
    {
      id: 'relative-clauses',
      title: 'Adjective clause (relative clause)',
      duration: '12 menit',
      level: 'Menengah',
      objective: 'Setelah materi ini kamu bisa memilih relative pronoun yang tepat dan menghindari subject ganda di dalam adjective clause.',
      intro: 'Adjective clause menjelaskan noun di depannya. TOEFL ITP sering menguji pilihan who/which/that/whose/where, serta kesalahan menambahkan pronoun ekstra seperti “who they”. Pola ini muncul di Structure maupun Written Expression.',
      questionTypes: ['Structure', 'Written Expression'],
      sections: [
        {
          heading: 'Memilih relative pronoun',
          body: [
            'Pilih berdasarkan noun yang dijelaskan dan perannya di dalam klausa. who untuk orang, which untuk benda/hewan, that untuk keduanya (tidak dipakai setelah koma), whose untuk kepemilikan, where untuk tempat (diikuti klausa lengkap).',
          ],
          formula: 'noun + who/which/that + V …   |   noun + whose + noun + V …   |   place + where + S + V',
          points: [
            'who/which/that sebagai subject: langsung diikuti verb.',
            'whose selalu diikuti noun (whose roots, whose author).',
            'where diikuti klausa lengkap; which tetap butuh preposisi (in which).',
          ],
          examples: [
            { wrong: 'The scientist which discovered insulin was Canadian.', right: 'The scientist who discovered insulin was Canadian.', note: 'Untuk orang gunakan who.' },
            { text: 'The baobab is a tree whose trunk can store thousands of liters of water.', note: '“whose trunk” = batang miliknya.' },
          ],
        },
        {
          heading: 'Jangan mengulang subject atau object',
          body: [
            'Relative pronoun sudah menggantikan noun. Jadi di dalam klausa tidak boleh ada pronoun lain yang menunjuk noun yang sama. Ini salah satu error paling sering di Written Expression.',
          ],
          examples: [
            { wrong: 'Farmers who they grow rice need large amounts of water.', right: 'Farmers who grow rice need large amounts of water.', note: '“they” mengulang “who”.' },
            { wrong: 'The bridge that engineers designed it in 1930 still stands.', right: 'The bridge that engineers designed in 1930 still stands.', note: '“it” mengulang “that” sebagai object.' },
          ],
        },
        {
          heading: '“What” bukan relative pronoun',
          body: [
            '“What” tidak bisa dipakai setelah noun. Setelah noun, gunakan that/which/who. “What” hanya membuka noun clause (lihat materi sebelumnya).',
          ],
          examples: [
            { wrong: 'This is the theory what explains continental drift.', right: 'This is the theory that explains continental drift.', note: 'Setelah noun “the theory” gunakan that/which.' },
          ],
        },
        {
          heading: 'Relative clause tidak mengganti verb utama',
          body: [
            'Kalau titik kosong berada setelah subject dan kalimat belum punya verb utama, jangan pilih opsi berawalan who/which/that — itu akan membuat seluruh sisa kalimat menjadi keterangan dan kalimat kehilangan verb.',
            'Sebaliknya, jika kalimat utama sudah lengkap dan titik kosong berada tepat setelah sebuah noun, opsi relative clause (who/which/that + verb) biasanya jawabannya. Bandingkan juga relative clause dengan koma (non-defining, memberi info tambahan) dan tanpa koma (defining, membatasi noun mana yang dimaksud).',
          ],
          examples: [
            { wrong: 'The engineer who designed the suspension bridge in 1883.', right: 'The engineer who designed the suspension bridge in 1883 relied on steel cables.', note: 'Relative clause hanya menerangkan; kalimat tetap butuh verb utama (relied).' },
            { text: 'The Danube, which flows through ten countries, empties into the Black Sea.', note: 'Info tambahan dengan koma memakai which, bukan that.' },
          ],
        },
      ],
      strategy: [
        'Lihat noun tepat sebelum titik kosong: orang, benda, atau tempat?',
        'Cek peran pronoun: subject (langsung verb), object (diikuti S + V), atau kepemilikan (diikuti noun).',
        'Setelah koma, hindari “that”.',
        'Pastikan tidak ada pronoun tambahan di dalam klausa.',
        'Cek ulang kalimat utama masih punya verb utama.',
      ],
      traps: [
        '“what” dipakai setelah noun.',
        'Pronoun ganda: who they, which it.',
        '“which” untuk orang atau “who” untuk benda.',
        '“where” diikuti klausa yang tidak lengkap, atau “which” tanpa preposisi untuk tempat.',
      ],
      check: 'Setelah relative pronoun, bacalah klausanya: jika ada he/she/it/they yang menunjuk noun yang sama, itu error.',
    },
    // 5 ─────────────────────────────────────────────
    {
      id: 'reduced-modifiers',
      title: 'Participle phrase & appositive',
      duration: '12 menit',
      level: 'Lanjut',
      objective: 'Setelah materi ini kamu bisa membedakan V-ing dan V3 sebagai modifier, memakai reduced relative clause dan appositive, serta menghindari dangling modifier.',
      intro: 'Kalimat akademik TOEFL sering dipadatkan: relative clause dipotong menjadi frasa V-ing atau V3, dan keterangan tentang noun ditulis sebagai appositive di antara koma. ETS menguji apakah kamu tahu kapan memakai bentuk aktif (V-ing) atau pasif (V3), dan apakah frasa itu menempel pada subject yang benar.',
      questionTypes: ['Structure', 'Written Expression'],
      sections: [
        {
          heading: 'Reduced relative clause',
          body: [
            'Relative clause dengan be atau verb aktif bisa dipendekkan: buang who/which/that (dan be). Hasilnya V-ing jika makna aktif, V3 jika makna pasif.',
          ],
          formula: 'noun + (which is) V3 + by …  → pasif   |   noun + (which) V-ing …  → aktif',
          examples: [
            { text: 'The paintings displayed in the gallery date from the 1600s.', note: '= which are displayed (pasif) → V3.' },
            { wrong: 'Animals lived in caves often lack pigment.', right: 'Animals living in caves often lack pigment.', note: 'Hewan yang (aktif) tinggal → V-ing; “lived” terbaca sebagai verb utama ganda.' },
          ],
        },
        {
          heading: 'Participle phrase di awal kalimat',
          body: [
            'Frasa V-ing atau V3 di awal kalimat diikuti koma, lalu subject utama. Subject itulah yang melakukan (V-ing) atau dikenai (V3) aksi dalam frasa.',
          ],
          formula: 'V-ing … , S + V   (S melakukan)   |   V3 … , S + V   (S dikenai)',
          examples: [
            { wrong: 'Discovering in 1922, the tomb of Tutankhamun contained thousands of objects.', right: 'Discovered in 1922, the tomb of Tutankhamun contained thousands of objects.', note: 'Makam itu ditemukan (pasif) → V3.' },
            { text: 'Rising nearly 6,000 meters, Kilimanjaro is the highest peak in Africa.', note: 'Kilimanjaro yang menjulang (aktif) → V-ing.' },
          ],
        },
        {
          heading: 'Dangling modifier',
          body: [
            'Kalau subject setelah koma bukan pelaku aksi dalam frasa, modifier-nya “menggantung” dan kalimat salah logika. Di soal Structure, pilih opsi yang menempatkan pelaku yang tepat langsung setelah koma.',
          ],
          examples: [
            { wrong: 'Using a microscope, tiny organisms were observed by Leeuwenhoek.', right: 'Using a microscope, Leeuwenhoek observed tiny organisms.', note: 'Yang memakai mikroskop adalah Leeuwenhoek, jadi dia harus menjadi subject.' },
          ],
        },
        {
          heading: 'Appositive',
          body: [
            'Appositive adalah noun phrase yang menamai ulang noun di sebelahnya, biasanya diapit koma. Appositive tidak punya verb dan tidak diawali pronoun seperti he/she/it.',
            'Appositive juga bisa muncul di awal kalimat (“A skilled navigator, Magellan led …”). Di soal Structure, jika titik kosong diapit koma setelah sebuah nama dan kalimat sudah punya verb utama, cari opsi yang berupa noun phrase murni — biasanya diawali a/an/the atau langsung noun.',
          ],
          formula: 'Noun, (a/an/the) noun phrase, + Verb utama',
          examples: [
            { wrong: 'Ada Lovelace, she was a mathematician, wrote the first computer algorithm.', right: 'Ada Lovelace, a mathematician, wrote the first computer algorithm.', note: 'Appositive tidak memakai “she was”.' },
          ],
        },
      ],
      strategy: [
        'Temukan noun yang diterangkan frasa; tanya: dia pelaku atau penerima aksi?',
        'Pelaku → V-ing; penerima (ada “by …” atau makna “di-”) → V3.',
        'Jika frasa di awal, pastikan subject setelah koma adalah pelaku yang logis.',
        'Untuk appositive, pilih noun phrase tanpa verb.',
        'Cek bahwa kalimat masih punya satu verb utama.',
      ],
      traps: [
        'V-ing dipakai untuk makna pasif (locating vs located).',
        'Appositive yang diberi “was” atau “he/she is”.',
        'Opsi “It was …” atau “who …” yang membuat verb utama ganda atau hilang.',
        'Dangling modifier: subject setelah koma bukan pelaku.',
      ],
      check: 'Ubah frasa kembali menjadi “which is …” atau “which …s”: jika butuh “is + V3”, pakai V3; jika verb aktif, pakai V-ing.',
    },
    // 6 ─────────────────────────────────────────────
    {
      id: 'subject-verb-agreement',
      title: 'Kesesuaian subjek–kata kerja',
      duration: '10 menit',
      level: 'Menengah',
      objective: 'Setelah materi ini kamu bisa menemukan subject sebenarnya dan memilih verb singular atau plural yang sesuai, bahkan dalam kalimat panjang atau inversi.',
      intro: 'Agreement adalah error favorit Written Expression karena mudah disembunyikan: ETS menaruh frasa panjang di antara subject dan verb sehingga kita terkecoh oleh noun yang paling dekat.',
      questionTypes: ['Written Expression', 'Structure'],
      sections: [
        {
          heading: 'Temukan subject sebenarnya',
          body: [
            'Frasa preposisi (of…, in…, with…, along with…) dan relative clause tidak memengaruhi verb. Coret frasa itu, lalu cocokkan verb dengan noun inti.',
          ],
          formula: 'Noun inti + [of/in/with + noun lain] + verb sesuai noun inti',
          examples: [
            { wrong: 'The roots of the mangrove tree filters salt from seawater.', right: 'The roots of the mangrove tree filter salt from seawater.', note: 'Subject = “roots” (plural); “tree” hanya bagian frasa of.' },
            { wrong: 'The quality of the photographs taken by the probes are excellent.', right: 'The quality of the photographs taken by the probes is excellent.', note: 'Subject = “quality” (singular).' },
          ],
        },
        {
          heading: 'Kata-kata yang selalu singular',
          body: [
            'Each, every, one of + plural noun, either/neither (sendirian), everyone, something, the number of, serta noun clause atau gerund sebagai subject → verb singular. Sebaliknya, “a number of” berarti “banyak” → plural.',
            'Untuk subject gabungan: “A and B” → plural. “Either A or B” dan “neither A nor B” → verb mengikuti noun yang paling dekat. Frasa “along with”, “as well as”, “together with” tidak mengubah jumlah subject inti.',
          ],
          examples: [
            { wrong: 'The captain, along with his crew, were rescued after the storm.', right: 'The captain, along with his crew, was rescued after the storm.', note: '“along with his crew” hanya sisipan; subject inti “the captain” singular.' },
            { wrong: 'Measuring the depth of oceans require special sonar equipment.', right: 'Measuring the depth of oceans requires special sonar equipment.', note: 'Gerund sebagai subject → singular.' },
          ],
          points: [
            'One of the oldest cities is … (bukan are).',
            'The number of visitors has grown / A number of visitors have arrived.',
            'Collective noun (team, committee, population, family) biasanya singular dalam bahasa Inggris Amerika.',
            'Studying fossils requires patience. (gerund = singular)',
          ],
        },
        {
          heading: 'There is/are dan kalimat inversi',
          body: [
            'Dalam pola there + be dan inversi setelah keterangan tempat (“On the hill stands a castle”), subject berada setelah verb. Lihat ke depan untuk menemukan noun yang menentukan bentuk verb.',
          ],
          formula: 'There + is/was + singular  |  There + are/were + plural  |  Place phrase + V + Subject',
          examples: [
            { wrong: 'There is several reasons why dinosaurs became extinct.', right: 'There are several reasons why dinosaurs became extinct.', note: 'Subject = “reasons” (plural).' },
            { text: 'Beneath the city lie miles of ancient tunnels.', note: 'Inversi: subject “miles” plural → lie.' },
          ],
        },
      ],
      strategy: [
        'Setiap kali melihat verb yang di-underline, cari subject-nya dulu.',
        'Coret frasa preposisi dan klausa sisipan.',
        'Waspadai kata pemicu singular: each, every, one of, the number of.',
        'Di there is/are dan inversi, lihat noun setelah verb.',
        'Cek juga pronoun (it/they, its/their) yang harus cocok dengan noun yang dirujuk.',
      ],
      traps: [
        'Noun terdekat dengan verb berbeda jumlah dengan subject inti.',
        '“The number of” dipasangkan dengan verb plural.',
        '“There is” diikuti noun plural.',
        'Verb di relative clause harus cocok dengan noun yang diterangkan, bukan subject kalimat.',
      ],
      check: 'Bacakan hanya “subject inti + verb” (mis. “the roots … filter”); telingamu akan langsung mendengar kalau tidak cocok.',
    },
    // 7 ─────────────────────────────────────────────
    {
      id: 'verb-forms',
      title: 'Bentuk kata kerja & passive',
      duration: '12 menit',
      level: 'Menengah',
      objective: 'Setelah materi ini kamu bisa memilih bentuk verb yang benar setelah to, modal, have, dan be, serta membedakan kalimat aktif dan pasif.',
      intro: 'Banyak soal Written Expression hanya mengubah satu bentuk verb: “to studying”, “has grow”, “can designing”. Kalau kamu hafal pasangan “kata pemicu + bentuk verb”, soal-soal ini menjadi poin cepat.',
      questionTypes: ['Written Expression', 'Structure'],
      sections: [
        {
          heading: 'Pasangan kata pemicu + bentuk verb',
          body: [
            'Setiap auxiliary menuntut bentuk tertentu. Ini aturan mekanis yang tidak ada pengecualian dalam soal TOEFL.',
          ],
          formula: 'to + V1  |  modal (can, will, must, should, may) + V1  |  have/has/had + V3  |  be + V-ing (progresif)  |  be + V3 (pasif)',
          examples: [
            { wrong: 'Engineers must testing the dam before it opens.', right: 'Engineers must test the dam before it opens.', note: 'Modal + V1.' },
            { wrong: 'The river has carve a deep valley over millions of years.', right: 'The river has carved a deep valley over millions of years.', note: 'have/has + V3.' },
          ],
        },
        {
          heading: 'Aktif atau pasif?',
          body: [
            'Gunakan pasif jika subject menerima aksi. Tanda pasif: ada “by + pelaku”, atau tidak ada object setelah verb transitif. Sebaliknya, kalau setelah verb ada object, kalimat biasanya aktif.',
            'Perhatikan juga verb intransitif seperti occur, happen, arise, exist, dan appear: verb ini tidak pernah dipasifkan (“was occurred” selalu salah). Dalam Structure, tanya dulu “siapa melakukan apa?” sebelum melihat opsi; jawaban yang aktif/pasifnya terbalik hampir selalu muncul sebagai distractor.',
          ],
          formula: 'Pasif = be (sesuai tense) + V3 (+ by …)',
          examples: [
            { wrong: 'The Great Wall built over many centuries.', right: 'The Great Wall was built over many centuries.', note: 'Tembok tidak membangun; ia dibangun → pasif.' },
            { wrong: 'Wolves were hunted deer in packs.', right: 'Wolves hunted deer in packs.', note: 'Ada object “deer” dan serigala adalah pelaku → aktif.' },
          ],
        },
        {
          heading: 'Tense dan keterangan waktu',
          body: [
            'Keterangan waktu menentukan tense. Tahun di masa lalu (in 1850, ago) → simple past. Since/for + periode hingga sekarang → present perfect. “By + waktu lampau” atau peristiwa sebelum peristiwa lampau lain → past perfect.',
          ],
          points: [
            'In 1492 / two centuries ago → V2 (simple past).',
            'Since 1990 / for decades (sampai sekarang) → has/have + V3.',
            'By 1900, … had + V3.',
          ],
          examples: [
            { wrong: 'Marco Polo has traveled to China in the thirteenth century.', right: 'Marco Polo traveled to China in the thirteenth century.', note: 'Waktu lampau yang spesifik → simple past.' },
          ],
        },
      ],
      strategy: [
        'Lihat kata tepat sebelum verb: to, modal, have, atau be?',
        'Terapkan pasangan bentuknya secara mekanis.',
        'Tentukan apakah subject pelaku atau penerima aksi.',
        'Cari keterangan waktu untuk memastikan tense.',
        'Di Structure, buang opsi yang membuat verb ganda atau tanpa auxiliary.',
      ],
      traps: [
        'to + V-ing (kecuali preposisi “to” seperti look forward to, be used to).',
        'have + V1 atau V2 (has grow, have went).',
        'V3 tanpa be sebagai verb utama pasif.',
        'Present perfect dengan tahun lampau yang spesifik.',
      ],
      check: 'Lingkari kata sebelum verb yang di-underline; 90% kesalahan bentuk verb ketahuan dari kata itu saja.',
    },
    // 8 ─────────────────────────────────────────────
    {
      id: 'word-forms',
      title: 'Bentuk kata & urutan kata',
      duration: '10 menit',
      level: 'Menengah',
      objective: 'Setelah materi ini kamu bisa mengenali noun, adjective, adverb, dan verb dari akhirannya serta menempatkannya pada posisi yang benar.',
      intro: 'Word form adalah kategori error terbanyak di Written Expression. ETS mengganti satu kata dengan saudara katanya (beauty → beautiful → beautifully) atau menukar urutan kata. Kuncinya: lihat posisi kata, lalu tentukan jenis kata yang dibutuhkan.',
      questionTypes: ['Written Expression', 'Structure'],
      sections: [
        {
          heading: 'Kenali jenis kata dari akhirannya',
          body: [
            'Akhiran memberi petunjuk kuat tentang jenis kata. Hafalkan pola umumnya agar bisa menilai dalam hitungan detik.',
            'Hati-hati dengan pengecualian: beberapa kata berakhiran -ly justru adjective (friendly, lonely, costly, early), dan beberapa adverb tidak berakhiran -ly (fast, hard, well). “Hardly” bukan adverb dari “hard”; artinya “hampir tidak”.',
          ],
          points: [
            'Noun: -tion, -ment, -ness, -ity, -ance/-ence, -ism, -er/-or (development, darkness, density).',
            'Adjective: -ful, -ous, -ive, -al, -ic, -able, -less, -ent/-ant (powerful, dangerous, active, natural).',
            'Adverb: biasanya adjective + -ly (rapidly, extremely).',
            'Verb: -ize, -ify, -en (organize, simplify, widen).',
          ],
        },
        {
          heading: 'Posisi menentukan jenis kata',
          body: [
            'Sebelum noun → adjective. Setelah a/an/the atau adjective → noun. Sebelum adjective, adverb lain, atau verb → adverb. Setelah linking verb (be, seem, become) → adjective.',
          ],
          formula: 'adverb + adjective + noun   |   verb + adverb   |   be/seem/become + adjective',
          examples: [
            { wrong: 'Copper is an extreme useful metal for wiring.', right: 'Copper is an extremely useful metal for wiring.', note: 'Yang menerangkan adjective “useful” adalah adverb.' },
            { wrong: 'The desert has a variety of beauty landscapes.', right: 'The desert has a variety of beautiful landscapes.', note: 'Sebelum noun “landscapes” perlu adjective.' },
            { wrong: 'Hummingbirds move their wings very rapid.', right: 'Hummingbirds move their wings very rapidly.', note: 'Menerangkan verb “move” → adverb.' },
          ],
        },
        {
          heading: 'Urutan kata yang sering diuji',
          body: [
            'Adjective selalu sebelum noun dalam bahasa Inggris (large groups, bukan groups large). “Enough” setelah adjective tetapi sebelum noun (warm enough / enough food). “Too” dan “very” langsung di depan adjective/adverb tanpa “much”.',
          ],
          examples: [
            { wrong: 'The cave is too much dark for plants to grow.', right: 'The cave is too dark for plants to grow.', note: 'Tidak ada pola “too much + adjective”.' },
            { wrong: 'The water is not enough warm for coral.', right: 'The water is not warm enough for coral.', note: 'enough setelah adjective.' },
            { text: 'Such a large telescope / so large a telescope / a telescope so large that …', note: 'Pola such a + adj + noun dan so + adj.' },
          ],
        },
      ],
      strategy: [
        'Untuk kata yang di-underline, tanya: posisinya membutuhkan jenis kata apa?',
        'Bandingkan dengan akhiran kata tersebut.',
        'Cek pasangan adverb–adjective (extremely high, bukan extreme high).',
        'Cek urutan: adjective sebelum noun, enough setelah adjective.',
        'Hapus “much” dari “too much + adjective”.',
      ],
      traps: [
        'Noun dipakai di posisi adjective (color rocks → colorful rocks).',
        'Adjective menerangkan adjective lain (remarkable fast → remarkably fast).',
        'Urutan terbalik: noun + adjective (groups large).',
        '“too much far”, “very much tall”.',
      ],
      check: 'Tutup kata yang di-underline dan tanyakan “di sini butuh noun, adjective, atau adverb?” sebelum melihat bentuk aslinya.',
    },
    // 9 ─────────────────────────────────────────────
    {
      id: 'parallel-comparison',
      title: 'Paralelisme & perbandingan',
      duration: '12 menit',
      level: 'Lanjut',
      objective: 'Setelah materi ini kamu bisa menjaga bentuk setara dalam daftar dan pasangan konjungsi, serta membentuk perbandingan dengan benar.',
      intro: 'Kalimat akademik sering berisi daftar (A, B, and C) dan perbandingan. ETS menguji apakah ketiga unsur daftar punya bentuk yang sama, dan apakah bentuk comparative/superlative serta pola as…as dan the same as dipakai dengan tepat.',
      questionTypes: ['Written Expression', 'Structure'],
      sections: [
        {
          heading: 'Struktur paralel',
          body: [
            'Unsur yang dihubungkan and, or, but, serta pasangan both…and, either…or, neither…nor, not only…but also harus berbentuk sama: noun dengan noun, adjective dengan adjective, verb dengan verb (tense sama), to V dengan to V.',
          ],
          formula: 'X, Y, and Z (bentuk sama)  |  both X and Y  |  either X or Y  |  not only X but also Y',
          examples: [
            { wrong: 'The Arctic fox is small, quick, and has intelligence.', right: 'The Arctic fox is small, quick, and intelligent.', note: 'Tiga adjective sejajar.' },
            { wrong: 'Volcanoes can both destroy forests and creation of new land.', right: 'Volcanoes can both destroy forests and create new land.', note: 'destroy … and create (verb + verb).' },
            { wrong: 'Visitors come not only to swim but also for hiking.', right: 'Visitors come not only to swim but also to hike.', note: 'to V … to V.' },
          ],
        },
        {
          heading: 'Comparative dan superlative',
          body: [
            'Adjective pendek (1 suku kata, atau 2 suku kata berakhiran -y) → -er/-est. Adjective panjang → more/most. Jangan menggabungkan keduanya (more larger) dan jangan memakai most + adjective pendek (most big).',
            'Bentuk tidak beraturan perlu dihafal: good → better → best, bad → worse → worst, far → farther/further → farthest. Superlative biasanya didahului “the” dan sering diikuti “in/of + kelompok”; comparative selalu berpasangan dengan “than”. Pola “the + comparative …, the + comparative …” (The higher you climb, the colder it gets) juga sering muncul.',
          ],
          formula: 'adj-er + than  |  more + adj + than  |  the + adj-est / the most + adj',
          examples: [
            { wrong: 'Mercury is more closer to the Sun than Venus.', right: 'Mercury is closer to the Sun than Venus.', note: 'Comparative ganda.' },
            { wrong: 'The Pacific is the most deep ocean on Earth.', right: 'The Pacific is the deepest ocean on Earth.', note: 'Adjective pendek memakai -est.' },
          ],
        },
        {
          heading: 'Pola perbandingan lain',
          body: [
            'as + adj + as (sama dengan), the same + (noun) + as, similar to, different from, like/unlike + noun. Untuk menghindari pengulangan verb, gunakan auxiliary: “…, as do whales” atau “just as whales do”. Bandingkan hal yang setara dengan “that of / those of”.',
          ],
          examples: [
            { wrong: 'The climate of Peru is different than Chile.', right: 'The climate of Peru is different from that of Chile.', note: 'different from + bandingkan iklim dengan iklim (that of).' },
            { text: 'Penguins, like most birds, lay eggs, as do platypuses.', note: '“as do” menggantikan “lay eggs” tanpa mengulang verb.' },
          ],
        },
      ],
      strategy: [
        'Saat melihat and/or/but, cek bentuk semua unsur yang dihubungkan.',
        'Pada pasangan both/either/neither/not only, pastikan pasangannya benar (both…and, bukan both…or).',
        'Cari “than”: pastikan ada comparative (-er/more), tidak ganda.',
        'Cari “as … as” dan “the same … as”: jangan diganti like/than.',
        'Pastikan yang dibandingkan setara (that of / those of).',
      ],
      traps: [
        'Satu unsur daftar berubah jenis kata (noun di antara verb).',
        'more + -er atau most + -est.',
        'Pasangan konjungsi salah: either…nor, not only…and.',
        '“the same like”, “different than”, “as same as”.',
      ],
      check: 'Jajarkan unsur-unsur daftar secara vertikal di kepala; yang “bentuknya beda sendiri” adalah error-nya.',
    },
    // 10 ─────────────────────────────────────────────
    {
      id: 'nouns-articles-prepositions',
      title: 'Kata benda, artikel & preposisi',
      duration: '12 menit',
      level: 'Menengah',
      objective: 'Setelah materi ini kamu bisa memakai bentuk singular/plural, artikel, determiner, dan preposisi kolokasi yang benar.',
      intro: 'Bahasa Indonesia tidak menandai jamak secara wajib dan tidak punya artikel, jadi bagian ini sering menjadi titik lemah. Di Written Expression, ETS menyelipkan error kecil seperti “several kind”, “an animals”, atau “consist from”.',
      questionTypes: ['Written Expression', 'Structure'],
      sections: [
        {
          heading: 'Countable vs uncountable',
          body: [
            'Countable noun punya bentuk plural (a tree, trees). Uncountable noun tidak berbentuk plural dan tidak memakai a/an (water, information, equipment, research, evidence, knowledge).',
          ],
          points: [
            'many/few/several/a number of + plural countable.',
            'much/little/an amount of + uncountable.',
            'some/a lot of/most + keduanya.',
          ],
          examples: [
            { wrong: 'The expedition collected many informations about glaciers.', right: 'The expedition collected much information about glaciers.', note: 'information uncountable.' },
          ],
        },
        {
          heading: 'Jumlah: thousands of, several, one of',
          body: [
            'Angka spesifik memakai bentuk tunggal tanpa of (three thousand birds). Jumlah tak tentu memakai bentuk plural + of (thousands of birds, millions of years). Setelah several, many, various, a few, both, one of the → noun plural.',
          ],
          formula: 'two hundred + plural noun  |  hundreds/thousands/millions of + plural noun  |  one of the + plural noun',
          examples: [
            { wrong: 'Thousand of meteors are visible during the shower.', right: 'Thousands of meteors are visible during the shower.', note: 'Tanpa angka spesifik → thousands of.' },
            { wrong: 'Several type of clouds bring rain.', right: 'Several types of clouds bring rain.', note: 'several + plural.' },
          ],
        },
        {
          heading: 'Artikel a, an, the',
          body: [
            'a/an hanya untuk singular countable noun: a sebelum bunyi konsonan, an sebelum bunyi vokal (an hour, a university). The untuk sesuatu yang spesifik, unik, atau superlatif. Tidak ada a/an sebelum plural atau uncountable.',
            'Singular countable noun tidak boleh berdiri sendiri tanpa determiner (a, the, this, its, dll.). Jadi “Telescope was invented in 1608” salah; yang benar “The telescope was invented in 1608.” Sebaliknya, noun plural atau uncountable yang bermakna umum tidak memakai “the” (Whales are mammals).',
          ],
          examples: [
            { wrong: 'Owls have an excellent eyesight and a sharp claws.', right: 'Owls have excellent eyesight and sharp claws.', note: 'eyesight uncountable; claws plural.' },
          ],
        },
        {
          heading: 'Preposisi kolokasi',
          body: [
            'Beberapa verb/adjective selalu berpasangan dengan preposisi tertentu. Hafalkan yang paling sering muncul.',
          ],
          points: [
            'consist of, depend on, rely on, result in, result from, contribute to, belong to, differ from.',
            'similar to, different from, interested in, capable of, responsible for, rich in, aware of, famous for.',
            'in + tahun/bulan/abad, on + tanggal/hari, at + jam.',
          ],
          examples: [
            { wrong: 'The diet of pandas consists from bamboo almost entirely.', right: 'The diet of pandas consists almost entirely of bamboo.', note: 'consist of.' },
          ],
        },
      ],
      strategy: [
        'Lihat determiner (a, several, many, much, one of) lalu cek bentuk noun-nya.',
        'Bedakan angka spesifik vs jumlah tak tentu (two thousand vs thousands of).',
        'Cek a/an: noun harus singular countable; perhatikan bunyi awal.',
        'Untuk preposisi yang di-underline, ingat kolokasi verb/adjective di depannya.',
        'Uncountable noun tidak pernah berakhiran -s.',
      ],
      traps: [
        'several/many + noun singular.',
        '“thousand of” atau “two thousands”.',
        'a/an di depan noun plural atau uncountable.',
        'Preposisi yang “terdengar benar” dalam bahasa Indonesia (consist from, depend of).',
      ],
      check: 'Setiap noun yang di-underline: tanya “berapa?” — lalu cocokkan dengan determiner dan verb-nya.',
    },
    // 11 ─────────────────────────────────────────────
    {
      id: 'error-identification',
      title: 'Strategi Written Expression',
      duration: '15 menit',
      level: 'Lanjut',
      objective: 'Setelah materi ini kamu bisa memeriksa empat bagian yang di-underline secara sistematis dan mengatur waktu agar 40 soal selesai dalam 25 menit.',
      intro: 'Written Expression (soal 16–40) meminta kamu memilih satu dari empat bagian yang di-underline yang harus diperbaiki. Karena hanya satu yang salah, cara tercepat adalah memeriksa setiap bagian dengan checklist yang sama, bukan menebak dari “rasa”.',
      questionTypes: ['Written Expression'],
      sections: [
        {
          heading: 'Baca seluruh kalimat dulu',
          body: [
            'Jangan langsung menilai bagian A. Baca seluruh kalimat untuk menemukan subject, verb utama, dan struktur klausa. Banyak error (agreement, parallel, pronoun) hanya terlihat jika kamu tahu kata yang dirujuk di bagian lain kalimat.',
            'Ingat: bagian yang tidak di-underline selalu benar. Gunakan bagian itu sebagai “jangkar” untuk menilai bagian yang di-underline.',
          ],
        },
        {
          heading: 'Checklist 7 langkah',
          body: [
            'Periksa setiap bagian yang di-underline dengan urutan berikut. Biasanya error ketemu di langkah 1–4.',
          ],
          points: [
            '1. Verb: bentuk setelah to/modal/have/be, tense, aktif/pasif.',
            '2. Agreement: subject inti vs verb; pronoun vs noun yang dirujuk (it/they, its/their).',
            '3. Word form: noun/adjective/adverb sesuai posisi.',
            '4. Parallel & comparison: daftar sejajar, -er/more, as…as.',
            '5. Pronoun & relative pronoun: who/which/that, tidak ada subject ganda.',
            '6. Preposisi: kolokasi (consist of, similar to) dan in/on/at.',
            '7. Noun & artikel: plural setelah several/thousands of, a/an hanya untuk singular.',
          ],
        },
        {
          heading: 'Kata-kata yang hampir selalu benar',
          body: [
            'Nama, angka, dan kata isi yang jelas (noun topik seperti “volcano” atau “bacteria”) jarang menjadi error kecuali ada masalah jumlah. Error lebih sering bersembunyi pada kata kecil: auxiliary, akhiran kata, preposisi, pronoun, dan artikel.',
          ],
          examples: [
            { wrong: 'Tigers are solitary animals, and each tiger defends their own territory.', right: 'Tigers are solitary animals, and each tiger defends its own territory.', note: 'Pronoun harus cocok dengan “each tiger” (singular).' },
            { wrong: 'The lake is too much shallow for large boats.', right: 'The lake is too shallow for large boats.', note: 'Urutan kata/word choice: hapus “much”.' },
          ],
        },
        {
          heading: 'Manajemen waktu 25 menit',
          body: [
            'Section 2 berisi 40 soal dalam 25 menit — rata-rata sekitar 37 detik per soal. Selesaikan Structure (1–15) dalam ±8 menit, sehingga Written Expression mendapat ±17 menit.',
          ],
          points: [
            'Jangan berhenti lebih dari 1 menit di satu soal; tandai dan lanjutkan.',
            'Tidak ada pengurangan nilai untuk jawaban salah — jangan pernah mengosongkan jawaban.',
            'Sisakan 1–2 menit terakhir untuk mengisi semua soal yang tertinggal.',
          ],
        },
      ],
      strategy: [
        'Baca seluruh kalimat, tandai subject dan verb utama.',
        'Periksa bagian yang di-underline satu per satu dengan checklist.',
        'Mulai dari kata kecil: auxiliary, akhiran, preposisi, pronoun, artikel.',
        'Begitu menemukan error yang pasti, langsung pilih dan lanjut.',
        'Kalau ragu, coret bagian yang pasti benar lalu pilih dari sisanya.',
        'Jaga ritme ±37 detik per soal.',
      ],
      traps: [
        'Bagian yang “terdengar aneh” tapi benar secara grammar (kalimat akademik memang panjang).',
        'Error agreement yang subject-nya jauh dari verb.',
        'Pronoun yang merujuk noun di bagian lain kalimat.',
        'Menghabiskan waktu terlalu lama di Structure sehingga Written Expression terburu-buru.',
      ],
      check: 'Kalau sudah 40 detik dan belum ketemu, pilih bagian dengan kata kecil yang paling mencurigakan, tandai, dan lanjut.',
    },
  ],
}

export const structureQuestions = {
  'sentence-patterns': [
    {
      id: 'structure-sentence-patterns-q1',
      format: 'structure',
      prompt: '_____ more than three hundred species of hummingbirds, most of which live in the tropics.',
      options: { A: 'It is', B: 'There being', C: 'There are', D: 'Because there are' },
      correctOption: 'C',
      explanation: 'Kalimat lengkap: “There are more than three hundred species of hummingbirds, most of which live in the tropics.” Kalimat butuh subject + verb utama untuk menyatakan “ada”, yaitu there + are (species plural). “It is” tidak menyatakan keberadaan dan tidak cocok dengan noun plural; “There being” tidak punya verb utama; “Because there are” membuat kalimat hanya berupa anak kalimat tanpa klausa utama.',
    },
    {
      id: 'structure-sentence-patterns-q2',
      format: 'structure',
      prompt: 'The Mississippi River _____ sediment from dozens of states into the Gulf of Mexico.',
      options: { A: 'carrying', B: 'carries', C: 'which carries', D: 'to carry' },
      correctOption: 'B',
      explanation: 'Kalimat lengkap: “The Mississippi River carries sediment …”. Subject sudah ada, yang hilang verb utama. “carries” adalah verb terkonjugasi. “carrying” dan “to carry” bukan verb utama; “which carries” mengubahnya menjadi relative clause sehingga kalimat tetap tanpa verb utama.',
    },
    {
      id: 'structure-sentence-patterns-q3',
      format: 'structure',
      prompt: 'In the early nineteenth century, _____ began to replace wooden sailing ships on long ocean routes.',
      options: { A: 'because iron-hulled steamships', B: 'were iron-hulled steamships', C: 'iron-hulled steamships which', D: 'iron-hulled steamships' },
      correctOption: 'D',
      explanation: 'Kalimat lengkap: “In the early nineteenth century, iron-hulled steamships began to replace …”. Frasa pembuka bukan subject, jadi yang hilang adalah subject. “because” membuat kalimat tanpa klausa utama; “were” menambah verb kedua; “which” mengubah “began” menjadi bagian relative clause sehingga verb utama hilang.',
    },
    {
      id: 'structure-sentence-patterns-q4',
      format: 'written',
      prompt: 'Identify the underlined part that must be changed.',
      sentence: 'Coral reefs, [although]{A} small in total area, [they]{B} provide [shelter]{C} for about a quarter of [all]{D} marine species.',
      options: { A: 'although', B: 'they', C: 'shelter', D: 'all' },
      correctOption: 'B',
      explanation: 'Bagian B salah: “they” harus dihapus. Subject “Coral reefs” sudah ada; frasa “although small in total area” hanya sisipan, sehingga “they” mengulang subject. Kalimat benar: “Coral reefs, although small in total area, provide shelter …”.',
    },
    {
      id: 'structure-sentence-patterns-q5',
      format: 'written',
      prompt: 'Identify the underlined part that must be changed.',
      sentence: '[Is]{A} important for desert hikers [to carry]{B} [extra]{C} water, [since]{D} dehydration can occur within hours.',
      options: { A: 'Is', B: 'to carry', C: 'extra', D: 'since' },
      correctOption: 'A',
      explanation: 'Bagian A salah: “Is” → “It is”. Kalimat butuh subjek formal “it” dalam pola it + be + adjective + to V1. Kalimat benar: “It is important for desert hikers to carry extra water, since dehydration can occur within hours.”',
    },
  ],
  connectors: [
    {
      id: 'structure-connectors-q1',
      format: 'structure',
      prompt: '_____ its tiny size, the ruby-throated hummingbird crosses the Gulf of Mexico without stopping.',
      options: { A: 'Although', B: 'Despite', C: 'Because', D: 'Even' },
      correctOption: 'B',
      explanation: 'Kalimat lengkap: “Despite its tiny size, the ruby-throated hummingbird crosses …”. Setelah titik kosong hanya ada noun phrase (its tiny size), jadi perlu preposisi kontras “despite”. “Although” dan “Because” butuh klausa S + V (dan “because” juga salah makna); “Even” bukan penghubung.',
    },
    {
      id: 'structure-connectors-q2',
      format: 'structure',
      prompt: 'Space telescopes produce sharper images than ground-based telescopes _____ they operate above the distortion of the atmosphere.',
      options: { A: 'because', B: 'because of', C: 'due to', D: 'in spite of' },
      correctOption: 'A',
      explanation: 'Kalimat lengkap: “… than ground-based telescopes because they operate above the distortion of the atmosphere.” Setelah titik kosong ada klausa lengkap (they operate), jadi perlu conjunction “because”. “because of” dan “due to” hanya untuk noun phrase; “in spite of” juga salah makna.',
    },
    {
      id: 'structure-connectors-q3',
      format: 'structure',
      prompt: 'Saturn is less dense than water, _____ it would float if placed in a large enough ocean.',
      options: { A: 'due to', B: 'despite', C: 'so', D: 'because of' },
      correctOption: 'C',
      explanation: 'Kalimat lengkap: “Saturn is less dense than water, so it would float …”. Dua klausa dihubungkan dengan makna akibat, jadi “so”. “due to”, “despite”, dan “because of” adalah preposisi yang tidak boleh diikuti klausa S + V.',
    },
    {
      id: 'structure-connectors-q4',
      format: 'written',
      prompt: 'Identify the underlined part that must be changed.',
      sentence: '[Although]{A} the harsh winters, the early settlers [managed]{B} to build [a]{C} permanent colony [within]{D} a few years.',
      options: { A: 'Although', B: 'managed', C: 'a', D: 'within' },
      correctOption: 'A',
      explanation: 'Bagian A salah: “Although” → “Despite” / “In spite of”. Setelahnya hanya noun phrase “the harsh winters” tanpa verb, sehingga dibutuhkan preposisi, bukan conjunction.',
    },
    {
      id: 'structure-connectors-q5',
      format: 'written',
      prompt: 'Identify the underlined part that must be changed.',
      sentence: 'Wind turbines [stop]{A} [automatically]{B} [during]{C} storms [because of]{D} strong gusts can damage their blades.',
      options: { A: 'stop', B: 'automatically', C: 'during', D: 'because of' },
      correctOption: 'D',
      explanation: 'Bagian D salah: “because of” → “because”. Setelahnya ada klausa lengkap (strong gusts can damage their blades), jadi butuh conjunction. “during storms” benar karena “storms” hanya noun.',
    },
  ],
  'noun-clauses': [
    {
      id: 'structure-noun-clauses-q1',
      format: 'structure',
      prompt: '_____ the Earth orbits the Sun was not widely accepted until the seventeenth century.',
      options: { A: 'That', B: 'What', C: 'It', D: 'Because' },
      correctOption: 'A',
      explanation: 'Kalimat lengkap: “That the Earth orbits the Sun was not widely accepted …”. Noun clause menjadi subject dari verb utama “was”, dan klausa di dalamnya sudah lengkap (the Earth orbits the Sun), jadi pakai “That”. “What” hanya untuk klausa yang bolong; “It” membuat dua verb tanpa connector; “Because” menghilangkan subject untuk “was”.',
    },
    {
      id: 'structure-noun-clauses-q2',
      format: 'structure',
      prompt: 'Biologists are still unsure _____ the giant squid locates its prey in total darkness.',
      options: { A: 'how', B: 'how does', C: 'what', D: 'which does' },
      correctOption: 'A',
      explanation: 'Kalimat lengkap: “Biologists are still unsure how the giant squid locates its prey …”. Noun clause memakai urutan pernyataan (S + V), bukan pertanyaan, jadi “how does” salah. “what” salah karena klausanya sudah lengkap (locates + object “its prey”); “which does” juga tidak membentuk noun clause yang benar.',
    },
    {
      id: 'structure-noun-clauses-q3',
      format: 'structure',
      prompt: '_____ makes the octopus remarkable is its ability to change color in less than a second.',
      options: { A: 'That', B: 'It', C: 'What', D: 'Which it' },
      correctOption: 'C',
      explanation: 'Kalimat lengkap: “What makes the octopus remarkable is its ability …”. Verb “makes” tidak punya subject di dalam klausa, jadi butuh “What” (= hal yang). “That” hanya penghubung dan tidak bisa menjadi subject; “It” membuat dua verb (makes, is) tanpa connector; “Which it” tidak gramatikal.',
    },
    {
      id: 'structure-noun-clauses-q4',
      format: 'written',
      prompt: 'Identify the underlined part that must be changed.',
      sentence: 'Modern [researchers]{A} [have shown]{B} [what]{C} the pyramids [of Giza]{D} were built by paid laborers rather than by slaves.',
      options: { A: 'researchers', B: 'have shown', C: 'what', D: 'of Giza' },
      correctOption: 'C',
      explanation: 'Bagian C salah: “what” → “that”. Klausa setelahnya sudah lengkap (the pyramids were built …), jadi penghubung noun clause yang tepat adalah “that”. “What” hanya dipakai jika klausa kehilangan subject atau object.',
    },
    {
      id: 'structure-noun-clauses-q5',
      format: 'written',
      prompt: 'Identify the underlined part that must be changed.',
      sentence: 'Recent studies [suggest]{A} that sleep strengthens memory, [which means]{B} that students who rest [well]{C} before an exam [they]{D} may recall more information.',
      options: { A: 'suggest', B: 'which means', C: 'well', D: 'they' },
      correctOption: 'D',
      explanation: 'Bagian D salah: “they” harus dihapus. Subject klausa setelah “which means that” adalah “students who rest well before an exam”; “they” mengulang subject itu. Kalimat benar: “… which means that students who rest well before an exam may recall more information.”',
    },
  ],
  'relative-clauses': [
    {
      id: 'structure-relative-clauses-q1',
      format: 'structure',
      prompt: 'Marie Curie, _____ won Nobel Prizes in two different sciences, was born in Warsaw in 1867.',
      options: { A: 'who', B: 'she', C: 'which', D: 'whom' },
      correctOption: 'A',
      explanation: 'Kalimat lengkap: “Marie Curie, who won Nobel Prizes …, was born …”. Dibutuhkan relative pronoun untuk orang yang berfungsi sebagai subject dari “won”, yaitu “who”. “she” membuat dua klausa tanpa connector; “which” untuk benda; “whom” untuk object, bukan subject.',
    },
    {
      id: 'structure-relative-clauses-q2',
      format: 'structure',
      prompt: 'The Amazon is home to the pink river dolphin, a mammal _____ can navigate through flooded forests.',
      options: { A: 'it', B: 'that', C: 'what', D: 'whose' },
      correctOption: 'B',
      explanation: 'Kalimat lengkap: “… a mammal that can navigate through flooded forests.” Setelah noun “a mammal” perlu relative pronoun sebagai subject dari “can navigate”. “it” tidak menghubungkan klausa; “what” bukan relative pronoun; “whose” harus diikuti noun.',
    },
    {
      id: 'structure-relative-clauses-q3',
      format: 'structure',
      prompt: 'Venice is a city _____ canals serve as the main streets.',
      options: { A: 'which', B: 'which its', C: 'whose', D: 'that the' },
      correctOption: 'C',
      explanation: 'Kalimat lengkap: “Venice is a city whose canals serve as the main streets.” Maknanya kepemilikan (kanal milik kota), dan setelah titik kosong ada noun “canals”, jadi pakai “whose”. “which canals” dan “which its canals” tidak gramatikal; “that the canals serve …” membuat klausa yang tidak terhubung secara benar dengan “a city”.',
    },
    {
      id: 'structure-relative-clauses-q4',
      format: 'written',
      prompt: 'Identify the underlined part that must be changed.',
      sentence: 'The Nile [is]{A} the river [what]{B} [supplied]{C} ancient Egypt with [most]{D} of its water.',
      options: { A: 'is', B: 'what', C: 'supplied', D: 'most' },
      correctOption: 'B',
      explanation: 'Bagian B salah: “what” → “that” atau “which”. Setelah noun “the river”, kita butuh relative pronoun; “what” bukan relative pronoun dan tidak boleh mengikuti noun.',
    },
    {
      id: 'structure-relative-clauses-q5',
      format: 'written',
      prompt: 'Identify the underlined part that must be changed.',
      sentence: 'Mount Everest, [which]{A} [rises]{B} nearly 8,850 meters above sea level, attracts climbers [who]{C} [they]{D} come from all over the world.',
      options: { A: 'which', B: 'rises', C: 'who', D: 'they' },
      correctOption: 'D',
      explanation: 'Bagian D salah: “they” harus dihapus. “who” sudah menjadi subject relative clause, sehingga “they” mengulang subject. Kalimat benar: “… attracts climbers who come from all over the world.”',
    },
  ],
  'reduced-modifiers': [
    {
      id: 'structure-reduced-modifiers-q1',
      format: 'structure',
      prompt: '_____ in 1903, the first powered airplane stayed in the air for only twelve seconds.',
      options: { A: 'Testing', B: 'Tested', C: 'It was tested', D: 'When testing' },
      correctOption: 'B',
      explanation: 'Kalimat lengkap: “Tested in 1903, the first powered airplane stayed …”. Pesawat itu diuji (pasif), jadi participle-nya V3 “Tested”. “Testing” dan “When testing” bermakna aktif (pesawat menguji sesuatu); “It was tested” membuat dua klausa tanpa connector.',
    },
    {
      id: 'structure-reduced-modifiers-q2',
      format: 'structure',
      prompt: '_____ more than 70 percent of the planet’s surface, the oceans help regulate global climate.',
      options: { A: 'Covering', B: 'Covered', C: 'They cover', D: 'Cover' },
      correctOption: 'A',
      explanation: 'Kalimat lengkap: “Covering more than 70 percent of the planet’s surface, the oceans help …”. Lautan yang menutupi (aktif) dan ada object setelahnya, jadi V-ing. “Covered” bermakna pasif; “They cover” menciptakan comma splice; “Cover” adalah bentuk perintah.',
    },
    {
      id: 'structure-reduced-modifiers-q3',
      format: 'structure',
      prompt: 'Most of the energy _____ by the Sun reaches Earth as visible light and infrared radiation.',
      options: { A: 'produces', B: 'producing', C: 'produced', D: 'is produced' },
      correctOption: 'C',
      explanation: 'Kalimat lengkap: “Most of the energy produced by the Sun reaches Earth …”. Ini reduced relative clause pasif (= which is produced by the Sun), ditandai “by”. “produces” dan “is produced” menambah verb utama kedua; “producing” bermakna aktif sehingga tidak cocok dengan “by the Sun”.',
    },
    {
      id: 'structure-reduced-modifiers-q4',
      format: 'written',
      prompt: 'Identify the underlined part that must be changed.',
      sentence: 'The Great Barrier Reef, [locating]{A} off the northeast coast of Australia, [is]{B} [visible]{C} [from]{D} space.',
      options: { A: 'locating', B: 'is', C: 'visible', D: 'from' },
      correctOption: 'A',
      explanation: 'Bagian A salah: “locating” → “located”. Terumbu karang itu “terletak” (= which is located), makna pasif, sehingga harus V3.',
    },
    {
      id: 'structure-reduced-modifiers-q5',
      format: 'written',
      prompt: 'Identify the underlined part that must be changed.',
      sentence: 'Platypuses, [found]{A} only in eastern Australia, [are]{B} [unusual]{C} mammals [laid]{D} eggs.',
      options: { A: 'found', B: 'are', C: 'unusual', D: 'laid' },
      correctOption: 'D',
      explanation: 'Bagian D salah: “laid” → “that lay” atau “laying”. Mamalia itu yang bertelur (aktif), jadi reduced clause-nya harus V-ing, atau gunakan relative clause lengkap. “found only in eastern Australia” benar karena maknanya pasif (ditemukan).',
    },
  ],
  'subject-verb-agreement': [
    {
      id: 'structure-subject-verb-agreement-q1',
      format: 'structure',
      prompt: 'The migration patterns of the monarch butterfly _____ scientists for more than a century.',
      options: { A: 'have puzzled', B: 'has puzzled', C: 'puzzling', D: 'it has puzzled' },
      correctOption: 'A',
      explanation: 'Kalimat lengkap: “The migration patterns of the monarch butterfly have puzzled scientists …”. Subject inti “patterns” plural, jadi “have”. “has” cocok dengan “butterfly”, tetapi itu hanya bagian frasa “of”; “puzzling” bukan verb utama; “it has” menambah subject ganda.',
    },
    {
      id: 'structure-subject-verb-agreement-q2',
      format: 'structure',
      prompt: 'Each of the planets in our solar system _____ its own distinct orbit.',
      options: { A: 'follow', B: 'are following', C: 'follows', D: 'following' },
      correctOption: 'C',
      explanation: 'Kalimat lengkap: “Each of the planets … follows its own distinct orbit.” “Each of + plural noun” tetap singular, jadi “follows” (juga cocok dengan “its”). “follow” dan “are following” plural; “following” bukan verb utama.',
    },
    {
      id: 'structure-subject-verb-agreement-q3',
      format: 'structure',
      prompt: 'Along the rocky coast of Maine _____ hundreds of small islands.',
      options: { A: 'it lies', B: 'lying', C: 'lies', D: 'lie' },
      correctOption: 'D',
      explanation: 'Kalimat lengkap: “Along the rocky coast of Maine lie hundreds of small islands.” Ini inversi setelah keterangan tempat; subject sebenarnya “hundreds of small islands” (plural), jadi “lie”. “lies” singular; “lying” bukan verb utama; “it lies” menambah subject yang salah.',
    },
    {
      id: 'structure-subject-verb-agreement-q4',
      format: 'written',
      prompt: 'Identify the underlined part that must be changed.',
      sentence: 'The number of electric cars [on]{A} the road [have]{B} [increased]{C} [sharply]{D} since 2015.',
      options: { A: 'on', B: 'have', C: 'increased', D: 'sharply' },
      correctOption: 'B',
      explanation: 'Bagian B salah: “have” → “has”. Subject-nya “The number” (singular); “electric cars” hanya bagian frasa “of”.',
    },
    {
      id: 'structure-subject-verb-agreement-q5',
      format: 'written',
      prompt: 'Identify the underlined part that must be changed.',
      sentence: 'Scientists [have proposed]{A} several theories, but there [is]{B} still [no]{C} agreement about how the Moon [were]{D} formed.',
      options: { A: 'have proposed', B: 'is', C: 'no', D: 'were' },
      correctOption: 'D',
      explanation: 'Bagian D salah: “were” → “was”. Subject klausa “how the Moon … formed” adalah “the Moon” (singular), jadi pasifnya “was formed”. “there is … agreement” benar karena “agreement” singular.',
    },
  ],
  'verb-forms': [
    {
      id: 'structure-verb-forms-q1',
      format: 'structure',
      prompt: 'The Eiffel Tower _____ for the 1889 World’s Fair in Paris.',
      options: { A: 'built', B: 'was built', C: 'was building', D: 'has building' },
      correctOption: 'B',
      explanation: 'Kalimat lengkap: “The Eiffel Tower was built for the 1889 World’s Fair …”. Menara tidak membangun; ia dibangun, jadi pasif be + V3 dalam past tense. “built” aktif tanpa object; “was building” progresif aktif; “has building” bentuk yang tidak ada.',
    },
    {
      id: 'structure-verb-forms-q2',
      format: 'structure',
      prompt: 'Female sea turtles return to the beaches where they hatched _____ their own eggs.',
      options: { A: 'laying', B: 'lay', C: 'to laying', D: 'to lay' },
      correctOption: 'D',
      explanation: 'Kalimat lengkap: “… return to the beaches where they hatched to lay their own eggs.” Untuk menyatakan tujuan dipakai to + V1. “laying” dan “lay” tidak menyatakan tujuan dengan benar (dan “lay” menjadi verb ganda); “to laying” salah karena to (infinitive) diikuti V1.',
    },
    {
      id: 'structure-verb-forms-q3',
      format: 'structure',
      prompt: 'By the end of the nineteenth century, railroads _____ the travel time across North America from months to days.',
      options: { A: 'had reduced', B: 'have reduced', C: 'reducing', D: 'were reduced' },
      correctOption: 'A',
      explanation: 'Kalimat lengkap: “By the end of the nineteenth century, railroads had reduced the travel time …”. “By + waktu lampau” menuntut past perfect. “have reduced” present perfect tidak cocok dengan waktu lampau; “reducing” bukan verb utama; “were reduced” pasif padahal ada object “the travel time”.',
    },
    {
      id: 'structure-verb-forms-q4',
      format: 'written',
      prompt: 'Identify the underlined part that must be changed.',
      sentence: 'Penicillin [was discover]{A} by Alexander Fleming [in]{B} 1928, [when]{C} he [noticed]{D} that a mold was killing bacteria.',
      options: { A: 'was discover', B: 'in', C: 'when', D: 'noticed' },
      correctOption: 'A',
      explanation: 'Bagian A salah: “was discover” → “was discovered”. Kalimat pasif membutuhkan be + V3.',
    },
    {
      id: 'structure-verb-forms-q5',
      format: 'written',
      prompt: 'Identify the underlined part that must be changed.',
      sentence: 'The ancient Romans [were able]{A} [to transport]{B} water over long distances because they had [develop]{C} a network of [aqueducts]{D}.',
      options: { A: 'were able', B: 'to transport', C: 'develop', D: 'aqueducts' },
      correctOption: 'C',
      explanation: 'Bagian C salah: “develop” → “developed”. Setelah “had” (past perfect) verb harus berbentuk V3.',
    },
  ],
  'word-forms': [
    {
      id: 'structure-word-forms-q1',
      format: 'structure',
      prompt: 'The cheetah can accelerate _____ than any other land animal.',
      options: { A: 'more rapid', B: 'rapidity', C: 'more rapidly', D: 'rapider' },
      correctOption: 'C',
      explanation: 'Kalimat lengkap: “The cheetah can accelerate more rapidly than any other land animal.” Yang diterangkan adalah verb “accelerate”, jadi perlu adverb dalam bentuk comparative. “more rapid” adjective; “rapidity” noun; “rapider” bentuk yang tidak ada.',
    },
    {
      id: 'structure-word-forms-q2',
      format: 'structure',
      prompt: 'Glass is made by heating sand to an _____ high temperature.',
      options: { A: 'extreme', B: 'extremely', C: 'extremity', D: 'extremes' },
      correctOption: 'B',
      explanation: 'Kalimat lengkap: “… heating sand to an extremely high temperature.” Kata yang menerangkan adjective “high” harus adverb. “extreme” adjective (tidak bisa menerangkan adjective); “extremity” dan “extremes” noun.',
    },
    {
      id: 'structure-word-forms-q3',
      format: 'structure',
      prompt: 'Bamboo is _____ plant, growing up to ninety centimeters in a single day.',
      options: { A: 'a remarkably fast-growing', B: 'a fast-growing remarkably', C: 'remarkably a fast-growing', D: 'fast-growing a remarkably' },
      correctOption: 'A',
      explanation: 'Kalimat lengkap: “Bamboo is a remarkably fast-growing plant …”. Urutannya: artikel + adverb + adjective + noun. Pilihan lain menempatkan artikel atau adverb di posisi yang salah.',
    },
    {
      id: 'structure-word-forms-q4',
      format: 'written',
      prompt: 'Identify the underlined part that must be changed.',
      sentence: 'The Grand Canyon [is]{A} [famous]{B} for its [color]{C} rock layers, which [reveal]{D} nearly two billion years of geological history.',
      options: { A: 'is', B: 'famous', C: 'color', D: 'reveal' },
      correctOption: 'C',
      explanation: 'Bagian C salah: “color” → “colorful”. Sebelum noun “rock layers” dibutuhkan adjective. “reveal” benar karena merujuk ke “layers” (plural).',
    },
    {
      id: 'structure-word-forms-q5',
      format: 'written',
      prompt: 'Identify the underlined part that must be changed.',
      sentence: 'Emperor penguins [survive]{A} the [extremely]{B} cold Antarctic winter by [huddling]{C} together in [groups large]{D}.',
      options: { A: 'survive', B: 'extremely', C: 'huddling', D: 'groups large' },
      correctOption: 'D',
      explanation: 'Bagian D salah: “groups large” → “large groups”. Dalam bahasa Inggris adjective diletakkan sebelum noun. “by huddling” benar karena preposisi diikuti V-ing.',
    },
  ],
  'parallel-comparison': [
    {
      id: 'structure-parallel-comparison-q1',
      format: 'structure',
      prompt: 'Solar panels are clean, quiet, and _____.',
      options: { A: 'they last long', B: 'long-lasting', C: 'last for long', D: 'lasting for a long time they' },
      correctOption: 'B',
      explanation: 'Kalimat lengkap: “Solar panels are clean, quiet, and long-lasting.” Daftar setelah “are” berisi adjective (clean, quiet), jadi unsur ketiga juga harus adjective. Pilihan lain berupa klausa atau frasa verb yang tidak sejajar.',
    },
    {
      id: 'structure-parallel-comparison-q2',
      format: 'structure',
      prompt: 'Dolphins breathe air through their lungs, just as _____.',
      options: { A: 'whales do', B: 'whales doing', C: 'do whales they', D: 'like whales' },
      correctOption: 'A',
      explanation: 'Kalimat lengkap: “Dolphins breathe air through their lungs, just as whales do.” “as” di sini conjunction yang diikuti S + auxiliary (do menggantikan “breathe air”). “whales doing” tidak punya verb; “do whales they” punya subject ganda; “just as like” menumpuk dua kata pembanding.',
    },
    {
      id: 'structure-parallel-comparison-q3',
      format: 'structure',
      prompt: 'The diameter of Venus is nearly _____ of Earth.',
      options: { A: 'same as', B: 'as same that', C: 'the same as that', D: 'the same like' },
      correctOption: 'C',
      explanation: 'Kalimat lengkap: “The diameter of Venus is nearly the same as that of Earth.” Polanya “the same as”, dan “that of” dipakai agar yang dibandingkan setara (diameter dengan diameter). “same as” tanpa “the”, “as same”, dan “the same like” tidak gramatikal.',
    },
    {
      id: 'structure-parallel-comparison-q4',
      format: 'written',
      prompt: 'Identify the underlined part that must be changed.',
      sentence: 'Recycling [reduces]{A} landfill waste, [saves]{B} energy, and [conservation of]{C} natural resources [that]{D} are limited.',
      options: { A: 'reduces', B: 'saves', C: 'conservation of', D: 'that' },
      correctOption: 'C',
      explanation: 'Bagian C salah: “conservation of” → “conserves”. Tiga unsur daftar harus sejajar sebagai verb: reduces, saves, conserves.',
    },
    {
      id: 'structure-parallel-comparison-q5',
      format: 'written',
      prompt: 'Identify the underlined part that must be changed.',
      sentence: 'The blue whale [is]{A} [larger]{B} than [any other]{C} animal that has ever lived, even [the most big]{D} dinosaurs.',
      options: { A: 'is', B: 'larger', C: 'any other', D: 'the most big' },
      correctOption: 'D',
      explanation: 'Bagian D salah: “the most big” → “the biggest”. Adjective pendek satu suku kata membentuk superlative dengan -est, bukan “most”.',
    },
  ],
  'nouns-articles-prepositions': [
    {
      id: 'structure-nouns-articles-prepositions-q1',
      format: 'structure',
      prompt: 'The human body consists _____ roughly thirty-seven trillion cells.',
      options: { A: 'from', B: 'of', C: 'in', D: 'by' },
      correctOption: 'B',
      explanation: 'Kalimat lengkap: “The human body consists of roughly thirty-seven trillion cells.” Kolokasinya tetap: consist of. “consist in” memiliki arti lain (terletak pada) dan tidak cocok di sini; “from” dan “by” tidak berpasangan dengan consist.',
    },
    {
      id: 'structure-nouns-articles-prepositions-q2',
      format: 'structure',
      prompt: 'Every spring, _____ of songbirds migrate across the Gulf of Mexico.',
      options: { A: 'million', B: 'a million', C: 'the million', D: 'millions' },
      correctOption: 'D',
      explanation: 'Kalimat lengkap: “Every spring, millions of songbirds migrate …”. Jumlah tak tentu ditulis dengan bentuk plural + of. “million of”, “a million of”, dan “the million of” tidak gramatikal (angka spesifik ditulis “a million songbirds” tanpa of).',
    },
    {
      id: 'structure-nouns-articles-prepositions-q3',
      format: 'structure',
      prompt: 'Honey contains very little _____, so most bacteria cannot survive in it.',
      options: { A: 'waters', B: 'a water', C: 'water', D: 'of water' },
      correctOption: 'C',
      explanation: 'Kalimat lengkap: “Honey contains very little water …”. “water” uncountable, jadi tidak berbentuk plural dan tidak memakai “a”; “little” langsung diikuti noun tanpa “of”.',
    },
    {
      id: 'structure-nouns-articles-prepositions-q4',
      format: 'written',
      prompt: 'Identify the underlined part that must be changed.',
      sentence: 'Several [kind]{A} of orchids [grow]{B} [only]{C} in the cloud forests [of]{D} Ecuador.',
      options: { A: 'kind', B: 'grow', C: 'only', D: 'of' },
      correctOption: 'A',
      explanation: 'Bagian A salah: “kind” → “kinds”. Setelah “several” noun harus plural.',
    },
    {
      id: 'structure-nouns-articles-prepositions-q5',
      format: 'written',
      prompt: 'Identify the underlined part that must be changed.',
      sentence: 'The Galápagos Islands [are]{A} famous [for]{B} [an]{C} unusual animals [that]{D} live there.',
      options: { A: 'are', B: 'for', C: 'an', D: 'that' },
      correctOption: 'C',
      explanation: 'Bagian C salah: “an” → “the” (atau dihapus). Artikel a/an hanya untuk noun singular, sedangkan “animals” plural. “famous for” adalah kolokasi yang benar.',
    },
  ],
  'error-identification': [
    {
      id: 'structure-error-identification-q1',
      format: 'written',
      prompt: 'Identify the underlined part that must be changed.',
      sentence: 'The first [photographs]{A} of Earth [taken]{B} from the Moon [has]{C} [changed]{D} the way people think about the planet.',
      options: { A: 'photographs', B: 'taken', C: 'has', D: 'changed' },
      correctOption: 'C',
      explanation: 'Bagian C salah: “has” → “have” (agreement). Subject inti “photographs” plural; frasa “of Earth taken from the Moon” hanya keterangan. “taken” benar sebagai reduced relative clause pasif.',
    },
    {
      id: 'structure-error-identification-q2',
      format: 'written',
      prompt: 'Identify the underlined part that must be changed.',
      sentence: 'Volcanic soil is [extremely]{A} [fertility]{B}, which [is why]{C} farmers often [settle]{D} near active volcanoes.',
      options: { A: 'extremely', B: 'fertility', C: 'is why', D: 'settle' },
      correctOption: 'B',
      explanation: 'Bagian B salah: “fertility” → “fertile” (word form). Setelah linking verb “is” dan adverb “extremely” dibutuhkan adjective, bukan noun.',
    },
    {
      id: 'structure-error-identification-q3',
      format: 'written',
      prompt: 'Identify the underlined part that must be changed.',
      sentence: 'Mars [lies]{A} so far from Earth that a crewed journey there [would take]{B} [about]{C} seven [month]{D}.',
      options: { A: 'lies', B: 'would take', C: 'about', D: 'month' },
      correctOption: 'D',
      explanation: 'Bagian D salah: “month” → “months” (singular/plural). Angka “seven” menuntut noun plural. “so far … that” adalah pola yang benar.',
    },
    {
      id: 'structure-error-identification-q4',
      format: 'written',
      prompt: 'Identify the underlined part that must be changed.',
      sentence: '[Thousand of]{A} tourists visit the temples of Angkor [every]{B} year [to admire]{C} their [elaborate]{D} stone carvings.',
      options: { A: 'Thousand of', B: 'every', C: 'to admire', D: 'elaborate' },
      correctOption: 'A',
      explanation: 'Bagian A salah: “Thousand of” → “Thousands of”. Jumlah tak tentu ditulis dengan bentuk plural + of. “to admire” benar sebagai to + V1 untuk tujuan.',
    },
    {
      id: 'structure-error-identification-q5',
      format: 'written',
      prompt: 'Identify the underlined part that must be changed.',
      sentence: 'Honeybees [communicate]{A} the location of flowers [by performing]{B} a dance [that]{C} tells other bees how far [it]{D} must fly.',
      options: { A: 'communicate', B: 'by performing', C: 'that', D: 'it' },
      correctOption: 'D',
      explanation: 'Bagian D salah: “it” → “they” (pronoun agreement). Yang harus terbang adalah “other bees” (plural), jadi pronoun-nya “they”.',
    },
  ],
}
