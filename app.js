"use strict";
const regions = {
  sumbar: ["Sumatera Barat", "Ranah Minangkabau"],
  jogja: ["DI Yogyakarta", "Kota dan tradisi keraton"],
  bali: ["Bali", "Pura dan seni pertunjukan"],
  sulsel: ["Sulawesi Selatan", "Dari Makassar ke Toraja"],
};
const main = document.querySelector("main");
const paths = {
  pin: '<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.4"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5Z"/>',
};
const icon = (name) =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${paths[name]}</svg>`;
const esc = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ],
  );
const money = (value) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
const regionName = (id) => regions[id]?.[0] || "";
const link = (url, text, cls = "textlink") =>
  `<a class="${cls}" href="${esc(url)}">${esc(text)}</a>`;
const external = (url, title) =>
  `<a class="source" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(title)}</a>`;
const crumb = (path, label) =>
  `<div class="crumb">${link("#" + path, label, "textlink")} <span aria-hidden="true">/</span> Detail</div>`;
const sections = {
  destinasi: {
    title: "Destinasi",
    intro:
      "Dari tepian danau hingga permukiman adat, temukan tempat yang ingin kamu kunjungi berikutnya.",
    items: window.PLACES,
  },
  kebudayaan: {
    title: "Kebudayaan",
    intro:
      "Di Indonesia, tarian, musik, dan upacara hidup bersama masyarakat yang mewariskannya. Kenali para pelaku, makna, dan etika menyaksikan delapan tradisi dari empat daerah.",
    items: window.CULTURES,
  },
  hotel: {
    title: "Hotel pilihan",
    intro:
      "Temukan tempat menginap berdasarkan daerah, fasilitas, dan tipe kamar. Harga yang ditampilkan adalah tarif simulasi per kamar per malam.",
    items: window.HOTELS,
  },
};
function card(item, type) {
  const photo =
    type === "hotel"
      ? { file: item.image, title: item.credit?.title || item.name }
      : PHOTOS[item.id];
  const url = "#" + type + "/" + item.id;
  return `<article class="card"><a class="photo" href="${url}" aria-label="${esc(item.name)}"><img loading="lazy" src="${esc(photo.file)}" alt="${esc(photo.title)}"><span class="type">${esc(item.category || "Hotel")}</span></a><div class="meta">${icon("pin")} ${esc(item.city)} · ${esc(regionName(item.region))}</div><h3>${link(url, item.name, "")}</h3><p>${esc(item.summary || item.description)}</p>${type === "hotel" ? `<strong class="sim-price">Simulasi mulai ${money(Math.min(...item.rooms.map((r) => r.rate)))} / malam</strong>` : ""}</article>`;
}
function grid(items, type) {
  return `<div class="grid">${items.map((i) => card(i, type)).join("")}</div>`;
}
function bar(kicker, title, href, label) {
  return `<div class="section-top"><div><span class="kicker">${kicker}</span><h2>${title}</h2></div>${href ? link(href, label) : ""}</div>`;
}
function home() {
  const picks = ["ngarai-sianok", "taman-sari", "kete-kesu"].map((id) =>
    PLACES.find((i) => i.id === id),
  );
  return `<section class="hero"><img src="${PHOTOS["ulun-danu"].file}" alt="${esc(PHOTOS["ulun-danu"].title)}" fetchpriority="high"><div class="hero-inner"><span class="kicker">Panduan wisata Indonesia</span><h1>Jelajahi<br><em>Nusantara.</em></h1><p>Temukan destinasi, kenali tradisinya, dan pilih tempat menginap untuk perjalananmu.</p><a href="#destinasi" class="button">${icon("compass")} Jelajahi Destinasi</a></div><a class="hero-caption" href="#destinasi/ulun-danu">${icon("pin")} Pura Ulun Danu Beratan, Bali</a></section><section class="wrap">${bar("Destinasi pilihan", "Tempat untuk dijelajahi", "#destinasi", "Lihat semua destinasi")}${grid(picks, "destinasi")}</section><section class="region-band"><div class="wrap">${bar("Panduan daerah", "Pilih daerah tujuan")}<div class="regions">${Object.entries(
    regions,
  )
    .map(
      ([id, [name, sub]]) =>
        `<a class="region" href="#daerah/${id}"><strong>${name}</strong><small>${sub}</small></a>`,
    )
    .join(
      "",
    )}</div></div></section><section class="wrap">${bar("Kebudayaan", "Tradisi yang hidup", "#kebudayaan", "Lihat semua tradisi")}${grid(
    ["tabuik", "kecak", "pakarena"].map((id) =>
      CULTURES.find((c) => c.id === id),
    ),
    "kebudayaan",
  )}</section>`;
}
function listing(type, region) {
  const s = sections[type],
    items = region ? s.items.filter((i) => i.region === region) : s.items;
  const chips = [
    ["", "Semua daerah"],
    ...Object.keys(regions).map((id) => [id, regionName(id)]),
  ];
  return `<section class="wrap"><div class="intro"><span class="kicker">Panduan perjalanan</span><h1>${s.title}</h1><p>${s.intro}</p></div><div class="filters" aria-label="Filter daerah">${chips.map(([id, name]) => `<a class="pill ${id === region ? "active" : ""}" ${id === region ? 'aria-current="true"' : ""} href="#${type}${id ? "?daerah=" + id : ""}">${name}</a>`).join("")}</div>${grid(items, type)}</section>`;
}
function regionPage(id) {
  return `<section class="wrap"><div class="intro">${crumb("beranda", "Beranda")}<span class="kicker">Panduan daerah</span><h1>${regionName(id)}</h1><p>${regions[id][1]}</p></div>${Object.entries(
    sections,
  )
    .map(
      ([type, s]) =>
        `<section class="pagegroup"><h2>${s.title}</h2>${grid(
          s.items.filter((i) => i.region === id),
          type,
        )}</section>`,
    )
    .join("")}</section>`;
}
const info = (label, value) =>
  `<div class="info"><h3>${esc(label)}</h3><p>${esc(value)}</p></div>`;
function detail(type, item) {
  const hotel = type === "hotel";
  const photo = hotel
    ? { file: item.image, title: item.credit?.title || item.name }
    : PHOTOS[item.id];
  const details = hotel
    ? [
        ["Alamat", item.address],
        ["Fasilitas", item.features.join(" · ")],
        [
          "Waktu menginap",
          "Check-in: " + item.checkin + " · Check-out: " + item.checkout,
        ],
        [
          "Tarif simulasi untuk tugas",
          item.rooms
            .map((r) => r.name + " · " + money(r.rate) + " / malam")
            .join(" | "),
        ],
      ]
    : item.details.map((d) => [d.label, d.text]);
  return `<article class="wrap detail">${crumb(type + "?daerah=" + item.region, sections[type].title)}<div class="meta">${icon("pin")} ${esc(item.city)} · ${regionName(item.region)}</div><h1>${esc(item.name)}</h1><p class="lead">${esc(item.summary || item.description)}</p><figure class="detail-visual"><img src="${esc(photo.file)}" alt="${esc(photo.title)}"></figure><div class="narrow"><div class="info-grid">${details.map((d) => info(...d)).join("")}</div><p class="quiet">Sumber informasi · ${external(item.url, item.source || "Situs resmi hotel")} ${item.hoursSource ? " · " + external(item.hoursSource, "Ketentuan jam menginap") : ""}</p><div class="actions">${hotel ? link("#booking/" + item.id, "Pesan Kamar", "button") : link("#hotel?daerah=" + item.region, "Lihat Hotel di Daerah Ini", "button")} ${link("#daerah/" + item.region, "Panduan " + regionName(item.region), "outline")}</div></div></article>`;
}
function credits() {
  const photos = [
    ...Object.values(PHOTOS),
    ...HOTELS.map((h) => h.credit).filter(Boolean),
  ];
  return `<section class="wrap narrow"><div class="intro"><h1>Sumber &amp; kredit foto</h1><p>Foto dioptimalkan untuk web dan dipotong mengikuti bingkai pada kartu. Setiap foto tetap menggunakan lisensi yang dicantumkan.</p></div><h2>Fotografi</h2><ul class="credits">${photos.map((p) => `<li><strong>${esc(p.title)}</strong><br>${esc(p.author)} · ${external(p.source, "Foto asli")} · ${external(p.licenseUrl, p.license)}</li>`).join("")}</ul><h2>Sumber informasi</h2><ul class="credits">${[...PLACES, ...CULTURES, ...HOTELS].map((i) => `<li>${esc(i.name)} · ${external(i.url, i.source || "Situs resmi hotel")}</li>`).join("")}</ul></section>`;
}
function route() {
  const [path, query = ""] = location.hash.slice(1).split("?");
  const [page = "beranda", id] = path ? path.split("/") : ["beranda"];
  const filter = new URLSearchParams(query).get("daerah") || "";
  let markup,
    title = "Beranda",
    setup;
  if (page === "beranda") {
    markup = home();
  } else if (Object.hasOwn(sections, page)) {
    const s = sections[page],
      item = id && s.items.find((i) => i.id === id);
    if (item) {
      markup = detail(page, item);
      title = item.name;
    } else if (!id) {
      markup = listing(page, Object.hasOwn(regions, filter) ? filter : "");
      title = s.title;
    }
  } else if (page === "daerah" && Object.hasOwn(regions, id)) {
    markup = regionPage(id);
    title = regionName(id);
  } else if (page === "kredit") {
    markup = credits();
    title = "Kredit foto";
  } else if (page === "booking") {
    const hotel = HOTELS.find((i) => i.id === id);
    if (hotel) {
      markup = bookingPage(hotel);
      title = "Pesan kamar";
      setup = () => mountBooking(hotel);
    }
  } else if (page === "pesanan") {
    markup = ordersPage();
    title = "Pesanan Saya";
  } else if (page === "bukti") {
    const order = readOrders().find((o) => o.code === id);
    if (order) {
      markup = receiptPage(order);
      title = "Bukti pemesanan";
      setup = () =>
        (document.querySelector("#print-order").onclick = () => window.print());
    }
  }
  if (!markup) {
    markup = `<section class="wrap"><h1>Halaman tidak ditemukan</h1>${link("#beranda", "Kembali ke beranda")}</section>`;
    title = "Halaman tidak ditemukan";
  }
  main.innerHTML = markup;
  document.title = title + " | Indonesian Tourism";
  if (setup) setup();
  const active =
    page === "booking" ? "hotel" : page === "bukti" ? "pesanan" : page;
  document.querySelectorAll(".head-inner a[href]").forEach((a) => {
    const on = a.hash === "#" + active;
    a.classList.toggle("active", on);
    if (on) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  document.body.classList.remove("nav-open");
  document.querySelector("#toggle-nav").setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "instant" });
}
document.querySelector("#toggle-nav").onclick = function () {
  const open = document.body.classList.toggle("nav-open");
  this.setAttribute("aria-expanded", String(open));
  this.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
};
document.querySelector(".skip").onclick = (e) => {
  e.preventDefault();
  main.focus();
};
document.querySelector("#nav").onclick = () => {
  document.body.classList.remove("nav-open");
  document.querySelector("#toggle-nav").setAttribute("aria-expanded", "false");
};
window.addEventListener("hashchange", () => {
  route();
  main.focus({ preventScroll: true });
});
route();
