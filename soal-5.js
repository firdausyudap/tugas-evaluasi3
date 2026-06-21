const pesertaAwal = [
  { nama: "Ari", nilai: [90, 80, 85] },
  { nama: "Bima", nilai: [100, 60, 70] },
  { nama: "Citra", nilai: [95, 90, 88] }
];

function buatLeaderboard(data) {
  // --- CLOSURE: Data internal yang tidak bisa diakses langsung dari luar ---
  // Menggunakan Spread Operator untuk menyalin data agar data asli tidak berubah
  let daftarPeserta = data.map(p => ({ ...p }));
  let logAktivitas = [];

  // Helper untuk mencatat riwayat (menggunakan Date Object)
  const catatLog = (pesan) => {
    const waktu = new Date().toLocaleString("id-ID");
    logAktivitas.push(`[${waktu}] ${pesan}`);
  };

  // Mencatat inisialisasi awal
  catatLog("Sistem Leaderboard diinisialisasi.");

  // Mengembalikan Object dengan Method (Interface luar)
  return {
    // 1. Tambah Peserta menggunakan Rest Parameter
    tambahPeserta: (...pesertaBaru) => {
      daftarPeserta = [...daftarPeserta, ...pesertaBaru];
      catatLog(`Menambah ${pesertaBaru.length} peserta baru.`);
    },

    // 2. Hapus Peserta berdasarkan nama
    hapusPeserta: (nama) => {
      daftarPeserta = daftarPeserta.filter(p => p.nama !== nama);
      catatLog(`Menghapus peserta bernama ${nama}.`);
    },

    // 3. Ubah Nilai (Destructuring pada parameter)
    ubahNilai: (namaTarget, nilaiBaru) => {
      daftarPeserta = daftarPeserta.map(p => 
        p.nama === namaTarget ? { ...p, nilai: nilaiBaru } : p
      );
      catatLog(`Mengubah nilai peserta ${namaTarget}.`);
    },

    // 4. Fitur Ranking (Otomatis menghitung rata-rata dan mengurutkan)
    ranking: () => {
      console.log("\n--- PERINGKAT SAAT INI ---");
      const hasilPeringkat = daftarPeserta
        .map(({ nama, nilai }) => {
          // Menghitung rata-rata menggunakan reduce
          const rataRata = nilai.reduce((a, b) => a + b, 0) / nilai.length;
          return { nama, rataRata: rataRata.toFixed(1) };
        })
        // Mengurutkan dari yang tertinggi (Spread digunakan agar tidak merusak data internal)
        .sort((a, b) => b.rataRata - a.rataRata);

      hasilPeringkat.forEach(({ nama, rataRata }, index) => {
        console.log(`${index + 1}. ${nama} - Rata-rata: ${rataRata}`);
      });
    },

    // 5. Menampilkan Riwayat
    riwayat: () => {
      console.log("\n--- RIWAYAT AKTIVITAS ---");
      logAktivitas.forEach(log => console.log(log));
    }
  };
}

// --- EKSEKUSI PROGRAM ---

const leaderboard = buatLeaderboard(pesertaAwal);

// Operasi 1: Lihat Ranking Awal
leaderboard.ranking();

// Operasi 2: Tambah Peserta Baru (Menggunakan Rest Parameter)
leaderboard.tambahPeserta({ nama: "Deni", nilai: [90, 95, 92] });

// Operasi 3: Ubah Nilai Bima
leaderboard.ubahNilai("Bima", [80, 85, 90]);

// Operasi 4: Hapus Ari
leaderboard.hapusPeserta("Ari");

// Operasi 5: Lihat Ranking Akhir & Riwayat
leaderboard.ranking();
leaderboard.riwayat();

// Bukti Immutability (Data asli tidak berubah)
console.log("\nData Asli Tetap Aman:", pesertaAwal.length === 3);