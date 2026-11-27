// Konten learning path Listening. Dialog, talk, dan soal ditulis orisinal (tidak disalin dari buku ETS).
export const listeningPath = {
  id: 'listening',
  title: 'Listening Comprehension',
  label: 'Listening',
  icon: '🎧',
  color: 'violet',
  description: 'Pahami format Section 1 TOEFL ITP, kenali jebakan bunyi dan idiom di percakapan pendek, lalu latih cara menangkap ide utama dan detail dari percakapan panjang dan kuliah.',
  lessons: [
    // 1 ─────────────────────────────────────────────
    {
      id: 'format-strategy',
      title: 'Kenali format & strategi Section 1',
      duration: '10 menit',
      level: 'Dasar',
      objective: 'Setelah materi ini kamu tahu susunan Part A, B, dan C, berapa lama waktunya, dan kebiasaan apa yang membuat skor Listening naik paling cepat.',
      intro: 'Section 1 berbeda dari section lain: kamu tidak bisa mengatur kecepatanmu sendiri. Audio diputar sekali, soal dibacakan sekali, lalu kamu hanya punya sekitar 12 detik untuk memilih jawaban sebelum audio berikutnya mulai. Karena itu, strategi di sini bukan soal “mendengar lebih keras”, tetapi soal tahu harus fokus ke mana dan kapan.',
      questionTypes: ['Part A'],
      sections: [
        {
          heading: 'Tiga bagian Section 1',
          body: [
            'Section 1 berisi 50 soal dan berlangsung sekitar 35 menit. Semua percakapan, talk, dan pertanyaan hanya diperdengarkan; yang tercetak di lembar soal hanyalah empat pilihan jawaban (A–D).',
            'Kamu tidak boleh mencatat di buku soal, dan audio tidak akan diulang. Jadi setiap soal adalah kesempatan sekali jalan.',
          ],
          points: [
            'Part A (soal 1–30): 30 percakapan pendek, biasanya dua kalimat antara seorang pria dan seorang wanita, masing-masing diikuti satu pertanyaan.',
            'Part B (soal 31–38): 2 percakapan panjang tentang kehidupan kampus, masing-masing diikuti sekitar 4 pertanyaan.',
            'Part C (soal 39–50): 3 talk atau kuliah singkat oleh satu pembicara, masing-masing diikuti sekitar 4 pertanyaan.',
          ],
          examples: [
            {
              dialogue: [
                { speaker: 'woman', text: 'Are you heading to the cafeteria?' },
                { speaker: 'man', text: 'In a minute. I just need to drop off this form at the dean’s office first.' },
              ],
              question: 'What will the man probably do next?',
              answer: 'Take a form to the dean’s office.',
              note: 'Contoh khas Part A: dua kalimat pendek, lalu satu pertanyaan. Jawabannya ada di kalimat pria (pembicara kedua).',
            },
          ],
        },
        {
          heading: 'Baca pilihan jawaban sebelum audio diputar',
          body: [
            'Selagi petunjuk atau soal sebelumnya dibacakan, lirik cepat empat pilihan soal berikutnya. Pilihan jawaban sering memberi petunjuk topik (uang, kelas, tempat tinggal) dan jenis pertanyaan (saran, rencana, perasaan).',
            'Kalau semua pilihan diawali “He …”, kemungkinan besar pertanyaannya tentang pria. Kalau pilihannya berupa tempat, pertanyaannya hampir pasti “Where does this conversation probably take place?”.',
          ],
          points: [
            'Jangan membaca petunjuk Section 1 saat ujian — isinya selalu sama. Pakai waktu itu untuk melihat pilihan soal 1.',
            'Begitu menjawab satu soal, langsung pindahkan mata ke pilihan soal berikutnya.',
          ],
          examples: [
            { text: '(A) Buy a new textbook. (B) Borrow a book from a friend. (C) Check the library. (D) Drop the course.', note: 'Dari pilihan saja kamu sudah bisa menebak: pertanyaannya tentang apa yang akan atau sebaiknya dilakukan seseorang terkait buku.' },
          ],
        },
        {
          heading: 'Di Part A, fokus pada pembicara kedua',
          body: [
            'Pada sebagian besar soal Part A, pembicara pertama hanya membuka topik, sedangkan pembicara kedua memberi informasi kunci: jawaban, pendapat, saran, atau penolakan. Pertanyaannya pun paling sering “What does the man/woman mean?” tentang orang kedua.',
            'Dengarkan kalimat pertama untuk konteks, lalu kerahkan konsentrasi penuh pada kalimat kedua.',
          ],
          examples: [
            {
              dialogue: [
                { speaker: 'man', text: 'Do you want to study together for the history exam?' },
                { speaker: 'woman', text: 'I’d like to, but I promised to help my sister move this weekend.' },
              ],
              question: 'What does the woman mean?',
              answer: 'She doesn’t have time to study with the man.',
              note: 'Kalimat pria hanya ajakan; jawaban ada pada penolakan halus si wanita (“I’d like to, but …”).',
            },
          ],
        },
        {
          heading: 'Jangan menulis transkrip, langsung putuskan',
          body: [
            'Kebiasaan yang paling merugikan adalah mencoba mengingat atau menulis semua kata. Saat kamu sibuk dengan satu kata, kalimat berikutnya sudah lewat. Fokuslah pada makna keseluruhan: siapa, mau apa, dan bagaimana sikapnya.',
            'Kalau kamu ragu, pilih jawaban terbaik secepatnya dan lanjut. Tidak ada pengurangan nilai untuk jawaban salah, jadi jangan pernah mengosongkan jawaban.',
          ],
          points: [
            'Tangkap makna, bukan kata per kata.',
            'Jawab segera setelah pertanyaan selesai dibacakan; jangan menunggu soal berikutnya mulai.',
            'Satu soal yang terlewat jangan sampai membuat kamu kehilangan soal berikutnya juga.',
          ],
        },
      ],
      strategy: [
        'Gunakan waktu petunjuk untuk melihat pilihan soal pertama.',
        'Tebak topik dan jenis pertanyaan dari keempat pilihan.',
        'Dengarkan kalimat pertama untuk konteks, kalimat kedua untuk jawaban.',
        'Cari pilihan yang menyatakan ulang makna kalimat kedua dengan kata lain.',
        'Jawab dalam beberapa detik, lalu langsung lihat pilihan soal berikutnya.',
      ],
      traps: [
        'Membaca petunjuk Section 1 yang isinya sama setiap ujian, sehingga tidak sempat melihat pilihan.',
        'Memilih jawaban berdasarkan kalimat pembicara pertama, padahal pertanyaan tentang pembicara kedua.',
        'Terpaku pada satu kata yang tidak dimengerti sampai melewatkan sisa percakapan.',
        'Mengosongkan jawaban saat ragu, padahal tidak ada penalti untuk jawaban salah.',
      ],
      check: 'Bisakah kamu menyebutkan jumlah soal di Part A, B, dan C, dan menjelaskan kenapa pembicara kedua di Part A paling penting?',
    },
    // 2 ─────────────────────────────────────────────
    {
      id: 'paraphrase-sounds',
      title: 'Parafrasa & jebakan bunyi mirip',
      duration: '10 menit',
      level: 'Dasar',
      objective: 'Setelah materi ini kamu bisa mengenali jawaban yang merupakan parafrasa dan menghindari pilihan yang hanya mengulang kata atau bunyi dari audio.',
      intro: 'Pembuat soal tahu bahwa peserta cenderung memilih jawaban yang berisi kata yang baru saja mereka dengar. Karena itu, pilihan yang mengulang kata atau memakai kata yang bunyinya mirip justru sering salah. Jawaban benar biasanya menyampaikan makna yang sama dengan kata-kata berbeda.',
      questionTypes: ['Part A'],
      sections: [
        {
          heading: 'Jawaban benar = parafrasa',
          body: [
            'Parafrasa adalah cara lain mengatakan hal yang sama. Kalau pembicara bilang “I’m running low on cash”, jawaban benarnya mungkin “He doesn’t have much money left”, bukan pilihan yang memakai kata “running”.',
            'Latih dirimu untuk bertanya: “Apa inti yang dia maksud?” lalu cari pilihan yang menyatakan inti itu, meskipun kata-katanya sama sekali berbeda.',
          ],
          points: [
            'Sinonim: finished ≈ completed, purchase ≈ buy, postpone ≈ put off.',
            'Perubahan bentuk: “The room is too small” ≈ “There isn’t enough space.”',
            'Perubahan sudut pandang: “I’ll lend you mine” ≈ “The woman can use his.”',
          ],
          examples: [
            {
              dialogue: [
                { speaker: 'woman', text: 'Is the copy machine on the second floor working again?' },
                { speaker: 'man', text: 'No, they still haven’t fixed it.' },
              ],
              question: 'What does the man mean?',
              answer: 'The machine is still broken.',
              note: '“haven’t fixed it” diparafrasakan menjadi “still broken”. Pilihan yang menyebut “second floor” atau “copy” hanya mengulang kata.',
            },
          ],
        },
        {
          heading: 'Jebakan bunyi mirip (sound-alike)',
          body: [
            'Banyak pilihan salah memakai kata yang bunyinya hampir sama dengan kata di audio. Telinga yang terburu-buru akan merasa “Oh, tadi saya dengar kata itu!”, padahal kata yang diucapkan berbeda.',
            'Kalau sebuah pilihan memuat kata yang bunyinya mirip tetapi tidak cocok dengan konteks percakapan, curigai pilihan itu.',
          ],
          points: [
            'glass / class, ship / sheep, wait / weight',
            'walk / work, lend / land, fair / fare',
            'leave / live, sell / cell, thirteen / thirty',
          ],
          examples: [
            {
              dialogue: [
                { speaker: 'man', text: 'Why are you leaving so early?' },
                { speaker: 'woman', text: 'My chemistry class starts at eight, and the lab is across campus.' },
              ],
              question: 'Why is the woman leaving early?',
              answer: 'She has to get to a class on the other side of campus.',
              note: 'Pilihan seperti “She needs to buy a glass for the lab” adalah jebakan bunyi: “class” terdengar mirip “glass”.',
            },
          ],
        },
        {
          heading: 'Kata sama, makna berbeda',
          body: [
            'Jebakan lain memakai kata yang persis sama tetapi dengan arti berbeda. Kata seperti “check”, “run”, “fine”, atau “break” punya beberapa makna, dan pilihan salah sengaja memakai makna yang tidak dimaksud.',
            'Selalu cek apakah makna kata di pilihan sama dengan makna kata di percakapan.',
          ],
          examples: [
            {
              dialogue: [
                { speaker: 'woman', text: 'Did the professor check your essay?' },
                { speaker: 'man', text: 'Not yet. She’s been out sick all week.' },
              ],
              question: 'What does the man mean?',
              answer: 'The professor hasn’t reviewed his essay.',
              note: 'Pilihan yang membahas “a check from the bank” memakai kata yang sama dengan makna berbeda.',
            },
          ],
        },
      ],
      strategy: [
        'Dengarkan makna keseluruhan, bukan kata yang menonjol.',
        'Rumuskan ulang kalimat kedua dalam kepalamu dengan kata-katamu sendiri.',
        'Cari pilihan yang cocok dengan rumusanmu, walau katanya berbeda.',
        'Coret pilihan yang hanya mengulang kata atau memakai kata yang bunyinya mirip.',
        'Kalau dua pilihan tersisa, pilih yang tidak meminjam kata dari audio.',
      ],
      traps: [
        'Pilihan berisi kata yang bunyinya mirip (glass untuk class, weight untuk wait).',
        'Pilihan mengulang kata yang sama tetapi dengan arti lain.',
        'Pilihan mengulang banyak kata dari audio tetapi isinya berlawanan atau tidak disebut.',
        'Angka yang bunyinya mirip, seperti fifteen dan fifty.',
      ],
      check: 'Saat mendengar sebuah kalimat, bisakah kamu langsung menyatakannya ulang dengan kata lain sebelum melihat pilihan?',
    },
    // 3 ─────────────────────────────────────────────
    {
      id: 'idioms',
      title: 'Idiom & ungkapan sehari-hari',
      duration: '12 menit',
      level: 'Menengah',
      objective: 'Setelah materi ini kamu mengenali idiom yang sering muncul di Part A dan bisa memilih makna kiasannya, bukan arti harfiah.',
      intro: 'Part A meniru percakapan santai mahasiswa Amerika, jadi idiom muncul cukup sering. Idiom adalah ungkapan yang maknanya tidak bisa ditebak dari kata per katanya. Pembuat soal hampir selalu menaruh satu pilihan yang memakai arti harfiah idiom tersebut sebagai jebakan.',
      questionTypes: ['Part A'],
      sections: [
        {
          heading: 'Kenapa idiom menjebak',
          body: [
            'Kalau seseorang bilang “It’s raining cats and dogs”, tidak ada kucing dan anjing yang jatuh dari langit; artinya hujan sangat deras. Di soal, pilihan yang menyebut hewan peliharaan adalah jebakan arti harfiah.',
            'Aturan praktis: jika sebuah pilihan terdengar aneh atau terlalu harfiah untuk situasi kampus sehari-hari, kemungkinan besar itu jebakan.',
          ],
          examples: [
            {
              dialogue: [
                { speaker: 'woman', text: 'You look exhausted.' },
                { speaker: 'man', text: 'I pulled an all-nighter to finish my research paper.' },
              ],
              question: 'What does the man mean?',
              answer: 'He stayed up all night working.',
              note: '“pull an all-nighter” = begadang semalaman untuk belajar atau bekerja. Tidak ada hubungannya dengan menarik sesuatu.',
            },
          ],
        },
        {
          heading: 'Idiom belajar & bekerja',
          body: 'Kelompok ini paling sering muncul karena latar percakapan biasanya kampus.',
          points: [
            'hit the books = belajar dengan serius',
            'call it a day = berhenti bekerja untuk hari ini',
            'be up to one’s ears (in something) = sangat sibuk, kewalahan',
            'burn the midnight oil = bekerja sampai larut malam',
            'fall behind = tertinggal (pelajaran/pekerjaan)',
            'get the hang of it = mulai bisa / terbiasa',
          ],
          examples: [
            {
              dialogue: [
                { speaker: 'man', text: 'How are you doing with the new statistics software?' },
                { speaker: 'woman', text: 'It was confusing at first, but I’m finally getting the hang of it.' },
              ],
              question: 'What does the woman mean?',
              answer: 'She is learning how to use the software.',
              note: '“get the hang of it” = mulai menguasai sesuatu. Tidak ada yang digantung.',
            },
          ],
        },
        {
          heading: 'Idiom tentang mudah, sulit & perasaan',
          body: 'Idiom ini sering dipakai untuk menjawab pertanyaan seperti “How was the test?” atau “How are you feeling?”.',
          points: [
            'a piece of cake = sangat mudah',
            'on the tip of my tongue = hampir ingat tapi belum bisa menyebutkan',
            'under the weather = sedang kurang sehat',
            'over the moon = sangat senang',
            'a long shot = kemungkinannya kecil',
          ],
          examples: [
            {
              dialogue: [
                { speaker: 'woman', text: 'Are you coming to the volleyball game tonight?' },
                { speaker: 'man', text: 'I don’t think so. I’ve been feeling a little under the weather.' },
              ],
              question: 'What does the man mean?',
              answer: 'He isn’t feeling well.',
              note: 'Jebakan harfiahnya adalah pilihan tentang cuaca buruk, padahal maksudnya ia sedang sakit.',
            },
          ],
        },
        {
          heading: 'Idiom rencana & keputusan',
          body: 'Kelompok ini muncul saat seseorang menerima atau menolak ajakan, atau belum bisa memutuskan.',
          points: [
            'take a rain check = menolak sekarang, tetapi mau di lain waktu',
            'play it by ear = lihat nanti saja, tidak membuat rencana pasti',
            'sleep on it = memikirkannya dulu sebelum memutuskan',
            'be in the same boat = mengalami masalah yang sama',
            'it’s up to you = terserah kamu',
          ],
          examples: [
            {
              dialogue: [
                { speaker: 'man', text: 'So, are you going to take the apartment?' },
                { speaker: 'woman', text: 'I’m not sure yet. I want to sleep on it.' },
              ],
              question: 'What does the woman mean?',
              answer: 'She needs time to think before deciding.',
              note: '“sleep on it” bukan berarti ia ingin tidur di apartemen itu.',
            },
          ],
        },
      ],
      strategy: [
        'Saat mendengar ungkapan yang terdengar “aneh”, anggap itu idiom.',
        'Gunakan konteks kalimat pertama untuk menebak maknanya.',
        'Coret pilihan yang mengambil arti harfiah dari kata-kata idiom.',
        'Pilih jawaban yang masuk akal untuk situasi kampus sehari-hari.',
        'Catat idiom baru dari film atau podcast dan hafalkan maknanya.',
      ],
      traps: [
        'Pilihan yang memakai arti harfiah idiom (cuaca untuk “under the weather”, kue untuk “a piece of cake”).',
        'Pilihan yang mengulang kata dari idiom, misalnya “ears” atau “books”.',
        'Pilihan yang menangkap sebagian idiom saja, misalnya “take a rain check” dianggap penolakan total padahal ia mau di lain waktu.',
      ],
      check: 'Bisakah kamu menjelaskan makna “call it a day”, “take a rain check”, dan “on the tip of my tongue” tanpa menerjemahkan kata per kata?',
    },
    // 4 ─────────────────────────────────────────────
    {
      id: 'suggestions-offers',
      title: 'Saran, tawaran & permintaan',
      duration: '10 menit',
      level: 'Menengah',
      objective: 'Setelah materi ini kamu bisa mengenali bentuk saran, tawaran, dan permintaan, serta memahami apakah responnya berarti setuju atau menolak.',
      intro: 'Banyak soal Part A berbunyi “What does the man suggest?” atau “What does the woman offer to do?”. Kuncinya adalah mengenali pola kalimatnya. Hati-hati juga dengan respon yang secara bahasa terdengar negatif tetapi maknanya positif, seperti “Not at all”.',
      questionTypes: ['Part A'],
      sections: [
        {
          heading: 'Bentuk saran',
          body: [
            'Saran jarang diucapkan dengan “I suggest”. Lebih sering pembicara memakai pertanyaan atau ungkapan halus. Kalau kamu mendengar pola di bawah ini, pertanyaannya kemungkinan besar “What does the man/woman suggest?”.',
          ],
          formula: 'Why don’t you … / How about + V-ing … / You might want to … / You’d better … / Have you thought about + V-ing …?',
          examples: [
            {
              dialogue: [
                { speaker: 'man', text: 'I can never find a quiet place to study in the dorm.' },
                { speaker: 'woman', text: 'Why don’t you try the reading room in the law library? Hardly anyone goes there.' },
              ],
              question: 'What does the woman suggest?',
              answer: 'Studying in a different location.',
              note: '“Why don’t you …?” bukan pertanyaan alasan; itu saran.',
            },
          ],
        },
        {
          heading: 'Tawaran & permintaan',
          body: [
            'Tawaran biasanya memakai “Let me …”, “Do you want me to …?”, “I’d be glad to …”, atau “Shall I …?”. Permintaan memakai “Could you …?”, “Would you …?”, atau “Would you mind + V-ing?”.',
            'Perhatikan “Would you mind …?”. Arti harfiahnya “Apakah kamu keberatan?”, jadi jawaban “Not at all” atau “Of course not” berarti BOLEH. Jawaban “Actually, I would” berarti keberatan.',
          ],
          points: [
            'Would you mind if I …? → Not at all / Go ahead / Be my guest = boleh.',
            'Would you mind …? → I’d rather you didn’t = jangan.',
          ],
          examples: [
            {
              dialogue: [
                { speaker: 'woman', text: 'Would you mind turning the music down a little?' },
                { speaker: 'man', text: 'Of course not. Sorry about that.' },
              ],
              question: 'What will the man probably do?',
              answer: 'Lower the volume of the music.',
              note: '“Of course not” menjawab “mind?” dengan “tidak keberatan”, jadi ia akan mengecilkan musik.',
            },
          ],
        },
        {
          heading: 'Menolak & meragukan dengan halus',
          body: [
            'Penutur Amerika jarang menolak dengan kata “No” saja. Penolakan halus sering memakai “I’d rather …”, “I wish I could, but …”, “I’ll pass”, atau “Maybe some other time”.',
            'Ungkapan “I wouldn’t count on it” berarti “jangan terlalu berharap” — kemungkinan besar hal itu tidak akan terjadi.',
          ],
          examples: [
            {
              dialogue: [
                { speaker: 'man', text: 'Do you think the shuttle will be on time tonight?' },
                { speaker: 'woman', text: 'I wouldn’t count on it. It’s been late every evening this week.' },
              ],
              question: 'What does the woman mean?',
              answer: 'The shuttle will probably be late.',
              note: 'Pilihan tentang “menghitung” adalah jebakan arti harfiah dari “count”.',
            },
          ],
        },
      ],
      strategy: [
        'Kenali pola saran (Why don’t you, How about, You might want to).',
        'Kenali pola tawaran (Let me, Do you want me to, I’d be glad to).',
        'Untuk “Would you mind …?”, ingat bahwa jawaban negatif berarti setuju.',
        'Tentukan siapa yang memberi saran atau tawaran sebelum memilih.',
        'Pilih jawaban yang menyatakan isi saran dengan kata lain.',
      ],
      traps: [
        'Mengira “Not at all” sebagai penolakan dalam jawaban “Would you mind …?”.',
        'Menganggap “Why don’t you …?” sebagai pertanyaan tentang alasan.',
        'Pilihan yang menyebut tindakan masuk akal tetapi tidak disarankan oleh pembicara.',
        'Pilihan yang menukar pelaku: pembicara menawarkan bantuan, tetapi pilihan menyebut orang lain yang membantu.',
      ],
      check: 'Kalau seseorang bertanya “Would you mind if I sat here?” dan dijawab “Not at all”, apakah ia boleh duduk? Jelaskan alasannya.',
    },
    // 5 ─────────────────────────────────────────────
    {
      id: 'agreement-negatives',
      title: 'Setuju, tidak setuju & ekspresi negatif',
      duration: '12 menit',
      level: 'Menengah',
      objective: 'Setelah materi ini kamu bisa menangkap persetujuan atau ketidaksetujuan pembicara dan menafsirkan kalimat negatif, negatif ganda, serta kata hampir-negatif dengan tepat.',
      intro: 'Kalimat negatif adalah salah satu sumber kesalahan terbesar di Part A. Ungkapan seperti “Neither can I”, “Couldn’t be better”, atau “Hardly” terdengar negatif, tetapi maknanya bisa sangat berbeda. Di materi ini kamu belajar membaca arah makna, bukan sekadar mendengar kata “not”.',
      questionTypes: ['Part A'],
      sections: [
        {
          heading: 'Setuju dengan so, too, neither, either',
          body: [
            'Untuk setuju dengan kalimat positif, penutur memakai “So do I / So am I / Me too / I do too”. Untuk setuju dengan kalimat negatif, mereka memakai “Neither do I / Neither can I / Me neither / I can’t either”.',
            'Jadi, “Neither can I” sebenarnya setuju, bukan menolak. Artinya “Saya juga tidak bisa”.',
          ],
          formula: 'Positif: So + aux + I / I + aux + too   |   Negatif: Neither + aux + I / I + aux + not + either',
          examples: [
            {
              dialogue: [
                { speaker: 'woman', text: 'I’m not looking forward to the field trip on Saturday.' },
                { speaker: 'man', text: 'Neither am I. It starts at six in the morning.' },
              ],
              question: 'What does the man mean?',
              answer: 'He doesn’t want to go on the trip either.',
              note: '“Neither am I” menyetujui kalimat negatif si wanita: keduanya tidak menantikan field trip itu.',
            },
          ],
        },
        {
          heading: 'Setuju kuat & tidak setuju',
          body: [
            'Beberapa ungkapan setuju terdengar seperti permintaan atau penolakan jika diartikan harfiah. “You can say that again” tidak meminta kamu mengulang; artinya “Betul sekali!”. “I couldn’t agree more” memakai bentuk negatif tetapi berarti sangat setuju.',
            'Untuk tidak setuju secara halus, penutur memakai “I’m not so sure about that”, “I wouldn’t say that”, atau “Do you really think so?”.',
          ],
          points: [
            'Setuju kuat: You can say that again / I couldn’t agree more / I’ll say / Tell me about it / You’re telling me.',
            'Tidak setuju halus: I’m not so sure / I wouldn’t go that far / I see it differently.',
          ],
          examples: [
            {
              dialogue: [
                { speaker: 'man', text: 'The new student center is a huge improvement over the old one.' },
                { speaker: 'woman', text: 'I couldn’t agree more.' },
              ],
              question: 'What does the woman mean?',
              answer: 'She completely agrees with the man.',
              note: 'Bentuk “couldn’t … more” = tidak mungkin lebih setuju lagi, jadi sangat setuju.',
            },
          ],
        },
        {
          heading: 'Negatif ganda & kata hampir-negatif',
          body: [
            'Dua negatif dalam satu kalimat biasanya menghasilkan makna positif: “It’s not impossible” = mungkin; “He’s not unfriendly” = cukup ramah. Pilihan jawaban yang benar biasanya memakai kalimat positif.',
            'Kata hampir-negatif seperti hardly, barely, scarcely, rarely, dan seldom berarti “hampir tidak” atau “jarang”. Ungkapan “never better” dan “couldn’t be better” justru berarti sangat baik.',
          ],
          points: [
            'hardly / barely / scarcely = hampir tidak, sangat sedikit',
            'rarely / seldom = jarang',
            'not … until X = baru terjadi pada X (sebelum X tidak)',
            'never better / couldn’t be better = sangat baik',
          ],
          examples: [
            {
              dialogue: [
                { speaker: 'woman', text: 'Did you have time to eat lunch today?' },
                { speaker: 'man', text: 'Barely. I had about five minutes between my lab and my seminar.' },
              ],
              question: 'What does the man mean?',
              answer: 'He had very little time to eat.',
              note: '“Barely” = hampir tidak. Ia makan, tetapi waktunya sangat sedikit.',
            },
            {
              dialogue: [
                { speaker: 'man', text: 'When will the grades be posted?' },
                { speaker: 'woman', text: 'Not until the end of next week.' },
              ],
              question: 'What does the woman mean?',
              answer: 'The grades will be posted late next week.',
              note: '“Not until X” = baru pada X. Nilai tidak keluar sebelum akhir minggu depan.',
            },
          ],
        },
      ],
      strategy: [
        'Tentukan dulu apakah kalimat pertama positif atau negatif.',
        'Untuk so/too/neither/either, tentukan apakah pembicara kedua setuju.',
        'Kalau ada dua negatif, ubah menjadi kalimat positif dalam kepalamu.',
        'Terjemahkan hardly/barely menjadi “hampir tidak”, bukan “tidak sama sekali”.',
        'Pilih jawaban yang menyatakan arah makna yang sama, sering dengan kalimat positif.',
      ],
      traps: [
        'Menganggap “Neither can I” sebagai ketidaksetujuan.',
        'Mengartikan “You can say that again” sebagai permintaan untuk mengulang.',
        'Mengartikan “hardly” sebagai “keras” atau “tidak sama sekali”.',
        'Menganggap “Couldn’t be better” sebagai keluhan karena ada kata “not”.',
        'Pilihan yang menyalin kata negatif dari audio tetapi membalik maknanya.',
      ],
      check: 'Apa perbedaan makna “I hardly studied” dan “I studied hard”? Dan apa arti “It’s not unlikely”?',
    },
    // 6 ─────────────────────────────────────────────
    {
      id: 'implied-meaning',
      title: 'Makna tersirat, kejutan & asumsi',
      duration: '12 menit',
      level: 'Lanjut',
      objective: 'Setelah materi ini kamu bisa menyimpulkan hal yang tidak diucapkan langsung: asumsi yang salah, rasa terkejut, fakta di balik wish dan conditional, serta tempat, profesi, atau tindakan berikutnya.',
      intro: 'Soal tersulit di Part A tidak menanyakan apa yang dikatakan, tetapi apa yang dimaksud atau disimpulkan. Pertanyaannya berbunyi “What does the man imply?”, “What had the woman assumed?”, atau “What can be inferred about …?”. Jawabannya tidak pernah disebut langsung, tetapi selalu bisa dibuktikan dari kata-kata pembicara.',
      questionTypes: ['Part A'],
      sections: [
        {
          heading: 'Asumsi: “I thought …” dan “I assumed …”',
          body: [
            'Kalau pembicara berkata “I thought you were …”, biasanya ia baru tahu bahwa anggapannya salah. Soal “What had the woman assumed?” menanyakan isi anggapan lama itu, bukan kenyataannya.',
            'Pola serupa: “I assumed …”, “I was under the impression that …”, “Oh, I thought …”.',
          ],
          examples: [
            {
              dialogue: [
                { speaker: 'man', text: 'I’m taking the bus to the airport tomorrow.' },
                { speaker: 'woman', text: 'Oh, I thought your brother was going to drive you.' },
              ],
              question: 'What had the woman assumed?',
              answer: 'The man’s brother would take him to the airport.',
              note: 'Anggapannya: kakaknya yang mengantar. Kenyataannya (ia naik bus) adalah jebakan.',
            },
          ],
        },
        {
          heading: 'Kejutan: “You mean …?” dan “Really?”',
          body: [
            'Kalimat seperti “You mean the library isn’t open on Sunday?” atau “Really? I didn’t know …” menunjukkan bahwa pembicara terkejut karena mengharapkan hal sebaliknya.',
            'Dari rasa terkejut, kamu bisa menyimpulkan apa yang sebelumnya ia yakini. Kalau ia kaget perpustakaan tutup, berarti ia mengira perpustakaan buka.',
          ],
          examples: [
            {
              dialogue: [
                { speaker: 'woman', text: 'The concert tickets are sold out.' },
                { speaker: 'man', text: 'Already? They only went on sale this morning.' },
              ],
              question: 'What does the man imply?',
              answer: 'He is surprised the tickets sold so quickly.',
              note: '“Already?” menunjukkan kejutan: ia mengira tiket masih tersedia.',
            },
          ],
        },
        {
          heading: 'Wish & conditional: fakta adalah kebalikannya',
          body: [
            'Kalimat wish dan conditional tak nyata menyatakan hal yang TIDAK terjadi. “I wish I had a car” berarti ia tidak punya mobil. “If I had known about the meeting, I would have gone” berarti ia tidak tahu dan tidak datang.',
          ],
          formula: 'If + had V3, would have V3 → masa lalu: kenyataannya sebaliknya  |  wish + past → sekarang: kenyataannya sebaliknya',
          examples: [
            {
              dialogue: [
                { speaker: 'man', text: 'How did the interview go?' },
                { speaker: 'woman', text: 'If I’d prepared more, I would’ve answered the last question better.' },
              ],
              question: 'What can be inferred about the woman?',
              answer: 'She did not prepare enough for the interview.',
              note: 'Conditional tipe 3 = kenyataannya terbalik. Ia tidak cukup bersiap, dan jawabannya kurang baik.',
            },
          ],
        },
        {
          heading: 'Menebak tempat, profesi & tindakan berikutnya',
          body: [
            'Beberapa soal menanyakan “Where does this conversation probably take place?”, “Who is the man?”, atau “What will the woman probably do next?”. Kamu harus menggabungkan beberapa petunjuk kata kunci.',
            'Contoh: deposit, account, teller → bank; prescription, refill → apotek; check out, due date, overdue → perpustakaan.',
          ],
          examples: [
            {
              dialogue: [
                { speaker: 'woman', text: 'This prescription can be refilled two more times.' },
                { speaker: 'man', text: 'Great. And should I take it with food?' },
              ],
              question: 'Who is the woman most likely to be?',
              answer: 'A pharmacist.',
              note: 'Kata “prescription” dan “refilled” serta pertanyaan cara minum obat menunjukkan apotek.',
            },
          ],
        },
      ],
      strategy: [
        'Perhatikan sinyal asumsi (I thought), kejutan (You mean, Really, Already), dan wish/if.',
        'Untuk wish/if tak nyata, balikkan maknanya untuk mendapatkan fakta.',
        'Untuk pertanyaan tempat/profesi, kumpulkan dua atau tiga kata kunci.',
        'Pastikan jawabanmu bisa dibuktikan dari kalimat pembicara, bukan dari tebakan bebas.',
        'Untuk “What will … do next?”, cari rencana atau saran yang baru disebut.',
      ],
      traps: [
        'Memilih kenyataan saat yang ditanyakan adalah asumsi lama.',
        'Menganggap isi wish/if sebagai fakta yang benar-benar terjadi.',
        'Memilih tempat yang hanya disebut satu kata, padahal kata kunci lain menunjuk tempat berbeda.',
        'Pilihan yang terlalu jauh dari isi percakapan (overstatement).',
      ],
      check: 'Kalau seseorang berkata “I wish I’d taken that class”, apakah ia mengambil kelas itu? Apa yang bisa kamu simpulkan?',
    },
    // 7 ─────────────────────────────────────────────
    {
      id: 'part-b-conversations',
      title: 'Part B: percakapan panjang',
      duration: '15 menit',
      level: 'Menengah',
      objective: 'Setelah materi ini kamu bisa mengikuti percakapan panjang antara dua mahasiswa dan menjawab soal topik utama, detail, alasan, dan rencana berikutnya.',
      intro: 'Part B berisi dua percakapan panjang, masing-masing sekitar satu sampai dua menit, diikuti beberapa pertanyaan. Kamu tidak bisa melihat pertanyaannya lebih dulu, tetapi kamu bisa membaca pilihan jawaban. Urutan pertanyaan hampir selalu mengikuti urutan informasi dalam percakapan.',
      questionTypes: ['Part B'],
      talk: {
        title: 'Conversation: A Schedule Conflict',
        kind: 'conversation',
        intro: 'Listen to a conversation between two students.',
        lines: [
          { speaker: 'man', text: 'Hi, Rachel. You look stressed. Is everything all right?' },
          { speaker: 'woman', text: 'Oh, hi, Tom. I just found out my shift at the library has been moved to Tuesday and Thursday mornings. That’s exactly when my biology lab meets.' },
          { speaker: 'man', text: 'That’s a problem. Can’t you ask your supervisor to switch you back?' },
          { speaker: 'woman', text: 'I already tried. She said the evening shifts are full, and she can’t change anything until next semester.' },
          { speaker: 'man', text: 'Have you thought about the writing center? They’re hiring tutors right now. I saw a notice on the bulletin board in the student union.' },
          { speaker: 'woman', text: 'Really? I had no idea. But do you think I’d qualify? I’ve never tutored anyone.' },
          { speaker: 'man', text: 'You’re an English major, and you got an A in advanced composition. They mostly want people who write well and can explain things clearly. Besides, they give new tutors two weeks of training before they start.' },
          { speaker: 'woman', text: 'That sounds perfect. Do the hours work around classes?' },
          { speaker: 'man', text: 'Yes, tutors choose their own schedules. My roommate works there, and she only takes afternoon shifts.' },
          { speaker: 'woman', text: 'And what about the pay?' },
          { speaker: 'man', text: 'I think it’s a little higher than at the library, actually.' },
          { speaker: 'woman', text: 'Then I’d better apply before all the positions are filled. Where do I get an application?' },
          { speaker: 'man', text: 'It’s online, but you also need a letter of recommendation from a professor.' },
          { speaker: 'woman', text: 'Professor Okafor might write one for me. I’ll stop by her office right after lunch.' },
        ],
      },
      sections: [
        {
          heading: 'Format & jenis pertanyaan Part B',
          body: [
            'Setiap percakapan Part B diawali kalimat pengantar seperti “Listen to a conversation between two students.” Topiknya hampir selalu kehidupan kampus: jadwal kuliah, tugas, pekerjaan paruh waktu, asrama, atau kegiatan klub.',
            'Pertanyaannya umumnya terdiri atas satu soal topik utama di awal, beberapa soal detail atau alasan di tengah, dan kadang satu soal tentang tindakan berikutnya di akhir.',
          ],
          points: [
            'Topik: What are the speakers mainly discussing?',
            'Detail: According to the man, what …?',
            'Alasan: Why is the woman …?',
            'Tindakan: What will the woman probably do next?',
          ],
        },
        {
          heading: 'Ikuti alur: masalah → saran → keputusan',
          body: [
            'Kebanyakan percakapan Part B punya pola yang mirip: salah satu mahasiswa punya masalah atau pertanyaan, yang lain memberi informasi atau saran, lalu percakapan berakhir dengan keputusan atau rencana.',
            'Kalau kamu menangkap ketiga bagian ini, kamu sudah bisa menjawab sebagian besar soal. Dua kalimat pertama biasanya menunjukkan topik; dua kalimat terakhir biasanya menunjukkan rencana.',
          ],
          examples: [
            {
              dialogue: [
                { speaker: 'woman', text: 'I need to drop my economics class, but the deadline was yesterday.' },
                { speaker: 'man', text: 'You can still petition the dean’s office. Just bring a note from your advisor.' },
                { speaker: 'woman', text: 'OK, I’ll email my advisor tonight.' },
              ],
              question: 'What will the woman probably do next?',
              answer: 'Contact her advisor.',
              note: 'Pola masalah → saran → rencana. Soal tindakan berikutnya dijawab oleh kalimat terakhir.',
            },
          ],
        },
        {
          heading: 'Ingat siapa mengatakan apa',
          body: [
            'Di Part B ada dua pembicara, dan pilihan salah sering memindahkan informasi dari satu orang ke orang lain. Misalnya, pria yang memberi saran, tetapi pilihan mengatakan wanita yang menyarankan.',
            'Saat mendengarkan, kaitkan setiap informasi penting dengan pembicaranya: “Masalah = wanita. Info pekerjaan = pria.”',
          ],
          examples: [
            { text: 'Man: “My roommate works there.” → Pilihan salah: “The woman’s roommate is a tutor.”', note: 'Jebakan pemindahan pembicara: informasinya benar, tetapi orangnya keliru.' },
          ],
        },
      ],
      strategy: [
        'Baca cepat pilihan jawaban dari semua soal percakapan itu sebelum audio dimulai.',
        'Dari pilihan, tebak topik dan siapa yang bermasalah.',
        'Dengarkan dua kalimat pertama baik-baik untuk menangkap topik utama.',
        'Kaitkan setiap detail penting dengan pembicaranya.',
        'Perhatikan kalimat terakhir untuk rencana atau keputusan.',
        'Jawab soal secara berurutan; urutan soal mengikuti urutan percakapan.',
      ],
      traps: [
        'Pilihan topik yang terlalu sempit (hanya satu detail dari percakapan).',
        'Pilihan yang memindahkan informasi ke pembicara yang salah.',
        'Pilihan yang menyebut hal yang disebut di percakapan tetapi bukan jawaban pertanyaannya.',
        'Untuk soal rencana, memilih tindakan yang mungkin dilakukan nanti, bukan yang disebut sebagai langkah berikutnya.',
      ],
      check: 'Setelah mendengar percakapan, bisakah kamu menyebutkan masalahnya, saran yang diberikan, dan apa yang akan dilakukan berikutnya dalam tiga kalimat singkat?',
    },
    // 8 ─────────────────────────────────────────────
    {
      id: 'part-c-talks',
      title: 'Part C: talk & kuliah akademik',
      duration: '15 menit',
      level: 'Lanjut',
      objective: 'Setelah materi ini kamu bisa menangkap ide utama, detail penting, contoh, dan hubungan sebab-akibat dari sebuah kuliah singkat.',
      intro: 'Part C berisi tiga talk yang dibawakan oleh satu orang, biasanya dosen yang memberi kuliah atau seseorang yang membuat pengumuman. Kosakatanya lebih akademik, tetapi kamu tidak perlu pengetahuan khusus: semua jawaban ada di dalam talk. Yang dibutuhkan adalah kemampuan mengikuti alur penjelasan.',
      questionTypes: ['Part C'],
      talk: {
        title: 'Talk: Surviving Without Drinking Water',
        kind: 'talk',
        intro: 'Listen to part of a lecture in a biology class.',
        lines: [
          { speaker: 'woman', text: 'Good morning. Last week we looked at how large desert animals, like camels, cope with heat. Today I want to focus on a much smaller animal: the kangaroo rat of the southwestern United States.' },
          { speaker: 'woman', text: 'What makes the kangaroo rat remarkable is that it can live its whole life without ever taking a drink of water. So where does its water come from?' },
          { speaker: 'woman', text: 'Most of it comes from its food. The kangaroo rat eats dry seeds, and when its body breaks those seeds down for energy, water is produced as a by-product. Biologists call this metabolic water.' },
          { speaker: 'woman', text: 'Of course, producing water is only half the story. The animal also has to avoid losing it.' },
          { speaker: 'woman', text: 'First, the kangaroo rat stays in its burrow during the hottest part of the day. The burrow is cooler and more humid than the air outside, so the animal loses less moisture when it breathes.' },
          { speaker: 'woman', text: 'Second, its kidneys are extremely efficient. They produce very concentrated urine, so very little water leaves the body that way.' },
          { speaker: 'woman', text: 'Third, it has long nasal passages. When it breathes out, these passages cool the air, and much of the moisture condenses inside the nose instead of escaping.' },
          { speaker: 'woman', text: 'There’s an interesting behavior connected to all this. Kangaroo rats often store seeds in their humid burrows before eating them. The seeds absorb moisture from the air, which gives the animal a little extra water.' },
          { speaker: 'woman', text: 'Because of these adaptations, the kangaroo rat is often studied by scientists interested in water conservation. Some engineers have even examined its nasal passages while designing devices that recover moisture from the air.' },
          { speaker: 'woman', text: 'For Thursday, please read the chapter on desert plants. We’ll compare their strategies with the ones we discussed today.' },
        ],
      },
      sections: [
        {
          heading: 'Format & jenis talk Part C',
          body: [
            'Setiap talk diawali pengantar seperti “Listen to part of a lecture in a history class” atau “Listen to an announcement on a college campus.” Kalimat pengantar ini sudah memberi tahu bidang ilmunya, jadi dengarkan baik-baik.',
            'Talk berlangsung sekitar satu sampai dua menit, diikuti sekitar empat pertanyaan. Pertanyaan muncul berurutan sesuai isi talk.',
          ],
          points: [
            'Ide utama: What is the talk mainly about? / What is the main purpose of the talk?',
            'Detail: According to the speaker, …?',
            'Sebab-akibat: Why does …? / What causes …?',
            'Contoh: Why does the speaker mention …?',
            'Tindak lanjut: What will the students probably do next?',
          ],
        },
        {
          heading: 'Ide utama ada di awal',
          body: [
            'Dosen biasanya menyebutkan topik dalam satu atau dua kalimat pertama: “Today I want to talk about …”, “In this lecture we’ll look at …”. Kalimat ini adalah kunci soal ide utama.',
            'Hati-hati: dosen sering menyebut topik pertemuan sebelumnya terlebih dahulu (“Last week we discussed …”). Itu bukan topik hari ini.',
          ],
          examples: [
            { text: '“Last time we discussed volcanoes on land. Today, let’s turn to volcanoes under the sea.”', note: 'Topik hari ini adalah gunung api bawah laut. Pilihan tentang gunung api di darat adalah jebakan.' },
          ],
        },
        {
          heading: 'Detail, contoh & sebab-akibat',
          body: [
            'Soal detail biasanya menanyakan fakta yang diberi penekanan: angka, nama, atau daftar (first, second, third). Soal contoh menanyakan kenapa dosen menyebut sesuatu: biasanya untuk mendukung atau menjelaskan poin sebelumnya.',
            'Soal sebab-akibat bergantung pada sinyal seperti because, so, as a result, that’s why, dan which means. Begitu mendengar sinyal ini, catat sebab dan akibatnya dalam kepala.',
          ],
          examples: [
            { text: '“The soil here is very sandy, so rainwater drains away quickly, which means farmers must irrigate often.”', note: 'Rantai sebab-akibat: tanah berpasir → air cepat meresap → petani harus sering mengairi.' },
          ],
        },
      ],
      strategy: [
        'Dengarkan kalimat pengantar untuk mengetahui bidang dan jenis talk.',
        'Tangkap topik hari ini di awal; bedakan dengan topik pertemuan sebelumnya.',
        'Ikuti daftar bernomor (first, second, third) karena sering menjadi soal detail.',
        'Perhatikan sinyal sebab-akibat dan contoh.',
        'Dengarkan kalimat penutup untuk tugas atau topik pertemuan berikutnya.',
      ],
      traps: [
        'Memilih topik pertemuan sebelumnya sebagai ide utama.',
        'Pilihan ide utama yang terlalu sempit (hanya satu contoh atau satu detail).',
        'Pilihan yang mencampur dua detail yang benar menjadi satu pernyataan yang salah.',
        'Pilihan yang benar secara umum di dunia nyata tetapi tidak disebut dalam talk.',
      ],
      check: 'Dalam talk tentang kangaroo rat, bisakah kamu menyebutkan topik utama, sumber air utamanya, dan tiga cara ia menghemat air?',
    },
    // 9 ─────────────────────────────────────────────
    {
      id: 'note-taking',
      title: 'Mencatat & sinyal organisasi kuliah',
      duration: '15 menit',
      level: 'Lanjut',
      objective: 'Setelah materi ini kamu bisa mengenali sinyal organisasi dalam kuliah (urutan, contoh, akibat, kontras, rangkuman) dan memakai catatan singkat untuk melatih pemahaman talk.',
      intro: 'Saat ujian TOEFL ITP kamu tidak boleh mencatat, tetapi berlatih mencatat di rumah sangat membantu. Dengan mencatat, kamu melatih otak mengenali struktur kuliah: di mana ide utama, kapan dosen pindah ke langkah berikutnya, dan bagian mana yang hanya contoh. Lama-kelamaan, kamu bisa “mencatat di kepala” saat ujian.',
      questionTypes: ['Part C'],
      talk: {
        title: 'Talk: From Snowflake to Glacier',
        kind: 'talk',
        intro: 'Listen to part of a lecture in a geology class.',
        lines: [
          { speaker: 'man', text: 'In today’s class, we’re going to follow the steps by which ordinary snow becomes glacial ice. It’s a slow process, so I’ll go through it in order.' },
          { speaker: 'man', text: 'First, a glacier can form only where more snow falls in winter than melts in summer. This usually happens at high altitudes or in regions near the poles.' },
          { speaker: 'man', text: 'Next, as new layers of snow pile up year after year, the weight of the upper layers presses down on the snow beneath. The delicate snowflakes lose their points and turn into small, rounded grains.' },
          { speaker: 'man', text: 'After about a year, this grainy material is called firn. Firn is roughly twice as dense as fresh snow, but it still contains a lot of air.' },
          { speaker: 'man', text: 'As more snow piles on top, the firn is squeezed even harder. As a result, most of the air is forced out, and the grains fuse together into solid ice.' },
          { speaker: 'man', text: 'How long does that take? In some places only a few decades. In very cold, dry regions, where little new snow falls each year, it can take many centuries.' },
          { speaker: 'man', text: 'Finally, once the ice becomes thick enough, it can no longer hold its shape. It begins to flow slowly downhill under its own weight, and at that point we call it a glacier.' },
          { speaker: 'man', text: 'In contrast to a river, which can carry water several kilometers in an hour, a typical glacier moves only a few centimeters to a meter or so in a day.' },
          { speaker: 'man', text: 'To sum up: snow, then firn, then glacial ice, and finally a moving glacier.' },
          { speaker: 'man', text: 'Next week we’ll look at what glaciers do to the land they pass over, so please bring your field notebooks.' },
        ],
      },
      sections: [
        {
          heading: 'Sinyal organisasi dalam kuliah',
          body: [
            'Dosen memberi “rambu” ketika berpindah bagian. Mengenali rambu ini membuat kamu tahu jenis informasi apa yang akan datang, bahkan sebelum isinya diucapkan.',
          ],
          points: [
            'Urutan/proses: first, next, then, after that, finally',
            'Contoh: for example, for instance, such as, take … for instance',
            'Akibat: as a result, therefore, so, that’s why',
            'Kontras: in contrast, however, on the other hand, unlike',
            'Rangkuman: to sum up, in short, so basically, the main point is',
          ],
          examples: [
            { text: '“There are two theories. The first says … In contrast, the second argues …”', note: 'Sinyal “in contrast” memberi tahu bahwa teori kedua berlawanan dengan yang pertama — calon soal perbandingan.' },
          ],
        },
        {
          heading: 'Format catatan singkat',
          body: [
            'Saat latihan, jangan menulis kalimat lengkap. Tulis kata kunci, angka, dan panah. Susun catatan mengikuti struktur talk: topik di atas, lalu poin-poin di bawahnya.',
          ],
          points: [
            '→ = menyebabkan / menjadi',
            '≠ atau vs = berbeda / berlawanan',
            '↑ / ↓ = naik / turun, lebih / kurang',
            'e.g. = contoh, b/c = because, w/ = with, w/o = without',
            'Singkat kata panjang: env (environment), govt (government), info',
          ],
          examples: [
            { text: 'Topik: snow → glacier. 1) snow > melt 2) layers press → grains 3) firn (2x dense, air) 4) air out → ice 5) thick → flows = glacier. Glacier ≠ river (cm/day).', note: 'Contoh catatan singkat untuk talk di materi ini. Satu baris per langkah, dengan panah untuk perubahan.' },
          ],
        },
        {
          heading: 'Dua pola talk yang paling sering muncul',
          body: [
            'Pola proses/urutan menjelaskan tahap demi tahap (cara sesuatu terbentuk atau dibuat). Soalnya sering menanyakan apa yang terjadi pada tahap tertentu atau apa penyebab perubahan dari satu tahap ke tahap berikutnya.',
            'Pola perbandingan (compare-contrast) membahas dua hal dan menyoroti persamaan serta perbedaannya. Soalnya sering berbunyi “How does X differ from Y?” atau “Why does the speaker mention Y?”.',
          ],
          examples: [
            { text: '“Unlike frogs, which lay eggs in water, many salamanders lay them in damp soil.”', note: 'Pola kontras: catat kedua sisi (frogs = water, salamanders = soil) karena soal bisa menanyakan salah satunya.' },
          ],
        },
      ],
      strategy: [
        'Saat latihan, siapkan kertas dan tulis topik dari kalimat pertama.',
        'Buat baris baru setiap kali mendengar sinyal urutan (first, next, finally).',
        'Tandai contoh dengan “e.g.” dan akibat dengan panah.',
        'Saat mendengar “in contrast” atau “unlike”, catat kedua sisi perbandingan.',
        'Setelah talk selesai, coba rangkum isinya dalam dua kalimat dari catatanmu.',
        'Lama-kelamaan, kurangi catatan sampai kamu bisa mengikuti struktur hanya di kepala.',
      ],
      traps: [
        'Mencatat terlalu banyak kata sampai tertinggal penjelasan berikutnya.',
        'Mengira contoh sebagai ide utama.',
        'Tertukar urutan tahap dalam talk proses.',
        'Mengira topik pertemuan berikutnya (di akhir talk) sebagai topik hari ini.',
      ],
      check: 'Tanpa melihat teks, bisakah kamu menyebutkan empat tahap pembentukan glacier secara berurutan dan sinyal apa yang dipakai dosen untuk menandainya?',
    },
  ],
}

export const listeningQuestions = {
  'format-strategy': [
    {
      id: 'listening-format-strategy-q1',
      format: 'listening',
      part: 'A',
      audio: [
        { speaker: 'woman', text: 'Have you finished the lab report for Professor Hayes yet?' },
        { speaker: 'man', text: 'I’ve still got the conclusion to write, but the rest is done.' },
      ],
      prompt: 'What does the man mean?',
      options: {
        A: 'He hasn’t started the report.',
        B: 'Most of his report is complete.',
        C: 'He finished the report yesterday.',
        D: 'He wants the woman to write the conclusion.',
      },
      correctOption: 'B',
      explanation: 'Pria berkata hanya kesimpulannya yang belum, sisanya sudah selesai, jadi sebagian besar laporan sudah jadi. (A) dan (C) berlebihan ke dua arah: ia sudah mulai, tetapi belum selesai. (D) mengulang kata “conclusion” tanpa dasar.',
    },
    {
      id: 'listening-format-strategy-q2',
      format: 'listening',
      part: 'A',
      audio: [
        { speaker: 'man', text: 'I’m going to the bookstore. Do you need anything?' },
        { speaker: 'woman', text: 'Actually, could you pick up a couple of blue notebooks for me? I’ll pay you back tonight.' },
      ],
      prompt: 'What does the woman want the man to do?',
      options: {
        A: 'Lend her some money.',
        B: 'Return her notebooks.',
        C: 'Go to the bookstore with her tonight.',
        D: 'Buy some notebooks for her.',
      },
      correctOption: 'D',
      explanation: '“Pick up … for me” berarti membelikan. Wanita meminta pria membelikan buku catatan dan akan mengganti uangnya nanti. (A) salah karena ia akan membayar kembali, bukan meminjam uang; (C) mencampur kata “bookstore” dan “tonight”.',
    },
    {
      id: 'listening-format-strategy-q3',
      format: 'listening',
      part: 'A',
      audio: [
        { speaker: 'woman', text: 'The bus to the stadium is running twenty minutes late.' },
        { speaker: 'man', text: 'Then we’d better walk. It’s only ten minutes from here.' },
      ],
      prompt: 'What will the speakers probably do?',
      options: {
        A: 'Walk to the stadium.',
        B: 'Wait for the bus.',
        C: 'Take a taxi.',
        D: 'Skip the game.',
      },
      correctOption: 'A',
      explanation: 'Pria (pembicara kedua) mengusulkan berjalan kaki karena hanya sepuluh menit, lebih cepat daripada menunggu bus yang terlambat dua puluh menit. (B) adalah hal yang justru ingin mereka hindari; (C) dan (D) tidak disebut.',
    },
    {
      id: 'listening-format-strategy-q4',
      format: 'listening',
      part: 'A',
      audio: [
        { speaker: 'man', text: 'This apartment is great, but the rent is way more than I can afford.' },
        { speaker: 'woman', text: 'Have you thought about sharing it with a roommate?' },
      ],
      prompt: 'What does the woman suggest?',
      options: {
        A: 'Looking for a cheaper neighborhood.',
        B: 'Asking the landlord to lower the rent.',
        C: 'Splitting the cost with someone.',
        D: 'Moving in with her.',
      },
      correctOption: 'C',
      explanation: '“Have you thought about + V-ing” adalah bentuk saran. Berbagi apartemen dengan roommate berarti membagi biaya sewa. (D) adalah jebakan: wanita tidak menawarkan dirinya sebagai roommate. (A) dan (B) masuk akal tetapi tidak disarankan.',
    },
    {
      id: 'listening-format-strategy-q5',
      format: 'listening',
      part: 'A',
      audio: [
        { speaker: 'woman', text: 'Did you see the email about the library closing early on Friday?' },
        { speaker: 'man', text: 'No, I didn’t. Good thing you told me. I was planning to study there all evening.' },
      ],
      prompt: 'What can be inferred about the man?',
      options: {
        A: 'He read the email on Friday.',
        B: 'He will have to change his plans.',
        C: 'He prefers to study at home.',
        D: 'He works at the library.',
      },
      correctOption: 'B',
      explanation: 'Pria berencana belajar di perpustakaan sepanjang malam, padahal perpustakaan tutup lebih awal, jadi ia harus mengubah rencananya. (A) salah karena ia belum membaca email itu; (C) dan (D) tidak didukung percakapan.',
    },
  ],
  'paraphrase-sounds': [
    {
      id: 'listening-paraphrase-sounds-q1',
      format: 'listening',
      part: 'A',
      audio: [
        { speaker: 'woman', text: 'Did you get a chance to look at the new course catalog?' },
        { speaker: 'man', text: 'I’ve only skimmed it, but the history classes look interesting.' },
      ],
      prompt: 'What does the man mean?',
      options: {
        A: 'He bought a new pair of glasses.',
        B: 'He has read the catalog carefully.',
        C: 'He looked through the catalog quickly.',
        D: 'He isn’t interested in history.',
      },
      correctOption: 'C',
      explanation: '“I’ve only skimmed it” diparafrasakan menjadi “looked through the catalog quickly”. (A) adalah jebakan bunyi: “glasses” mirip “classes”. (B) berlawanan dengan “only skimmed”, dan (D) berlawanan dengan “look interesting”.',
    },
    {
      id: 'listening-paraphrase-sounds-q2',
      format: 'listening',
      part: 'A',
      audio: [
        { speaker: 'woman', text: 'How was your first week at the new job?' },
        { speaker: 'man', text: 'Busy, but I can hardly wait for my first paycheck.' },
      ],
      prompt: 'What does the man mean?',
      options: {
        A: 'He is eager to be paid.',
        B: 'He has gained weight since starting the job.',
        C: 'He hasn’t been working very hard.',
        D: 'He was paid at the end of the week.',
      },
      correctOption: 'A',
      explanation: '“I can hardly wait” berarti sangat tidak sabar, jadi ia menantikan gaji pertamanya. (B) adalah jebakan bunyi “weight” untuk “wait”. (C) salah memahami “hardly”, dan (D) salah karena ia belum menerima gaji.',
    },
    {
      id: 'listening-paraphrase-sounds-q3',
      format: 'listening',
      part: 'A',
      audio: [
        { speaker: 'woman', text: 'What did you think of the documentary about farming in New Zealand?' },
        { speaker: 'man', text: 'The part about the sheep was fascinating. I had no idea how they’re sheared.' },
      ],
      prompt: 'What does the man mean?',
      options: {
        A: 'He enjoyed the part about the ships.',
        B: 'He had seen the film before.',
        C: 'He wants to visit a farm in New Zealand.',
        D: 'He learned something new from the film.',
      },
      correctOption: 'D',
      explanation: '“I had no idea how they’re sheared” berarti ia baru tahu cara mencukur bulu domba dari film itu. (A) adalah jebakan bunyi “ships” untuk “sheep”. (C) mengulang “farm” dan “New Zealand” tanpa dasar.',
    },
    {
      id: 'listening-paraphrase-sounds-q4',
      format: 'listening',
      part: 'A',
      audio: [
        { speaker: 'man', text: 'Could you lend me your notes from Tuesday’s lecture?' },
        { speaker: 'woman', text: 'Sorry, I left them in my roommate’s car, and she’s away until Sunday.' },
      ],
      prompt: 'What does the woman mean?',
      options: {
        A: 'Her roommate took notes on Tuesday.',
        B: 'She can’t give the man her notes right now.',
        C: 'She didn’t go to the lecture on Tuesday.',
        D: 'She will drive the man to class on Sunday.',
      },
      correctOption: 'B',
      explanation: 'Catatannya tertinggal di mobil roommate yang pergi sampai Minggu, jadi untuk sementara ia tidak bisa meminjamkannya. (A) memindahkan pelaku ke roommate. (C) salah karena ia memang punya catatan, dan (D) mengulang “car” dan “Sunday”.',
    },
    {
      id: 'listening-paraphrase-sounds-q5',
      format: 'listening',
      part: 'A',
      audio: [
        { speaker: 'woman', text: 'The train fare went up again this month.' },
        { speaker: 'man', text: 'I know. At this rate, it’ll be cheaper to drive to campus.' },
      ],
      prompt: 'What does the man imply?',
      options: {
        A: 'Taking the train is getting too expensive.',
        B: 'The county fair costs more this year.',
        C: 'He has never driven to campus.',
        D: 'Driving to campus takes longer than the train.',
      },
      correctOption: 'A',
      explanation: 'Pria menyiratkan bahwa ongkos kereta sudah begitu mahal sampai menyetir bisa lebih murah. (B) adalah jebakan bunyi: “fair” (pameran) terdengar sama dengan “fare” (ongkos). (D) membahas waktu, padahal percakapan membahas biaya.',
    },
  ],
  'idioms': [
    {
      id: 'listening-idioms-q1',
      format: 'listening',
      part: 'A',
      audio: [
        { speaker: 'man', text: 'Want to grab dinner downtown tonight?' },
        { speaker: 'woman', text: 'I’d love to, but I’m up to my ears in lab reports. Can I take a rain check?' },
      ],
      prompt: 'What does the woman mean?',
      options: {
        A: 'She has a problem with her ears.',
        B: 'She’ll finish her reports during dinner.',
        C: 'She expects it to rain tonight.',
        D: 'She’s too busy tonight but would like to go another time.',
      },
      correctOption: 'D',
      explanation: '“Up to my ears” = sangat sibuk, dan “take a rain check” = menunda ajakan ke lain waktu. (A) dan (C) adalah jebakan arti harfiah dari “ears” dan “rain”. (B) tidak disebut.',
    },
    {
      id: 'listening-idioms-q2',
      format: 'listening',
      part: 'A',
      audio: [
        { speaker: 'woman', text: 'How was the statistics quiz?' },
        { speaker: 'man', text: 'A piece of cake. I finished with fifteen minutes to spare.' },
      ],
      prompt: 'What does the man mean?',
      options: {
        A: 'He had a snack before the quiz.',
        B: 'The quiz was easy for him.',
        C: 'He didn’t have enough time.',
        D: 'The quiz lasted only fifteen minutes.',
      },
      correctOption: 'B',
      explanation: '“A piece of cake” = sangat mudah, dan ia bahkan selesai lima belas menit lebih cepat. (A) adalah jebakan arti harfiah “cake”. (C) berlawanan dengan “to spare”, dan (D) salah memakai angka “fifteen”.',
    },
    {
      id: 'listening-idioms-q3',
      format: 'listening',
      part: 'A',
      audio: [
        { speaker: 'man', text: 'We’ve been working on this poster for six hours.' },
        { speaker: 'woman', text: 'Let’s call it a day and finish the rest tomorrow morning.' },
      ],
      prompt: 'What does the woman suggest?',
      options: {
        A: 'Calling a classmate for help.',
        B: 'Working through the night.',
        C: 'Stopping work for now.',
        D: 'Finishing the poster in one more hour.',
      },
      correctOption: 'C',
      explanation: '“Call it a day” = berhenti bekerja untuk hari ini; sisanya dilanjutkan besok. (A) adalah jebakan arti harfiah “call”. (B) dan (D) berlawanan dengan keinginannya untuk berhenti sekarang.',
    },
    {
      id: 'listening-idioms-q4',
      format: 'listening',
      part: 'A',
      audio: [
        { speaker: 'woman', text: 'What was the name of that café you recommended?' },
        { speaker: 'man', text: 'It’s on the tip of my tongue. I think it starts with an M.' },
      ],
      prompt: 'What does the man mean?',
      options: {
        A: 'He can’t quite remember the name.',
        B: 'He burned his tongue at the café.',
        C: 'He doesn’t want to tell her the name.',
        D: 'He is certain the name starts with M.',
      },
      correctOption: 'A',
      explanation: '“On the tip of my tongue” = hampir ingat tetapi belum bisa menyebutkan. (B) adalah jebakan arti harfiah “tongue”. (D) berlebihan karena ia hanya berkata “I think”, bukan yakin.',
    },
    {
      id: 'listening-idioms-q5',
      format: 'listening',
      part: 'A',
      audio: [
        { speaker: 'man', text: 'Are you ready for the chemistry final?' },
        { speaker: 'woman', text: 'Not yet. I really have to hit the books this weekend.' },
      ],
      prompt: 'What does the woman mean?',
      options: {
        A: 'She’s going to sell her old textbooks.',
        B: 'She already feels prepared for the exam.',
        C: 'She needs to return some books to the library.',
        D: 'She needs to study hard.',
      },
      correctOption: 'D',
      explanation: '“Hit the books” = belajar dengan serius. (A) dan (C) adalah jebakan yang mengulang kata “books”. (B) berlawanan dengan “Not yet”.',
    },
  ],
  'suggestions-offers': [
    {
      id: 'listening-suggestions-offers-q1',
      format: 'listening',
      part: 'A',
      audio: [
        { speaker: 'woman', text: 'My laptop keeps freezing whenever I open more than two programs.' },
        { speaker: 'man', text: 'You might want to have the technician at the computer lab take a look at it.' },
      ],
      prompt: 'What does the man suggest?',
      options: {
        A: 'Getting the laptop checked by an expert.',
        B: 'Buying a new laptop.',
        C: 'Opening fewer programs.',
        D: 'Using the computers in the lab.',
      },
      correctOption: 'A',
      explanation: '“You might want to …” adalah saran: membawa laptop ke teknisi untuk diperiksa. (D) adalah jebakan kata sama: “computer lab” disebut sebagai tempat teknisi, bukan tempat memakai komputer. (C) masuk akal tetapi tidak disarankan.',
    },
    {
      id: 'listening-suggestions-offers-q2',
      format: 'listening',
      part: 'A',
      audio: [
        { speaker: 'man', text: 'Would you mind if I borrowed your calculator for the exam?' },
        { speaker: 'woman', text: 'Not at all. I won’t need it until Thursday.' },
      ],
      prompt: 'What does the woman mean?',
      options: {
        A: 'She doesn’t want to lend her calculator.',
        B: 'She needs the calculator for an exam today.',
        C: 'The man may use her calculator.',
        D: 'She doesn’t own a calculator.',
      },
      correctOption: 'C',
      explanation: 'Untuk pertanyaan “Would you mind …?”, jawaban “Not at all” berarti tidak keberatan, jadi pria boleh meminjam. (A) adalah jebakan klasik yang mengira “Not at all” sebagai penolakan. (B) salah karena ia baru membutuhkannya hari Kamis.',
    },
    {
      id: 'listening-suggestions-offers-q3',
      format: 'listening',
      part: 'A',
      audio: [
        { speaker: 'woman', text: 'Do you think Professor Lin will postpone the midterm?' },
        { speaker: 'man', text: 'I wouldn’t count on it. She’s never changed an exam date before.' },
      ],
      prompt: 'What does the man mean?',
      options: {
        A: 'He has counted the days until the exam.',
        B: 'The exam will probably be given as scheduled.',
        C: 'The professor has already postponed the exam.',
        D: 'He isn’t sure when the exam is.',
      },
      correctOption: 'B',
      explanation: '“I wouldn’t count on it” = jangan berharap; karena dosennya tidak pernah mengubah jadwal, ujian kemungkinan tetap sesuai jadwal. (A) adalah jebakan arti harfiah “count”. (C) berlawanan dengan maksud pria.',
    },
    {
      id: 'listening-suggestions-offers-q4',
      format: 'listening',
      part: 'A',
      audio: [
        { speaker: 'man', text: 'How about going to the jazz concert on Saturday?' },
        { speaker: 'woman', text: 'I’d rather see a movie, if that’s OK with you.' },
      ],
      prompt: 'What does the woman mean?',
      options: {
        A: 'She has already seen the movie.',
        B: 'She’d like to go to the concert.',
        C: 'She’s busy on Saturday.',
        D: 'She prefers a different activity.',
      },
      correctOption: 'D',
      explanation: '“I’d rather …” menyatakan pilihan lain: ia lebih suka menonton film daripada konser. (B) berlawanan dengan maksudnya. (C) salah karena ia tetap mau pergi, hanya ke acara berbeda.',
    },
    {
      id: 'listening-suggestions-offers-q5',
      format: 'listening',
      part: 'A',
      audio: [
        { speaker: 'woman', text: 'These boxes are heavier than I expected.' },
        { speaker: 'man', text: 'Here, let me take one of them for you.' },
      ],
      prompt: 'What does the man offer to do?',
      options: {
        A: 'Find a smaller box.',
        B: 'Take the boxes back to the store.',
        C: 'Carry one of the boxes.',
        D: 'Help the woman pack.',
      },
      correctOption: 'C',
      explanation: '“Let me take one of them” adalah tawaran untuk membawakan salah satu kotak. (B) memakai kata “take” dengan makna lain (mengembalikan) dan mengubah “one” menjadi semua kotak. (D) tidak disebut.',
    },
  ],
  'agreement-negatives': [
    {
      id: 'listening-agreement-negatives-q1',
      format: 'listening',
      part: 'A',
      audio: [
        { speaker: 'man', text: 'I can’t stand waiting in line at the registrar’s office.' },
        { speaker: 'woman', text: 'Neither can I. It always takes forever.' },
      ],
      prompt: 'What does the woman mean?',
      options: {
        A: 'She doesn’t mind waiting.',
        B: 'She also dislikes waiting in line.',
        C: 'She has never been to the registrar’s office.',
        D: 'She can’t stand up for very long.',
      },
      correctOption: 'B',
      explanation: '“Neither can I” menyetujui kalimat negatif pria: ia juga tidak tahan mengantre. (A) adalah kebalikannya. (D) adalah jebakan arti harfiah “stand”.',
    },
    {
      id: 'listening-agreement-negatives-q2',
      format: 'listening',
      part: 'A',
      audio: [
        { speaker: 'woman', text: 'That was the most confusing lecture of the semester.' },
        { speaker: 'man', text: 'You can say that again.' },
      ],
      prompt: 'What does the man mean?',
      options: {
        A: 'He wants the woman to repeat herself.',
        B: 'He didn’t attend the lecture.',
        C: 'He thought the lecture was clear.',
        D: 'He completely agrees with the woman.',
      },
      correctOption: 'D',
      explanation: '“You can say that again” = betul sekali, ungkapan setuju kuat. (A) adalah jebakan arti harfiah “say that again”. (C) berlawanan dengan persetujuannya.',
    },
    {
      id: 'listening-agreement-negatives-q3',
      format: 'listening',
      part: 'A',
      audio: [
        { speaker: 'man', text: 'How’s your new apartment?' },
        { speaker: 'woman', text: 'Couldn’t be better. It’s quiet, and it’s right next to campus.' },
      ],
      prompt: 'What does the woman mean?',
      options: {
        A: 'She’s very happy with her apartment.',
        B: 'She wants to find a better apartment.',
        C: 'Her apartment is too far from campus.',
        D: 'Her apartment is noisier than she expected.',
      },
      correctOption: 'A',
      explanation: '“Couldn’t be better” = tidak mungkin lebih baik lagi, jadi ia sangat puas. (B) salah memahami kata “better” dan “not”. (C) dan (D) berlawanan dengan “right next to campus” dan “quiet”.',
    },
    {
      id: 'listening-agreement-negatives-q4',
      format: 'listening',
      part: 'A',
      audio: [
        { speaker: 'woman', text: 'Did you get to talk to your advisor yesterday?' },
        { speaker: 'man', text: 'Hardly. She only had five minutes between meetings.' },
      ],
      prompt: 'What does the man mean?',
      options: {
        A: 'He had a long talk with his advisor.',
        B: 'He didn’t go to his advisor’s office.',
        C: 'He spent very little time with his advisor.',
        D: 'His advisor’s meetings were canceled.',
      },
      correctOption: 'C',
      explanation: '“Hardly” = hampir tidak; ia sempat bertemu, tetapi hanya lima menit. (A) berlawanan. (B) berlebihan karena ia tetap bertemu sebentar, bukan tidak sama sekali. (D) mengulang kata “meetings”.',
    },
    {
      id: 'listening-agreement-negatives-q5',
      format: 'listening',
      part: 'A',
      audio: [
        { speaker: 'man', text: 'Has the bookstore gotten the new edition of the textbook yet?' },
        { speaker: 'woman', text: 'Not until next Monday, they told me.' },
      ],
      prompt: 'What does the woman mean?',
      options: {
        A: 'The textbook will arrive next Monday.',
        B: 'The bookstore got the books last Monday.',
        C: 'The bookstore won’t order the textbook.',
        D: 'She bought the textbook on Monday.',
      },
      correctOption: 'A',
      explanation: '“Not until next Monday” = baru datang Senin depan. (B) mengubah waktunya menjadi masa lalu. (C) salah memahami “not” sebagai penolakan total.',
    },
  ],
  'implied-meaning': [
    {
      id: 'listening-implied-meaning-q1',
      format: 'listening',
      part: 'A',
      audio: [
        { speaker: 'woman', text: 'I thought you were driving home for the long weekend.' },
        { speaker: 'man', text: 'I was planning to, but my car’s still in the repair shop.' },
      ],
      prompt: 'What had the woman assumed?',
      options: {
        A: 'The man’s car was being repaired.',
        B: 'The man would stay on campus.',
        C: 'The man would go home for the weekend.',
        D: 'The man worked at a repair shop.',
      },
      correctOption: 'C',
      explanation: '“I thought you were driving home” menunjukkan anggapan wanita: pria akan pulang akhir pekan. (A) adalah fakta yang baru disampaikan pria, bukan anggapan wanita. (B) adalah kenyataan yang tersirat, bukan asumsi awalnya.',
    },
    {
      id: 'listening-implied-meaning-q2',
      format: 'listening',
      part: 'A',
      audio: [
        { speaker: 'woman', text: 'I went to the art museum yesterday. It’s free on Wednesdays, you know.' },
        { speaker: 'man', text: 'If I’d known that, I would’ve gone with you.' },
      ],
      prompt: 'What does the man mean?',
      options: {
        A: 'He didn’t know the museum was free on Wednesdays.',
        B: 'He went to the museum with the woman.',
        C: 'He prefers to pay for museum tickets.',
        D: 'He visited the museum last Wednesday.',
      },
      correctOption: 'A',
      explanation: 'Conditional tipe 3 “If I’d known …, I would’ve gone” berarti kenyataannya ia tidak tahu dan tidak ikut. (B) dan (D) menganggap isi conditional sebagai fakta.',
    },
    {
      id: 'listening-implied-meaning-q3',
      format: 'listening',
      part: 'A',
      audio: [
        { speaker: 'woman', text: 'Professor Grant said the research paper is due this Friday.' },
        { speaker: 'man', text: 'You mean she’s not giving us an extra week?' },
      ],
      prompt: 'What can be inferred about the man?',
      options: {
        A: 'He has already finished his paper.',
        B: 'He thinks Friday is too late.',
        C: 'He plans to ask the professor for help.',
        D: 'He expected to have more time for the paper.',
      },
      correctOption: 'D',
      explanation: '“You mean …?” menunjukkan kejutan: pria mengira dosen akan memberi tambahan satu minggu. (B) membalik maknanya; ia justru merasa Jumat terlalu cepat. (A) tidak didukung, karena orang yang sudah selesai tidak akan kaget.',
    },
    {
      id: 'listening-implied-meaning-q4',
      format: 'listening',
      part: 'A',
      audio: [
        { speaker: 'man', text: 'I’d like to deposit this check and get some quarters for the laundry machines.' },
        { speaker: 'woman', text: 'Certainly. May I see your account card, please?' },
      ],
      prompt: 'Where does this conversation most likely take place?',
      options: {
        A: 'At a laundromat.',
        B: 'At a bank.',
        C: 'In a grocery store.',
        D: 'At a post office.',
      },
      correctOption: 'B',
      explanation: 'Kata kunci “deposit this check” dan “account card” menunjuk ke bank. (A) adalah jebakan karena “laundry machines” hanya alasan pria menukar uang koin, bukan lokasinya.',
    },
    {
      id: 'listening-implied-meaning-q5',
      format: 'listening',
      part: 'A',
      audio: [
        { speaker: 'woman', text: 'I wish I’d brought my umbrella. Look at that rain!' },
        { speaker: 'man', text: 'The campus store across the street sells them for just a few dollars.' },
      ],
      prompt: 'What will the woman probably do next?',
      options: {
        A: 'Wait inside until the rain stops.',
        B: 'Borrow the man’s umbrella.',
        C: 'Go home to get her umbrella.',
        D: 'Buy an umbrella at the store.',
      },
      correctOption: 'D',
      explanation: '“I wish I’d brought my umbrella” berarti ia tidak membawa payung, dan pria memberi info bahwa toko di seberang menjual payung murah, jadi ia kemungkinan akan membelinya. (B) salah karena pria tidak menawarkan payungnya. (C) tidak masuk akal di tengah hujan.',
    },
  ],
  'part-b-conversations': [
    {
      id: 'listening-part-b-conversations-q1',
      format: 'listening',
      part: 'B',
      prompt: 'What is the conversation mainly about?',
      options: {
        A: 'Finding a job that fits the woman’s class schedule.',
        B: 'How to get a good grade in a biology lab.',
        C: 'The man’s roommate’s experience as a tutor.',
        D: 'Changes to the library’s opening hours.',
      },
      correctOption: 'A',
      explanation: 'Masalahnya adalah jadwal kerja wanita bentrok dengan lab, lalu pria menyarankan pekerjaan di writing center yang jadwalnya fleksibel, dan wanita memutuskan melamar. (C) terlalu sempit karena roommate hanya disebut sekilas. (D) salah: yang berubah adalah jadwal shift wanita, bukan jam buka perpustakaan.',
    },
    {
      id: 'listening-part-b-conversations-q2',
      format: 'listening',
      part: 'B',
      prompt: 'Why is the woman upset at the beginning of the conversation?',
      options: {
        A: 'She failed her biology lab.',
        B: 'She lost her job at the library.',
        C: 'Her work hours now conflict with a class.',
        D: 'Her supervisor gave her extra evening shifts.',
      },
      correctOption: 'C',
      explanation: 'Wanita berkata shift perpustakaannya dipindah ke Selasa dan Kamis pagi, “exactly when my biology lab meets”. (B) berlebihan karena ia tidak kehilangan pekerjaan. (D) bertentangan: shift malam justru sudah penuh.',
    },
    {
      id: 'listening-part-b-conversations-q3',
      format: 'listening',
      part: 'B',
      prompt: 'According to the man, what do new tutors at the writing center receive?',
      options: {
        A: 'Credit for an advanced composition course.',
        B: 'Two weeks of training.',
        C: 'A letter of recommendation.',
        D: 'Only afternoon shifts.',
      },
      correctOption: 'B',
      explanation: 'Pria berkata “they give new tutors two weeks of training before they start”. (C) adalah syarat melamar, bukan sesuatu yang diterima. (D) memindahkan detail tentang roommate pria (yang memilih shift siang) menjadi aturan untuk semua tutor.',
    },
    {
      id: 'listening-part-b-conversations-q4',
      format: 'listening',
      part: 'B',
      prompt: 'Why does the man think the woman would qualify for the position?',
      options: {
        A: 'She has tutored other students before.',
        B: 'She already works at the library.',
        C: 'His roommate recommended her.',
        D: 'She has strong writing skills.',
      },
      correctOption: 'D',
      explanation: 'Pria menyebut ia jurusan English dan mendapat A di advanced composition, dan writing center mencari orang yang “write well”. (A) bertentangan dengan “I’ve never tutored anyone”. (C) tidak pernah disebut.',
    },
    {
      id: 'listening-part-b-conversations-q5',
      format: 'listening',
      part: 'B',
      prompt: 'What will the woman probably do after lunch?',
      options: {
        A: 'Fill out the online application.',
        B: 'Ask a professor to write a letter for her.',
        C: 'Talk to her supervisor at the library.',
        D: 'Visit the writing center.',
      },
      correctOption: 'B',
      explanation: 'Kalimat terakhir: “Professor Okafor might write one for me. I’ll stop by her office right after lunch.” Ia akan menemui dosen untuk meminta surat rekomendasi. (A) mungkin dilakukan nanti, tetapi bukan yang disebut untuk “after lunch”.',
    },
  ],
  'part-c-talks': [
    {
      id: 'listening-part-c-talks-q1',
      format: 'listening',
      part: 'C',
      prompt: 'What is the talk mainly about?',
      options: {
        A: 'How camels survive in hot deserts.',
        B: 'The diet of animals in the southwestern United States.',
        C: 'How engineers design devices that collect water.',
        D: 'How a small desert animal survives with very little water.',
      },
      correctOption: 'D',
      explanation: 'Dosen menyatakan topik hari ini adalah kangaroo rat, lalu menjelaskan dari mana ia mendapat air dan bagaimana ia menghematnya. (A) adalah topik minggu lalu. (C) terlalu sempit karena alat penangkap air hanya disebut sekilas di akhir.',
    },
    {
      id: 'listening-part-c-talks-q2',
      format: 'listening',
      part: 'C',
      prompt: 'According to the speaker, where does the kangaroo rat get most of its water?',
      options: {
        A: 'From dew that forms on desert plants.',
        B: 'From the seeds it eats.',
        C: 'From small pools inside its burrow.',
        D: 'From rain that it collects in its nose.',
      },
      correctOption: 'B',
      explanation: 'Dosen berkata “Most of it comes from its food”, yaitu air metabolik yang dihasilkan saat tubuh mengolah biji kering. (D) mencampur detail “nose” yang sebenarnya tentang mencegah kehilangan air. (A) dan (C) tidak disebut.',
    },
    {
      id: 'listening-part-c-talks-q3',
      format: 'listening',
      part: 'C',
      prompt: 'Why does the kangaroo rat stay in its burrow during the day?',
      options: {
        A: 'To reduce the amount of moisture it loses.',
        B: 'To hide from animals that hunt it.',
        C: 'To guard the seeds it has stored.',
        D: 'To produce more metabolic water.',
      },
      correctOption: 'A',
      explanation: 'Liangnya lebih sejuk dan lembap, “so the animal loses less moisture when it breathes”. (B) mungkin benar di dunia nyata tetapi tidak disebut dalam talk. (C) memakai detail penyimpanan biji yang tidak terkait dengan alasan ini.',
    },
    {
      id: 'listening-part-c-talks-q4',
      format: 'listening',
      part: 'C',
      prompt: 'What does the speaker say about the kangaroo rat’s nasal passages?',
      options: {
        A: 'They help it smell seeds buried underground.',
        B: 'They are shorter than those of other rodents.',
        C: 'They help keep moisture from leaving the body.',
        D: 'They warm the air before it reaches the lungs.',
      },
      correctOption: 'C',
      explanation: 'Saluran hidung yang panjang mendinginkan udara yang dihembuskan sehingga uap air mengembun di dalam hidung “instead of escaping”. (B) bertentangan dengan “long nasal passages”. (D) membalik fungsinya: udara didinginkan, bukan dihangatkan.',
    },
    {
      id: 'listening-part-c-talks-q5',
      format: 'listening',
      part: 'C',
      prompt: 'What will the students probably do before the next class?',
      options: {
        A: 'Read a chapter about desert plants.',
        B: 'Visit a desert research station.',
        C: 'Write a report on kangaroo rats.',
        D: 'Review last week’s lecture on camels.',
      },
      correctOption: 'A',
      explanation: 'Kalimat penutup: “For Thursday, please read the chapter on desert plants.” (C) dan (D) memakai topik dari talk, tetapi bukan tugas yang diberikan.',
    },
  ],
  'note-taking': [
    {
      id: 'listening-note-taking-q1',
      format: 'listening',
      part: 'C',
      prompt: 'What is the main purpose of the talk?',
      options: {
        A: 'To compare glaciers in different parts of the world.',
        B: 'To describe how glaciers change the landscape.',
        C: 'To explain the stages by which a glacier forms.',
        D: 'To explain why snowflakes have points.',
      },
      correctOption: 'C',
      explanation: 'Dosen membuka dengan “follow the steps by which ordinary snow becomes glacial ice” dan menutup dengan rangkuman tahapannya. (B) adalah topik minggu depan. (D) terlalu sempit karena ujung kepingan salju hanya satu detail.',
    },
    {
      id: 'listening-note-taking-q2',
      format: 'listening',
      part: 'C',
      prompt: 'According to the speaker, what is firn?',
      options: {
        A: 'Snow that has turned into denser grains after about a year.',
        B: 'Ice that has begun to flow downhill.',
        C: 'Snow that has just fallen.',
        D: 'The blue ice at the bottom of a glacier.',
      },
      correctOption: 'A',
      explanation: 'Dosen berkata “After about a year, this grainy material is called firn”, dan firn dua kali lebih padat daripada salju baru. (B) adalah definisi glacier, tahap terakhir. (C) berlawanan karena firn bukan salju baru.',
    },
    {
      id: 'listening-note-taking-q3',
      format: 'listening',
      part: 'C',
      prompt: 'According to the speaker, what causes the air to be forced out of the firn?',
      options: {
        A: 'Strong winds near the poles.',
        B: 'Melting during the summer months.',
        C: 'The movement of the glacier downhill.',
        D: 'Pressure from the snow piled above it.',
      },
      correctOption: 'D',
      explanation: 'Sinyal akibat: “As more snow piles on top, the firn is squeezed even harder. As a result, most of the air is forced out.” Penyebabnya adalah tekanan dari lapisan di atas. (C) salah urutan: glacier baru bergerak setelah es terbentuk.',
    },
    {
      id: 'listening-note-taking-q4',
      format: 'listening',
      part: 'C',
      prompt: 'Why does the speaker mention a river?',
      options: {
        A: 'To explain where glacial ice gets its water.',
        B: 'To contrast its speed with that of a glacier.',
        C: 'To describe what happens when a glacier melts.',
        D: 'To give an example of a place where firn forms.',
      },
      correctOption: 'B',
      explanation: 'Sinyal “In contrast to a river …” menunjukkan perbandingan kecepatan: sungai bisa beberapa kilometer per jam, glacier hanya beberapa sentimeter sampai sekitar satu meter per hari. (A) dan (C) tidak dibahas dalam talk.',
    },
    {
      id: 'listening-note-taking-q5',
      format: 'listening',
      part: 'C',
      prompt: 'What will the class discuss next week?',
      options: {
        A: 'Why glacial ice is denser than firn.',
        B: 'How snow forms in clouds.',
        C: 'The effects of glaciers on the land.',
        D: 'How fast rivers flow compared with glaciers.',
      },
      correctOption: 'C',
      explanation: 'Kalimat terakhir: “Next week we’ll look at what glaciers do to the land they pass over.” (A) dan (D) berkaitan dengan isi kuliah hari ini, bukan topik minggu depan.',
    },
  ],
}
