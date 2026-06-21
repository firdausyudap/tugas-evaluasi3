// Kita panggil dulu fungsi ini (demonstrasi hoisting fungsi deklarasi)
greetCustomer("   john doe   ");

// Buat instance sistem rental
const rentalSystem = createRentalSystem();

// Tambah beberapa mobil sekaligus (Rest Parameter)
rentalSystem.addCars(
  { id: 1, make: "Toyota", model: "Avanza", dailyRate: 300000 },
  { id: 2, make: "Honda", model: "Jazz",   dailyRate: 400000 },
  { id: 3, make: "Suzuki", model: "Ertiga", dailyRate: 350000 }
);

// Tampilkan daftar mobil yang masih tersedia
console.log(">> Available cars:");
console.log(rentalSystem.listAvailableCars());

// Customer menyewa mobil
const receipt = rentalSystem.rentCar("  alice  ", 2, "2024-06-01", "2024-06-05");
console.log("\n>> Rental Receipt:");
console.log(receipt);

/* ===========================
   IMPLEMENTASI SISTEM RENTAL
   =========================== */

// Hoisted function declaration
function createRentalSystem() {
  // PRIVATE state (Closure)
  const cars    = [];
  const rentals = [];

  return {
    // Rest Parameter untuk menambah banyak mobil
    addCars: function(...newCars) {
      newCars.forEach(car => {
        // Spread Operator untuk menambahkan properti default 'available'
        const fullCar = { available: true, ...car };
        cars.push(fullCar);
      });
    },

    // Tampilkan mobil yang tersedia
    listAvailableCars: function() {
      return cars
        .filter(car => car.available)
        .map(car => {
          // Destructuring untuk ambil properti
          const { id, make, model, dailyRate } = car;
          // Number Method untuk format angka
          const rateStr = dailyRate.toLocaleString("id-ID");
          return `${id}. ${make} ${model} — Rp${rateStr}/hari`;
        });
    },

    // Proses penyewaan mobil
    rentCar: function(customerName, carId, fromDateStr, toDateStr) {
      // String Method trim untuk bersihkan input
      const name = customerName.trim();

      // Cari index mobil yang tersedia
      const idx = cars.findIndex(c => c.id === carId && c.available);
      if (idx === -1) {
        console.log(`Mobil dengan ID ${carId} tidak tersedia.`);
        return null;
      }

      // Tandai sebagai sudah disewa
      const car = cars[idx];
      car.available = false;

      // Date Object untuk hitung jumlah hari
      const fromDate = new Date(fromDateStr);
      const toDate   = new Date(toDateStr);
      const msPerDay = 1000 * 60 * 60 * 24;
      let days       = Math.ceil((toDate - fromDate) / msPerDay);
      if (days < 1) days = 1; // minimal 1 hari

      // Hitung total biaya
      const totalCost = car.dailyRate * days;
      // Number Method toLocaleString untuk format uang
      const totalStr = totalCost.toLocaleString("id-ID", { minimumFractionDigits: 2 });

      // Buat nota (receipt) dan simpan di private rentals
      const receipt = {
        customer: name,
        car:      `${car.make} ${car.model}`,
        days,
        total:    `Rp${totalStr}`,
        date:     new Date().toISOString()
      };
      rentals.push(receipt);

      return receipt;
    }
  };
}

// Contoh fungsi lain untuk demonstrasi hoisting & string method
function greetCustomer(rawName) {
  // String Method trim + replace + callback untuk capitalize
  const clean = rawName
    .trim()
    .toLowerCase()
    .replace(/\b\w/g, ch => ch.toUpperCase());

  console.log(`\n>> Welcome, ${clean}!`);
}