require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectionPostgree, getPgClientVendorA } = require('./database/vendorA.js');
const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// fungsi get all
// const getAll = async (sql) => {
//     const client = getPgClientVendorA();
//     if (!client) {
//         throw new Error("Database VendorA belum terhubung.");
//     }

//     const result = await client.query(sql);
//     return result.rows;
// };

// route utama
app.get('/', (req, res) => {
    res.json({
        message: "API Vendor A is running. Access /api/products for data."
    });
});

// status
app.get('/status', (req, res) => {
    res.json({
        status: 'OK',
        message: 'Server is running',
        timestamp: new Date()
    });
});

// route produk
app.get('/vendora/products', async (req, res) => {
    try {
        // const data = await getAll("SELECT * FROM products ORDER BY kd_produk ASC");
        // res.json(data); // semua string tetap
        const pg = getPgClientVendorA();
        const result = await pg.query("SELECT * FROM products");
        const oldData = result.rows.map(item => ({
            kd_produk: item.kd_produk,
            nm_brg: item.nm_brg,
            hrg: item.hrg,
            ket_stok: item.ket_stok
        }));
        // Output JSON akan sesuai dengan Listing 1
        res.json(oldData);
    } catch (error) {
        console.error("Vendor A API Error:", error);
        res.status(500).json({
            message: "Failed to fetch Vendor A data."
        });
    }
});

// 404 eror
app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

// start server
async function startServer() {
    try {
        await connectionPostgree(); // koneksi + create table + seeding

        app.listen(port, () => {
            console.log(`API Vendor A running on localhost:${port}`);
            console.log(`Endpoint: http://localhost:${port}/vendora/products`);
        });

    } catch (error) {
        console.error("Gagal memulai server Vendor A:", error);
        process.exit(1);
    }
}

startServer();
