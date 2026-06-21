// Function pembuat bank
function buatBank(namaBank) {
    let nomorRekening = 1;
    const rekening = [];
    const transaksi = [];

    return {
        // Membuat rekening baru
        buatRekening(namaPemilik) {
            const data = {
                nomor: nomorRekening++,
                nama: namaPemilik,
                saldo: 0
            };

            rekening.push(data);

            transaksi.push({
                waktu: new Date(),
                jenis: "Buat Rekening",
                rekening: data.nomor
            });

            return data.nomor;
        },

        // Setor uang
        setor(noRekening, jumlah) {
            const akun = rekening.find(r => r.nomor === noRekening);

            if (akun) {
                akun.saldo += jumlah;

                transaksi.push({
                    waktu: new Date(),
                    jenis: "Setor",
                    rekening: noRekening,
                    jumlah
                });
            }
        },

        // Tarik uang
        tarik(noRekening, jumlah) {
            const akun = rekening.find(r => r.nomor === noRekening);

            if (akun && akun.saldo >= jumlah) {
                akun.saldo -= jumlah;

                transaksi.push({
                    waktu: new Date(),
                    jenis: "Tarik",
                    rekening: noRekening,
                    jumlah
                });
            }
        },

        // Transfer uang
        transfer(dari, ke, jumlah) {
            const pengirim = rekening.find(r => r.nomor === dari);
            const penerima = rekening.find(r => r.nomor === ke);

            if (
                pengirim &&
                penerima &&
                pengirim.saldo >= jumlah
            ) {
                pengirim.saldo -= jumlah;
                penerima.saldo += jumlah;

                transaksi.push({
                    waktu: new Date(),
                    jenis: "Transfer",
                    dari,
                    ke,
                    jumlah
                });
            }
        },

        // Menampilkan laporan
        laporan() {
            console.log("=== BANK", namaBank, "===");
            console.log("Data Rekening:");
            console.log(rekening);

            console.log("Riwayat Transaksi:");
            console.log(transaksi);
        }
    };
}

// Penggunaan
const bank = buatBank("Bank Mini");

const rek1 = bank.buatRekening("Fikri");
const rek2 = bank.buatRekening("Budi");

bank.setor(rek1, 100000);
bank.transfer(rek1, rek2, 25000);
bank.tarik(rek2, 5000);

bank.laporan();
// hasil nomer 03 //
//=== BANK Bank Mini ===
//Data Rekening:
//[
 // { nomor: 1, nama: 'Fikri', saldo: 75000 },
  //{ nomor: 2, nama: 'Budi', saldo: 20000 }
//]
//Riwayat Transaksi:
//[
 // {
   // waktu: 2026-06-20T02:59:16.481Z,
   // jenis: 'Buat Rekening',
   // rekening: 1
  //},
  //{
  //  waktu: 2026-06-20T02:59:16.482Z,
  //  jenis: 'Buat Rekening',
  //  rekening: 2
  //},
  //{
  //  waktu: 2026-06-20T02:59:16.482Z,
  //  jenis: 'Setor',
  //  rekening: 1,
  //  jumlah: 100000
  //},
  //{
  //  waktu: 2026-06-20T02:59:16.482Z,
  //  jenis: 'Transfer',
  //  dari: 1,
  //  ke: 2,
  //  jumlah: 25000
  //},
  //{
  //  waktu: 2026-06-20T02:59:16.482Z,
  //  jenis: 'Tarik',
  //  rekening: 2,
  //  jumlah: 5000
  //}
//]