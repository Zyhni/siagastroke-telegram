// src/content.js

export const MENU_TEXT = `
🧠 Halo! Saya Siaga
Bapak/Ibu lagi pengen belajar apa nih? 😊

Silakan pilih menu berikut:

1. Apa itu stroke?
2. Apa saja gejala stroke?
3. Apa saja faktor risiko stroke?
4. Apa yang harus dilakukan jika merasakan gejala-gejala stroke?
5. Bagaimana cara mencegah stroke terutama pada penderita hipertensi?

Ketik angka atau kata kunci.
Contoh : "2" atau "gejala"
`;

// =========================
// MATERI UTAMA (teks persis versi kamu)
// =========================
export const MAIN_ANSWERS = {
  stroke_def:
`Stroke adalah kondisi yang terjadi ketika pasokan darah ke otak mengalami gangguan atau berkurang akibat penyumbatan (stroke iskemik) atau pecahnya pembuluh darah (stroke hemoragik). Tanpa pasokan darah, otak tidak akan mendapatkan asupan oksigen dan nutrisi, sehingga sel-sel pada sebagian area otak akan mati. Kondisi ini menyebabkan bagian tubuh yang dikendalikan oleh area otak yang rusak tidak dapat berfungsi dengan baik.`,

  stroke_symptoms:
`Gejala stroke menurut kemenkes adalah seperti yang tercantum pada gambar.

Lebih luas, gejala stroke yang lain meliputi:
1. Bingung (terhadap tempat, waktu, atau orang)
2. Penglihatan ganda
3. Lemah pada salah satu sisi tubuh
4. Mati rasa (lumpuh pada satu sisi wajah)
5. Kehilangan keseimbangan (misalnya langkah kaki yang tidak seimbang seperti mau terjatuh)
6. Sulit berjalan
7. Sakit kepala parah secara tiba-tiba
8. Berbicara yang tidak jelas dan membingungkan
9. Pusing secara tiba-tiba yang tidak bisa dijelaskan
10. Ada masalah koordinasi (gemetar/ tremor, gerakan bola mata tidak normal)

Ketik kata sesuai gejala untuk penjelasan lebih lanjut.`,

  stroke_risks:
`Mengidentifikasi faktor risiko stroke perlu dilakukan sedini mungkin. Beberapa risiko stroke yaitu:
1. Konsumsi alkohol berlebihan lebih dari 2 gelas setiap hari
2. Detak jantung tidak teratur
3. Tekanan darah tinggi (hipertensi)
4. Kencing manis (diabetes melitus)
5. Kolesterol darah yang tinggi
6. Kurangnya aktivitas fisik
7. Kelebihan berat badan lebih dari 20 pon (9,072 kg) dari berat badan normal
8. Punya riwayat mengalami serangan jantung
9. Merokok
10. Punya riwayat penyakit vena leher atau penyempitan pembuluh darah

Ketik kata sesuai faktor untuk penjelasan lebih lanjut.`,

  stroke_first_aid:
`Apabila merasakan gejala-gejala stroke, jangan menunggu atau berharap gejala akan hilang sendiri. Hubungi RS terdekat atau layanan kesehatan yang tersedia 24 jam. Jika Anda sedang bersama seseorang yang menunjukkan gejala stroke, tetaplah bersama orang tersebut sampai ambulans datang. Catat waktu ketika gejala pertama kali muncul dan berikan informasi ini kepada tenaga medis/kesehatan.`,

  stroke_prevention:
`Pencegahan stroke terutama pada penderita hipertensi dapat dilakukan dengan mengubah gaya hidup:
• Manajemen tekanan darah, gula darah, dan kolesterol
• Batasi garam < 1.800 mg/hari (± ¾ sdt) untuk lansia hipertensi
• Pola diet sehat (buah, sayur, susu rendah/tanpa lemak)
• Aktivitas fisik sedang–berat minimal 150 menit/minggu (jalan cepat, bersepeda, resistensi, berkebun)
• Jika obesitas, targetkan penurunan berat badan
• Kurangi stres`
};

// =========================
// SUB GEJALA: keyword-based (bisa kalimat natural)
// =========================
export const SYMPTOMS = [
  {
    keywords: ["bingung", "linglung", "tidak sadar", "penurunan kesadaran"],
    reply:
`Penderita stroke biasanya mengalami penurunan kesadaran yang disebabkan oleh kondisi hipoksia otak akibat sumbatan pembuluh darah atau pecahnya pembuluh darah. Kondisi ini memunculkan gejala bingung pada pasien stroke`
  },
  {
    keywords: ["penglihatan ganda", "diplopia", "double vision", "penglihatan dobel"],
    reply:
`Penglihatan ganda adalah kondisi posisi mata tidak fokus pada objek yang sama. Stroke dapat merusak saraf halus yang mengontrol gerakan mata sehingga menyebabkan sejumlah masalah pada pergerakan mata (Diplopia - an Overview | ScienceDirect Topics, n.d.)`
  },
  {
    keywords: ["lemah", "lemas", "tidak kuat", "kelemahan"],
    reply:
`Stroke membuat aliran darah terhenti dan apabila menyerang pada salah satu bagian otak yang bertugas mengatur pergerakan tubuh, maka bagian tersebut akan rusak sehingga sinyal ke otot berkurang/hilang (Ropper et al., 2023)`
  },
  {
    keywords: ["mati rasa", "kebas", "baal", "wajah turun", "mulut mencong"],
    reply:
`Stroke dapat merusak bagian otak yang mengatur gerakan wajah sehingga sinyal ke otot wajah terputus sehingga satu sisi wajah melemah. Gejala ini membuat seseorang cenderung sering kesulitan atau tersedak untuk minum (Kandel et al., 2021)`
  },
  {
    keywords: ["keseimbangan", "tidak seimbang", "sempoyongan", "terjatuh", "jatuh"],
    reply:
`Jika stroke terjadi pada otak kecil atau batang otak, yang merupakan area yang mengontrol keseimbangan di otak, kehilangan keseimbangan dapat terjadi (Kandel et al., 2021)`
  },
  {
    keywords: ["sulit berjalan", "susah jalan", "tidak bisa jalan", "berjalan", "jalan sempoyongan"],
    reply:
`Karena adanya kelemahan pada satu sisi tubuh pada penderita stroke, kaki menjadi kaku dan sulit ditekuk sehingga koordinasi otot tungkai kaki menjadi non aktif yang menyebabkan sulit berjalan (Ropper et al., 2023)`
  },
  {
    keywords: ["sakit kepala", "kepala sakit", "nyeri kepala"],
    reply:
`Sakit kepala akibat stroke biasanya datang secara tiba-tiba karena pecahnya pembuluh darah sehingga terjadi peningkatan tekanan di dalam kepala yang meningkat (Doerfer et al., 2025)`
  },
  {
    keywords: ["bicara", "pelo", "ngomong tidak jelas", "sulit bicara", "bicara tidak jelas"],
    reply:
`Gejala ini terjadi karena area otak yang mengatur bicara tidak dialirkan darah sehingga otot lidah, bibir, dan rahang sulit dikendalikan (Ropper et al., 2023)`
  },
  {
    keywords: ["pusing", "vertigo", "kepala berputar"],
    reply:
`Saat stroke mengenai sistem otak yang mengatur keseimbangan, maka integrasi sinyal keseimbangan terganggu sehingga bisa memunculkan vertigo bahkan mual (Kandel et al., 2021)`
  },
  {
    keywords: ["tremor", "gemetar", "masalah koordinasi", "koordinasi", "bola mata tidak normal"],
    reply:
`Tremor pada pasien stroke terjadi karena terjadinya kerusakan pada bagian otak ‘serebelum’ yang membuat gerakan menjadi tidak terkoordinasi (Kandel et al., 2021)`
  }
];

// =========================
// SUB FAKTOR RISIKO: keyword-based
// =========================
export const RISKS = [
  {
    keywords: ["alkohol", "minum keras", "mabuk"],
    reply:
`Mengonsumsi alkohol secara berlebihan dapat merusak pembuluh darah serta menaikkan tekanan darah yang dapat memicu stroke.`
  },
  {
    keywords: ["detak jantung", "jantung tidak teratur", "aritmia"],
    reply:
`Detak jantung yang tidak teratur bisa membentuk gumpalan darah yang dapat menyumbat pembuluh darah ke otak. (Ropper et al., 2023)`
  },
  {
    keywords: ["hipertensi", "tekanan darah tinggi", "tensi tinggi"],
    reply:
`Akibat dari tekanan darah yang tinggi bisa membuat pembuluh darah cepat rusak dan pecah. (Ropper et al., 2023)`
  },
  {
    keywords: ["diabetes", "kencing manis", "gula darah tinggi"],
    reply:
`Gula darah yang tinggi dapat membuat darah semakin mengental sehingga pembuluh darah mengalami kerusakan yang menyebabkan penyumbatan (Ropper et al., 2023)`
  },
  {
    keywords: ["kolesterol", "kolesterol tinggi"],
    reply:
`Penumpukan kolesterol dapat menyempitkan pembuluh darah bahkan membuat pembuluh darah pecah sehingga beresiko besar menyebabkan stroke (Ropper et al., 2023)`
  },
  {
    keywords: ["aktivitas fisik", "kurang aktivitas", "jarang olahraga", "mager"],
    reply:
`Aktivitas fisik yang kurang dapat mempengaruhi frekuensi denyut jantung menjadi lebih tinggi sehingga otot jantung harus bekerja lebih keras yang membuat tekanan darah meningkat yang dapat meningkatkan risiko stroke.`
  },
  {
    keywords: ["kelebihan berat badan", "obesitas", "gemuk", "berat badan berlebih"],
    reply:
`Kelebihan berat badan meningkatkan risiko stroke karena membuat tekanan darah, gula darah, dan kolesterol mudah naik, sehingga pembuluh darah lebih cepat rusak atau tersumbat.`
  },
  {
    keywords: ["serangan jantung", "riwayat jantung", "jantung"],
    reply:
`Serangan jantung menandakan bahwa adanya gangguan pada pembuluh darah. Apabila terjadi pada pembuluh darah yang memasok darah menuju otak, dapat memicu terjadinya stroke.`
  },
  {
    keywords: ["merokok", "rokok", "perokok"],
    reply:
`Merokok dapat menyebabkan darah menjadi lebih kental sehingga menyebabkan risiko pembentukan gumpalan darah yang bisa menyumbat aliran darah ke otak.`
  },
  {
    keywords: ["pembuluh darah", "penyempitan pembuluh", "vena leher", "pembuluh menyempit"],
    reply:
`Pembuluh darah yang sudah menyempit membuat darah mudah tersumbat dan menghambat aliran darah ke otak.`
  }
];

// =========================
// MATERI CADANGAN: pelindung (keyword-based)
// =========================
export const BACKUP = [
  {
    keywords: ["jarum", "tusuk", "menusuk", "ditusuk"],
    reply:
`Tidak boleh menusukkan jarum pada pasien stroke. Faktanya, stroke terjadi karena sumbatan atau pecahnya pembuluh darah otak, bukan pada pembuluh darah tepi anggota tubuh lainnya.

Terdapat 2 potensi berbahaya akibat mitos ini:
a. Respon nyeri akibat tusukan jarum dapat berpotensi meningkatkan tekanan darah yang berisiko memperburuk stroke itu sendiri.
b. Proses penusukan menimbulkan luka dan dapat menyebabkan infeksi, apalagi jika jarumnya tidak steril.`
  }
];

// Gambar untuk menu 2 (gejala)
export const IMAGE_PATHS = {
  symptoms: "src/image/stroke.png"
};