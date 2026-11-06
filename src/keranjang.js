const menu = require("./data/menu");
const promo = require("./data/promo");

const keranjang = new Map(); // idKeranjang -> { item: [{id, jumlah}], promo: [kode] }

function ambil(idKeranjang) {
  if (!keranjang.has(idKeranjang)) keranjang.set(idKeranjang, { item: [], promo: [] });
  return keranjang.get(idKeranjang);
}

function tambahItem(idKeranjang, idMenu, jumlah = 1) {
  const produk = menu.find((m) => m.id === idMenu);
  if (!produk) throw new Error("Menu tidak ditemukan");
  const k = ambil(idKeranjang);
  const ada = k.item.find((i) => i.id === idMenu);
  if (ada) ada.jumlah += jumlah;
  else k.item.push({ id: idMenu, jumlah });
  return ringkasan(idKeranjang);
}

function pakaiPromo(idKeranjang, kode) {
  const kodeBersih = String(kode || "").trim().toUpperCase();
  if (!promo[kodeBersih]) throw new Error("Kode promo tidak berlaku");
  const k = ambil(idKeranjang);
  k.promo.push(kodeBersih);
  return ringkasan(idKeranjang);
}

function ringkasan(idKeranjang) {
  const k = ambil(idKeranjang);
  const subtotal = k.item.reduce((jml, i) => jml + menu.find((m) => m.id === i.id).harga * i.jumlah, 0);
  let diskon = 0;
  for (const kode of k.promo) {
    const p = promo[kode];
    diskon += p.jenis === "persen" ? Math.round((subtotal * p.nilai) / 100) : p.nilai;
  }
  const total = Math.max(0, subtotal - diskon);
  return { item: k.item, promo: k.promo, subtotal, diskon, total };
}

module.exports = { tambahItem, pakaiPromo, ringkasan };
