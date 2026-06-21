// Data awal peserta (tetap sama, tidak diubah langsung)
const peserta = [
  {
    nama: "Ari",
    tanggalLahir: "2007-03-15",
    nilai: [80, 90, 75],
    penghasilanOrtu: 3500000
  },
  {
    nama: "Bima",
    tanggalLahir: "2006-08-22",
    nilai: [60, 70, 85],
    penghasilanOrtu: 1500000
  },
  {
    nama: "Citra",
    tanggalLahir: "2007-01-10",
    nilai: [95, 88, 92],
    penghasilanOrtu: 7000000
  }
];

// 1. SCOPE & CLOSURE: Membuat pembungkus sistem agar variabel di dalamnya aman
function buatSistemBeasiswa() {
  const TAHUN_SEKARANG = 2026; // Variabel lokal di dalam scope fungsi

  // HOISTING: Fungsi utama ini dikembalikan dan bisa mendeteksi fungsi di bawahnya
  return function(daftarPeserta) {
    // SPREAD OPERATOR: Menyalin data array agar data asli tidak rusak
    const salinanPeserta = [...daftarPeserta];
    const hasilSeleksi = [];

    // Loop standar untuk memproses setiap peserta satu per satu
    for (let i = 0; i < salinanPeserta.length; i++) {
      // DESTRUCTURING: Membongkar properti objek peserta
      const { nama, tanggalLahir, nilai, penghasilanOrtu } = salinanPeserta[i];

      // DATE OBJECT: Menghitung umur
      const tglLahirObj = new Date(tanggalLahir);
      const umur = TAHUN_SEKARANG - tglLahirObj.getFullYear();

      // REST PARAMETER & SPREAD: Menghitung rata-rata nilai secara manual
      function hitungRata(...semuaNilai) {
        let total = 0;
        for (let j = 0; j < semuaNilai.length; j++) {
          total += semuaNilai[j];
        }
        return total / semuaNilai.length;
      }
      const rataNilai = hitungRata(...nilai); // Menggunakan spread untuk memecah array

      // NUMBER METHOD: Membatasi angka desimal
      const rataNilaiFix = Number(rataNilai.toFixed(2));

      // LOGIKA SELEKSI (IF-ELSE) & STRING METHOD (Penggabungan String)
      let status = "Lolos Seleksi";
      let alasan = "";
      let poinFinansial = 0;

      // Menentukan poin finansial berdasarkan penghasilan orang tua
      if (penghasilanOrtu <= 1500000) {
        poinFinansial = 100;
      } else if (penghasilanOrtu <= 4000000) {
        poinFinansial = 75;
      } else {
        poinFinansial = 40;
      }

      // Validasi kriteria
      if (umur > 20) {
        status = "Gagal Seleksi";
        alasan += "Usia melebihi 20 tahun. ";
      }
      if (rataNilaiFix < 75) {
        status = "Gagal Seleksi";
        alasan += "Rata-rata nilai di bawah 75. ";
      }

      // Hitung Skor Akhir jika lolos kualifikasi
      let skorAkhir = 0;
      if (status === "Lolos Seleksi") {
        skorAkhir = (rataNilaiFix * 0.7) + (poinFinansial * 0.3);
        skorAkhir = Number(skorAkhir.toFixed(2));
        alasan = "Lolos kualifikasi dengan nilai akademik dan finansial yang baik.";
      }

      // Masukkan hasil data baru ke array kosong
      hasilSeleksi.push({
        nama: nama,
        skorAkhir: skorAkhir,
        status: status,
        alasan: alasan
      });
    }

    // MENCARI 1 PESERTA TERBAIK MANUAL (Menggunakan loop biasa, bukan .sort)
    let terbaik = hasilSeleksi[0];
    for (let k = 1; k < hasilSeleksi.length; k++) {
      if (hasilSeleksi[k].skorAkhir > terbaik.skorAkhir) {
        terbaik = hasilSeleksi[k];
      }
    }

    // Mengembalikan hasil akhir
    return {
      ranking: hasilSeleksi,
      pesertaTerbaik: terbaik
    };
  };
}

// EKSEKUSI PROGRAM
const jalankanSeleksi = buatSistemBeasiswa();
const hasil = jalankanSeleksi(peserta);

// MENAMPILKAN HASIL MENGGUNAKAN CONSOLE.LOG()
console.log("=== REKAP SELEKSI BEASISWA ===");
for (let m = 0; m < hasil.ranking.length; m++) {
  const p = hasil.ranking[m];
  console.log(`Nama: ${p.nama} | Status: ${p.status} | Skor: ${p.skorAkhir}`);
  console.log(`Alasan: ${p.alasan}\n`);
}

console.log("-----------------------------------------");
// ARRAY DESTRUCTURING untuk mengambil nama dari objek terbaik
const { nama: namaPemenang } = hasil.pesertaTerbaik;
console.log(`★ PESERTA TERBAIK: ${namaPemenang} ★`);
console.log("=========================================");
// hasil nomer 01 //
//=== REKAP SELEKSI BEASISWA ===
//Nama: Ari | Status: Lolos Seleksi | Skor: 79.67
//Alasan: Lolos kualifikasi dengan nilai akademik dan finansial yang baik.

//Nama: Bima | Status: Gagal Seleksi | Skor: 0
//Alasan: Rata-rata nilai di bawah 75. 

//Nama: Citra | Status: Lolos Seleksi | Skor: 76.17
//Alasan: Lolos kualifikasi dengan nilai akademik dan finansial yang baik.

//-----------------------------------------
//★ PESERTA TERBAIK: Ari ★
//=========================================