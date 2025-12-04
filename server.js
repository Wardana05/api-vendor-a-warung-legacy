require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectionVendorA, getPgClientVendorA } = require('./database/vendorA.js');
const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Fungsi GET All (SAMA seperti Vendor C)
const getAll = async (sql) => {
    const client = getPgClientVendorA();
    if (!client) {
        throw new Error("Database VendorA belum terhubung.");
    }

    const result = await client.query(sql);
    return result.rows;
};

// ROUTE UTAMA (SAMA seperti Vendor C)
app.get('/', (req, res) => {
    res.json({
        message: "API Vendor A is running. Access /api/products for data."
    });
});

// STATUS (SAMA seperti Vendor C)
app.get('/status', (req, res) => {
    res.json({
        status: 'OK',
        message: 'Server is running',
        timestamp: new Date()
    });
});

// ROUTE PRODUK (STRUKTUR TETAP TEXT SESUAI VENDOR A)
app.get('/api/products', async (req, res) => {
    try {
        const data = await getAll("SELECT * FROM products ORDER BY kd_produk ASC");
        res.json(data); // semua string tetap
    } catch (error) {
        console.error("Vendor A API Error:", error);
        res.status(500).json({
            message: "Failed to fetch Vendor A data."
        });
    }
});

// 404 HANDLER (SAMA seperti Vendor C)
app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

// START SERVER (FORMAT SAMA PERSIS DENGAN Vendor C)
async function startServer() {
    try {
        await connectionVendorA(); // koneksi + create table + seeding

        app.listen(port, () => {
            console.log(`API Vendor A running on localhost:${port}`);
            console.log(`Endpoint: http://localhost:${port}/api/products`);
        });

    } catch (error) {
        console.error("Gagal memulai server Vendor A:", error);
        process.exit(1);
    }
}

startServer();
