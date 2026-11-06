require("dotenv").config();
const express = require("express");
const path = require("path");
const menu = require("./data/menu");
const keranjang = require("./keranjang");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));

app.get("/api/menu", (req, res) => res.json(menu));

app.get("/api/keranjang/:id", (req, res) => res.json(keranjang.ringkasan(req.params.id)));

app.post("/api/keranjang/:id/item", (req, res) => {
  try {
    res.json(keranjang.tambahItem(req.params.id, req.body.idMenu, Number(req.body.jumlah) || 1));
  } catch (e) {
    res.status(400).json({ pesan: e.message });
  }
});

app.post("/api/keranjang/:id/promo", (req, res) => {
  try {
    res.json(keranjang.pakaiPromo(req.params.id, req.body.kode));
  } catch (e) {
    res.status(400).json({ pesan: e.message });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Kopiku jalan di http://localhost:${port}`));
