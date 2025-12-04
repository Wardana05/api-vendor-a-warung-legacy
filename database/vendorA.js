require('dotenv').config();
// pake postgreesql biar bisa di deploy ke vercel
const { Client } = require('pg');

const POSTGREE_URL_A = process.env.POSTGREE_URL_A;

// deklarasi client biar bisa diexport
let pgClientVendorA;

const connectionVendorA = async () => {
    // inisialisasi client
    pgClientVendorA = new Client({
        connectionString: POSTGREE_URL_A,
    });

    try {
        await pgClientVendorA.connect();
        console.log("Koneksi ke VendorA (NeonDB) berhasil");

        // Membuat table sesuai struktur vendorA (tabel bawah HARUS SAMA)
        const sql = `
            CREATE TABLE IF NOT EXISTS products (
                kd_produk TEXT PRIMARY KEY,
                nm_brg TEXT NOT NULL,
                hrg TEXT NOT NULL,
                ket_stok TEXT NOT NULL
            );
        `;
        await pgClientVendorA.query(sql);
        console.log("Table products (VendorA) berhasil dibuat.");

        // Cek apakah data sudah ada
        const checkQuery = `SELECT COUNT(*) FROM products WHERE kd_produk = 'A001';`;
        const checkResult = await pgClientVendorA.query(checkQuery);

        if (parseInt(checkResult.rows[0].count) === 0) {
            console.log("Seeding data VendorA...");
            const insert = `INSERT INTO products (kd_produk, nm_brg, hrg, ket_stok) 
                            VALUES ($1, $2, $3, $4)`;

            await pgClientVendorA.query(insert, ["A001", "Kopi Bubuk 100g", "15000", "ada"]);
            await pgClientVendorA.query(insert, ["A002", "Gula Pasir 1Kg", "14000", "habis"]);

            console.log("Berhasil insert data VendorA.");
        } else {
            console.log("Data VendorA sudah ada, tidak di-insert ulang.");
        }

        return pgClientVendorA;

    } catch (err) {
        console.error("Koneksi NeonDB VendorA gagal:", err.message);
        throw err;
    }
};

// Export
module.exports = {
    connectionVendorA,
    getPgClientVendorA: () => pgClientVendorA
};
