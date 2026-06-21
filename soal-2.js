// Function analisisDokumen dengan Rest Parameter
function analisisDokumen(...input) {
  // Jika tidak ada input atau string kosong
  const teks = input[0] || "";

  // 1. Jumlah karakter → length
  const jumlahKarakter = teks.length;

  // 2. Jumlah kata → split spasi, filter kata kosong
  const kataArray = teks.trim().split(/\s+/).filter(k => k !== "");
  const jumlahKata = kataArray.length;

  // 3. Jumlah kalimat → split titik, filter kosong
  const kalimatArray = teks.split(".").filter(k => k.trim() !== "");
  const jumlahKalimat = kalimatArray.length;

  // 4. Cari angka → regex
  const angkaArray = teks.match(/\d+/g) || [];
  const angkaNumber = angkaArray.map(num => Number(num));
  const jumlahAngka = angkaNumber.length;

  // 5. Angka terbesar & terkecil → gunakan Math.max / Math.min
  const angkaTerbesar = jumlahAngka > 0 ? Math.max(...angkaNumber) : null;
  const angkaTerkecil = jumlahAngka > 0 ? Math.min(...angkaNumber) : null;

  // 6. Kata terpanjang → gunakan reduce
  const kataTerpanjang = jumlahKata > 0 
    ? kataArray.reduce((a, b) => (b.length > a.length ? b : a)) 
    : null;

  // 7. Rata-rata panjang kata
  const totalPanjangKata = kataArray.reduce((sum, k) => sum + k.length, 0);
  const rataRataPanjangKata = jumlahKata > 0 
    ? (totalPanjangKata / jumlahKata).toFixed(2) 
    : 0;

  // Return object hasil analisis
  return {
    jumlahKarakter,
    jumlahKata,
    jumlahKalimat,
    jumlahAngka,
    angkaTerbesar,
    angkaTerkecil,
    kataTerpanjang,
    rataRataPanjangKata
  };
}

// Contoh penggunaan
const hasil = analisisDokumen("JavaScript 2026 sangat populer. Pada tahun 2025 pengguna meningkat 35%.");
console.log(hasil);

// Tes jika kosong
console.log(analisisDokumen());
console.log(analisisDokumen(""));
// hasil nomer 2 //
//{
  //jumlahKarakter: 71,
  //jumlahKata: 10,
  //jumlahKalimat: 2,
  //jumlahAngka: 3,
  //angkaTerbesar: 2026,
  //angkaTerkecil: 35,
  //kataTerpanjang: 'JavaScript',
  //rataRataPanjangKata: '6.20'
//}
//{
  //jumlahKarakter: 0,
  //jumlahKata: 0,
  //jumlahKalimat: 0,
  //jumlahAngka: 0,
  //angkaTerbesar: null,
  //angkaTerkecil: null,
  //kataTerpanjang: null,
  //rataRataPanjangKata: 0
//}
//{
//  jumlahKarakter: 0,
//  jumlahKata: 0,
//  jumlahKalimat: 0,
//  jumlahAngka: 0,
//  angkaTerbesar: null,
//  angkaTerkecil: null,
//  kataTerpanjang: null,
//  rataRataPanjangKata: 0
//}