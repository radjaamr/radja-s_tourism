"use strict";
const ORDER_KEY = "indonesian-tourism.orders.v1";
const SIMULATION =
  "Simulasi tugas kuliah. Pemesanan ini tidak menagihkan pembayaran atau memesan kamar di hotel.";
function readOrders() {
  const saved = localStorage.getItem(ORDER_KEY);
  if (!saved) return [];
  const orders = JSON.parse(saved);
  if (!Array.isArray(orders))
    throw new Error("Format riwayat pesanan tidak dapat dibaca.");
  return orders;
}
function localDay(date = new Date()) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}
function dayNumber(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return NaN;
  const time = Date.parse(iso + "T00:00:00Z");
  return Number.isFinite(time) &&
    new Date(time).toISOString().slice(0, 10) === iso
    ? time / 86400000
    : NaN;
}
function calculateStay(arrival, departure, count, rate) {
  const nights = dayNumber(departure) - dayNumber(arrival);
  if (
    !Number.isInteger(nights) ||
    nights <= 0 ||
    !Number.isSafeInteger(count) ||
    count <= 0 ||
    !Number.isFinite(rate) ||
    rate <= 0
  )
    return null;
  return { nights, total: nights * count * rate };
}
function validateBooking(values, room, today = localDay()) {
  const errors = {};
  if (!values.guest.trim()) errors.guest = "Masukkan nama pemesan.";
  if (!Number.isFinite(dayNumber(values.arrival)) || values.arrival < today)
    errors.arrival = "Pilih tanggal hari ini atau sesudahnya.";
  if (
    !Number.isFinite(dayNumber(values.departure)) ||
    values.departure <= values.arrival
  )
    errors.departure = "Pilih tanggal setelah tanggal masuk.";
  if (!Number.isSafeInteger(values.count) || values.count < 1)
    errors.count = "Masukkan jumlah kamar minimal satu.";
  if (!Number.isSafeInteger(values.guests) || values.guests < 1)
    errors.guests = "Masukkan jumlah tamu minimal satu.";
  else if (room && values.guests > room.capacity * values.count)
    errors.guests =
      "Kapasitas tipe ini " +
      room.capacity +
      " tamu per kamar. Tambah kamar atau kurangi tamu.";
  if (!room) errors.room = "Pilih tipe kamar yang tersedia.";
  return errors;
}
function inputField(id, label, type, extra = "", wide = false) {
  return `<label class="${wide ? "wide" : ""}" for="${id}">${label}<input required id="${id}" name="${id}" type="${type}" ${extra} aria-describedby="err-${id}"><span class="err" id="err-${id}"></span></label>`;
}
function bookingPage(hotel) {
  return `<section class="wrap booking">${crumb("hotel/" + hotel.id, hotel.name)}<span class="kicker">Pemesanan hotel</span><h1>Pesan kamar</h1><p class="lead">${esc(hotel.name)} · ${esc(hotel.city)}</p><div class="form-layout"><form class="panel" id="book" novalidate><h2>Detail menginap</h2><div class="fields">${inputField("guest", "Nama pemesan", "text", 'autocomplete="name" maxlength="100"', true)}<label for="room" class="wide">Tipe kamar<select id="room" name="room" aria-describedby="err-room">${hotel.rooms.map((r, i) => `<option value="${i}">${esc(r.name)} · ${money(r.rate)} / malam</option>`).join("")}</select><span class="err" id="err-room"></span></label>${inputField("arrival", "Tanggal masuk", "date", 'min="' + localDay() + '"')}${inputField("departure", "Tanggal keluar", "date", 'min="' + localDay() + '"')}${inputField("count", "Jumlah kamar", "number", 'min="1" step="1" value="1"')}${inputField("guests", "Jumlah tamu", "number", 'min="1" step="1" value="1"')}</div><p class="notice">${SIMULATION}</p><button class="button" type="submit">Konfirmasi Pemesanan</button><p class="err" id="save-status" role="alert"></p></form><aside class="panel"><h2>Ringkasan biaya</h2><p class="quiet">Tarif simulasi untuk tugas</p><div id="summary" aria-live="polite"></div></aside></div></section>`;
}
function row(label, value) {
  return `<div class="row"><span>${esc(label)}</span><strong>${esc(value)}</strong></div>`;
}
function mountBooking(hotel) {
  const form = document.querySelector("#book"),
    fields = form.elements;
  let attempted = false,
    saving = false;
  function inspect() {
    const values = {
      guest: fields.guest.value.trim(),
      arrival: fields.arrival.value,
      departure: fields.departure.value,
      count: fields.count.valueAsNumber,
      guests: fields.guests.valueAsNumber,
    };
    const room = hotel.rooms[Number(fields.room.value)],
      errors = validateBooking(values, room);
    const costs =
      room &&
      calculateStay(values.arrival, values.departure, values.count, room.rate);
    return { values, room, errors, costs };
  }
  function refresh() {
    const { values, room, costs, errors } = inspect();
    if (Number.isFinite(dayNumber(values.arrival)))
      fields.departure.min = new Date(
        (dayNumber(values.arrival) + 1) * 86400000,
      )
        .toISOString()
        .slice(0, 10);
    document.querySelector("#summary").innerHTML =
      row("Tipe kamar", room?.name || "—") +
      row("Harga per malam", room ? money(room.rate) : "—") +
      row("Durasi", costs ? costs.nights + " malam" : "—") +
      row("Kamar", values.count > 0 ? values.count : "—") +
      row("Total simulasi", costs ? money(costs.total) : "—");
    if (attempted)
      for (const key of [
        "guest",
        "room",
        "arrival",
        "departure",
        "count",
        "guests",
      ]) {
        document.querySelector("#err-" + key).textContent = errors[key] || "";
        fields[key].setAttribute("aria-invalid", String(Boolean(errors[key])));
      }
  }
  form.addEventListener("input", refresh);
  form.addEventListener("change", refresh);
  refresh();
  form.onsubmit = (event) => {
    event.preventDefault();
    if (saving) return;
    attempted = true;
    refresh();
    const { values, room, errors, costs } = inspect();
    const first = Object.keys(errors)[0];
    if (first) {
      fields[first].focus();
      return;
    }
    saving = true;
    form.querySelector("button").disabled = true;
    try {
      const records = readOrders();
      let code;
      do {
        code =
          "IT-" +
          Array.from(crypto.getRandomValues(new Uint8Array(5)), (n) =>
            n.toString(16).padStart(2, "0"),
          )
            .join("")
            .toUpperCase();
      } while (records.some((o) => o.code === code));
      const order = {
        ...values,
        ...costs,
        hotel: hotel.name,
        room: room.name,
        rate: room.rate,
        code,
      };
      localStorage.setItem(ORDER_KEY, JSON.stringify([order, ...records]));
      location.hash = "bukti/" + code;
    } catch {
      saving = false;
      form.querySelector("button").disabled = false;
      document.querySelector("#save-status").textContent =
        "Pesanan belum tersimpan. Periksa izin atau ruang penyimpanan browser lalu coba lagi.";
    }
  };
}
function prettyDay(v) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(v + "T00:00:00Z"));
}
function receiptPage(o) {
  return `<section class="wrap booking"><span class="kicker">Indonesian Tourism</span><h1>Bukti pemesanan</h1><article class="panel receipt"><h2>${esc(o.hotel)}</h2>${row("Kode booking", o.code)}${row("Nama pemesan", o.guest)}${row("Tipe kamar", o.room)}${row("Tanggal masuk", prettyDay(o.arrival))}${row("Tanggal keluar", prettyDay(o.departure))}${row("Jumlah tamu", o.guests)}${row("Rincian biaya", o.nights + " malam × " + o.count + " kamar × " + money(o.rate))}${row("Total simulasi", money(o.total))}<p class="notice">${SIMULATION}</p></article><div class="actions"><button class="button" id="print-order" type="button">Cetak Bukti</button>${link("#pesanan", "Pesanan Saya", "outline")}</div></section>`;
}
function ordersPage() {
  let orders;
  try {
    orders = readOrders();
  } catch {
    return `<section class="wrap"><h1>Pesanan Saya</h1><p>Riwayat belum dapat dibaca. Periksa izin penyimpanan browser.</p></section>`;
  }
  return `<section class="wrap"><div class="intro"><span class="kicker">Pemesanan hotel</span><h1>Pesanan Saya</h1><p>Riwayat simulasi yang tersimpan di browser ini.</p></div>${orders.length ? orders.map((o) => `<article class="panel receipt"><h2>${esc(o.hotel)}</h2>${row("Kode booking", o.code)}${row("Tanggal", prettyDay(o.arrival) + " – " + prettyDay(o.departure))}${row("Total simulasi", money(o.total))}<div class="actions">${link("#bukti/" + o.code, "Lihat Bukti", "button")}</div></article>`).join("") : `<div class="panel empty"><h2>Belum ada pesanan</h2><p>Pilih hotel dan tanggal menginap untuk mencoba pemesanan pertamamu.</p>${link("#hotel", "Jelajahi Hotel", "button")}</div>`}</section>`;
}
