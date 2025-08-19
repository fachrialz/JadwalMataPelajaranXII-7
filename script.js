function showSlide2() {

  document.getElementById("slide2").scrollIntoView({ behavior: "smooth" });

}

const jadwal = {

  Senin: [

    ["06.45 - 07.30", "UPACARA"],

    ["07.30 - 09.45", "PEMINATAN"],

    ["09.45 - 10.10", "ISTIRAHAT"],

    ["10.10 - 11.40", "PEMINATAN"],

    ["11.40 - 12.20", "ISTIRAHAT"],

    ["12.20 - 13.40", "PKWU"],

    ["13.40 - 15.00", "SEJARAH"]

  ],

  Selasa: [

    ["06.45 - 09.45", "PEMINATAN"],

    ["09.45 - 10.10", "ISTIRAHAT"],

    ["10.10 - 10.55", "PEMINATAN"],

    ["10.55 - 11.40", "MTK WAJIB"],

    ["11.40 - 12.20", "ISTIRAHAT"],

    ["12.20 - 13.40", "MTK WAJIB"],

    ["13.40 - 14.20", "B. INDONESIA"],

    ["14.20 - 15.00", "B. SUNDA"]

  ],

  Rabu: [

    ["06.45 - 08.15", "SENI BUDAYA"],

    ["08.15 - 09.45", "B. INGGRIS"],

    ["09.45 - 10.10", "ISTIRAHAT"],

    ["10.10 - 10.55", "BK"],

    ["10.55 - 11.40", "PEMINATAN"],

    ["11.40 - 12.20", "ISTIRAHAT"],

    ["12.20 - 15.00", "PEMINATAN"]

  ],

  Kamis: [

    ["06.45 - 09.00", "OLAHRAGA"],

    ["09.00 - 09.45", "B. INGGRIS"],

    ["09.45 - 10.10", "ISTIRAHAT"],

    ["10.10 - 11.40", "PEMINATAN"],

    ["11.40 - 12.20", "ISTIRAHAT"],

    ["12.20 - 14.20", "PEMINATAN"],

    ["14.20 - 15.00", "PAK"]

  ],

  Jumat: [

    ["06.45 - 08.15", "PAI"],

    ["08.15 - 09.45", "B. INDONESIA"],

    ["09.45 - 10.10", "ISTIRAHAT"],

    ["10.10 - 11.40", "PKN"]

  ]

};

function tampilkanJadwal(hari) {

  const container = document.getElementById("jadwal-container");

  const rows = jadwal[hari].map(([jam, pelajaran]) => `<tr><td>${jam}</td><td>${pelajaran}</td></tr>`).join("");

  container.innerHTML = `

    <h3>Jadwal Hari ${hari}</h3>

    <table>

      <thead><tr><th>Jam</th><th>Mata Pelajaran</th></tr></thead>

      <tbody>${rows}</tbody>

    </table>

  `;

}