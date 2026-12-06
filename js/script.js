// Katalog 10 Produk Official UnpamMall dengan Spesifikasi & Deskripsi Lengkap
const products = [
  {
    id: 1,
    shippingDays: "1 - 2 Hari", shippingFee: 0,
    name: "Kaos Teknik Informatika Cotton Combed 30s",
    category: "Apparel",
    basePrice: 100000,
    discountPercent: 15,
    sold: "1,2RB Terjual",
    rating: "4.9",
    reviewsCount: "412 Penilaian",
    stock: 85,
    badgeStamp: "UNPAM TI • EDITION",
    variants: ["Ukuran S", "Ukuran M", "Ukuran L", "Ukuran XL", "Ukuran XXL"],
    specs: {
      "Bahan Utama": "100% Cotton Combed 30s Premium (Adem & Menyerap Keringat)",
      "Jenis Sablon": "Plastisol Ink High-Density (Tahan Setrika & Tidak Retak)",
      "Model Kerah": "O-Neck Rib Spandex Anti Melar",
      "Berat Produk": "220 gram",
      "Dikirim Dari": "Kampus Pusat UNPAM, Pamulang - Tangerang Selatan"
    },
    description: `Kaos resmi edisi Teknik Informatika UnpamMall dirancang khusus untuk kenyamanan aktivitas kuliah seharian maupun kegiatan praktikum di laboratorium.

Keunggulan Produk:
• Menggunakan bahan 100% Cotton Combed 30s standar distro yang lembut, sejuk, dan tidak menerawang.
• Jahitan rantai pada bagian pundak serta obras rapi di setiap sisi.
• Gratis layanan kustom cetak Nama / NIM di bagian lengan atau punggung bawah sesuai permintaan Anda.

Panduan Ukuran (Lebar x Panjang):
- S : 47 cm x 67 cm
- M : 50 cm x 70 cm
- L : 53 cm x 73 cm
- XL : 56 cm x 75 cm
- XXL : 59 cm x 77 cm`,
    photoUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=85",
    fallbackPhoto: "https://images.pexels.com/photos/428338/pexels-photo-428338.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 2,
    shippingDays: "1 - 2 Hari", shippingFee: 0,
    name: "Jaket Hoodie Kampus Fleece (Cuci Gudang)",
    category: "Apparel",
    basePrice: 250000,
    discountPercent: 70,
    sold: "3,4RB Terjual",
    rating: "5.0",
    reviewsCount: "1.120 Penilaian",
    stock: 42,
    badgeStamp: "UNPAM HOODIE • PREMIUM",
    variants: ["Ukuran M", "Ukuran L", "Ukuran XL", "Ukuran XXL"],
    specs: {
      "Bahan Utama": "Cotton Fleece Tebal 280 GSM (Hangat & Lembut di Kulit)",
      "Aplikasi Logo": "Bordir Komputer Full-Stitch Presisi Tinggi",
      "Fitur Tambahan": "Saku Kangguru Depan + Tali Hoodie Ujung Metal",
      "Berat Produk": "550 gram",
      "Dikirim Dari": "Kampus Pusat UNPAM, Pamulang - Tangerang Selatan"
    },
    description: `Jaket Hoodie Kampus edisi spesial promo Deep Discounter 70%! Cocok dipakai saat kelas pagi, berkendara motor, maupun nongkrong bersama teman kampus.

Keunggulan Produk:
• Material Cotton Fleece 280 GSM dengan bulu bagian dalam yang halus dan tidak mudah berbulu setelah dicuci.
• Logo Universitas Pamulang dibordir langsung menggunakan mesin bordir komputer sehingga awet bertahun-tahun.
• Bisa tambah bordir nama pribadi atau nama prodi di bagian dada kanan secara gratis.`,
    photoUrl: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=85",
    fallbackPhoto: "https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 3,
    shippingDays: "1 Hari (Bisa Instan 2 Jam)", shippingFee: 0,
    name: "Tumbler Stainless Vakum LED Custom Nama",
    category: "Perlengkapan",
    basePrice: 85000,
    discountPercent: 20,
    sold: "1,8RB Terjual",
    rating: "4.9",
    reviewsCount: "640 Penilaian",
    stock: 110,
    badgeStamp: "UNPAM TUMBLER • 500ML",
    variants: ["Hitam Matte 500ml", "Putih Glossy 500ml", "Navy Blue 500ml"],
    specs: {
      "Material": "Stainless Steel SUS 304 Food Grade (Anti Karat & BPA Free)",
      "Kapasitas": "500 ml",
      "Fitur Tutup": "Layar Sentuh LED Indikator Suhu Real-Time + Saringan Teh",
      "Ketahanan Suhu": "Tahan Panas & Dingin hingga 8 - 12 Jam",
      "Teknologi Cetak": "Grafir Laser Permanen (Tidak Luntur Dicuci)"
    },
    description: `Bawa minuman favorit ke kampus lebih praktis dan ramah lingkungan dengan Tumbler Stainless Vakum LED Official UnpamMall.

Keunggulan Produk:
• Dilengkapi sensor suhu pintar di bagian tutup: cukup sentuh tutup botol untuk melihat suhu air di dalam.
• Lapisan vakum dinding ganda (Double-Wall Vacuum Insulated) menjaga kopi tetap panas dan air es tetap dingin seharian.
• Gratis grafir laser nama mahasiswa / dosen / staf di bodi botol dengan hasil presisi warna silver elegan.`,
    photoUrl: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=85",
    fallbackPhoto: "https://images.pexels.com/photos/3735641/pexels-photo-3735641.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 4,
    shippingDays: "1 - 2 Hari", shippingFee: 0,
    name: "Tote Bag Kanvas Tebal Mahasiswa Custom",
    category: "Aksesoris",
    basePrice: 60000,
    discountPercent: 50,
    sold: "2,1RB Terjual",
    rating: "4.9",
    reviewsCount: "790 Penilaian",
    stock: 95,
    badgeStamp: "UNPAM TOTE • KANVAS",
    variants: ["Broken White (Resleting)", "Hitam Kanvas (Resleting)"],
    specs: {
      "Bahan Kain": "Kanvas Marsoto / Drill Tebal 12 oz (Kuat & Tidak Menerawang)",
      "Ukuran Tas": "38 cm x 32 cm x 8 cm (Muat Laptop 14 Inch & Binder A4)",
      "Penutup": "Resleting Full YKK + Saku Dalam untuk HP / Kunci",
      "Metode Cetak": "DTF Premium Full Color",
      "Panjang Tali": "60 cm (Nyaman di Bahu)"
    },
    description: `Tote bag kanvas tebal dengan resleting penuh yang didesain khusus untuk membawa buku catatan, binder, charger, hingga laptop 14 inch dengan aman.

Keunggulan Produk:
• Bahan kanvas premium berserat rapat, kuat menahan beban berat hingga 6 kg.
• Dilengkapi penutup resleting sehingga barang bawaan tidak mudah terjatuh saat di perjalanan.
• Bisa cetak nama atau kutipan motivasi favoritmu di bagian bawah logo kampus.`,
    photoUrl: "https://images.unsplash.com/photo-1597484661643-2f5fef640dd1?auto=format&fit=crop&w=800&q=85",
    fallbackPhoto: "https://images.pexels.com/photos/1214212/pexels-photo-1214212.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 5,
    shippingDays: "2 - 3 Hari", shippingFee: 5000,
    name: "Tas Ransel Laptop Kuliah Anti Air 15.6 Inch",
    category: "Aksesoris",
    basePrice: 220000,
    discountPercent: 35,
    sold: "940 Terjual",
    rating: "4.9",
    reviewsCount: "318 Penilaian",
    stock: 38,
    badgeStamp: "UNPAM BACKPACK • WATERPROOF",
    variants: ["Hitam Charcoal", "Abu-Abu Slate", "Navy"],
    specs: {
      "Material": "Cordura Bimo Waterproof (Tahan Hujan Ringan-Sedang)",
      "Kompartemen": "Slot Laptop Busa Tebal s/d 15.6 Inch + 3 Saku Organizer",
      "Dimensi": "44 cm x 30 cm x 14 cm (Kapasitas 20 Liter)",
      "Fitur Ekstra": "Port USB Charger Eksternal & Bantalan Punggung Breathable",
      "Garansi": "Garansi Resleting & Jahitan 6 Bulan"
    },
    description: `Tas ransel kuliah modern dengan perlindungan maksimal untuk laptop dan gadget Anda. Sangat cocok untuk mahasiswa aktif maupun staf kampus.

Keunggulan Produk:
• Lapisan luar anti air (water-repellent) melindungi isi tas saat gerimis di perjalanan.
• Kompartemen khusus laptop dilengkapi busa pelindung tebal dan tali pengaman velcro.
• Busa punggung ergonomis mencegah pegal saat membawa banyak buku dan laptop.`,
    photoUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=85",
    fallbackPhoto: "https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 6,
    shippingDays: "1 - 2 Hari", shippingFee: 0,
    name: "Topi Baseball Bordir Logo Kampus",
    category: "Aksesoris",
    basePrice: 55000,
    discountPercent: 25,
    sold: "1,5RB Terjual",
    rating: "4.8",
    reviewsCount: "502 Penilaian",
    stock: 74,
    badgeStamp: "UNPAM CAP • BORDIR",
    variants: ["Hitam Klasik", "Navy Blue", "Krem / Khaki"],
    specs: {
      "Bahan Kain": "Rafel Daemaru Tebal & Lembut",
      "Pengatur Ukuran": "Cakop Besi / Ring Gesper Belakang (All Size Dewasa)",
      "Detail Logo": "Bordir Timbul 3D di Bagian Depan",
      "Lingkar Kepala": "55 cm - 60 cm (Adjustable)",
      "Perawatan": "Mudah dicuci dan tidak mudah pudar"
    },
    description: `Topi baseball bergaya kasual dengan bordir timbul logo resmi kampus di bagian depan. Melindungi dari terik matahari saat aktivitas luar ruangan maupun acara kampus.

Keunggulan Produk:
• Menggunakan kain Rafel tebal yang kokoh membentuk lengkungan topi dengan sempurna.
• Pengait belakang berbahan besi anti karat yang mudah disesuaikan dengan lingkar kepala.
• Tersedia opsi bordir inisial nama di bagian samping topi.`,
    photoUrl: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=85",
    fallbackPhoto: "https://images.pexels.com/photos/1124465/pexels-photo-1124465.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 7,
    shippingDays: "2 - 4 Hari (Bordir Nama)", shippingFee: 0,
    name: "Kemeja PDH / Korsa Organisasi & Himpunan",
    category: "Apparel",
    basePrice: 165000,
    discountPercent: 10,
    sold: "780 Terjual",
    rating: "5.0",
    reviewsCount: "289 Penilaian",
    stock: 50,
    badgeStamp: "UNPAM PDH • DRILL",
    variants: ["Ukuran M", "Ukuran L", "Ukuran XL", "Ukuran XXL"],
    specs: {
      "Bahan Kain": "American Drill Unione Original (Kuat, Rapi & Tidak Panas)",
      "Model Lengan": "Lengan Pendek / Lengan Panjang Lipat (Kancing Pengait)",
      "Saku": "2 Saku Dada Bertutup + Slot Pulpen di Lengan Kiri",
      "Bordir": "Include Bordir Logo Kampus + Bendera Merah Putih + Nama",
      "Potongan": "Regular Fit Profesional"
    },
    description: `Kemeja PDH (Pakaian Dinas Harian) / Korsa resmi untuk pengurus HIMA, BEM, UKM, maupun panitia acara kampus.

Keunggulan Produk:
• Terbuat dari bahan American Drill pilihan yang rapi saat dikenakan, tidak mudah kusut, dan tetap adem di ruangan non-AC.
• Sudah termasuk bordir nama individu di dada kanan dan nama jabatan/divisi di dada kiri.
• Tuliskan Nama Lengkap & Jabatan Anda pada kolom Kustomisasi sebelum menambahkan ke keranjang.`,
    photoUrl: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=85",
    fallbackPhoto: "https://images.pexels.com/photos/297933/pexels-photo-297933.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 8,
    shippingDays: "1 Hari (Bisa Instan 2 Jam)", shippingFee: 0,
    name: "Lanyard & Card Holder ID Card Kulit Sintetis",
    category: "Aksesoris",
    basePrice: 35000,
    discountPercent: 30,
    sold: "4,2RB Terjual",
    rating: "4.9",
    reviewsCount: "1.450 Penilaian",
    stock: 200,
    badgeStamp: "UNPAM ID • LANYARD",
    variants: ["Cokelat Tua + Tali", "Hitam + Tali", "Navy + Tali"],
    specs: {
      "Bahan Holder": "PU Leather Premium 2 Slot Kartu (Depan Mika Bening + Belakang)",
      "Bahan Tali": "Tisu Poliester Lembut Lebar 2 cm + Kait Besi & Stopper",
      "Ukuran Kartu": "Standar KTM / KTP / Kartu Akses (5.4 cm x 8.6 cm)",
      "Cetak Tali": "Sublimasi Full Color 2 Sisi (Tidak Luntur)",
      "Kelengkapan": "1x Card Holder + 1x Tali Lanyard Official"
    },
    description: `Paket lengkap Lanyard dan Card Holder elegan untuk menyimpan Kartu Tanda Mahasiswa (KTM), ID Card Karyawan, maupun kartu e-Money / KRL.

Keunggulan Produk:
• Tali lanyard berbahan tisu halus yang tidak membuat leher gatal, dicetak dua sisi dengan desain identitas kampus.
• Card holder memiliki 2 slot sehingga bisa menyimpan KTM di depan dan kartu e-Money/Flazz di bagian belakang.
• Tersedia grafir nama pemilik di bagian belakang card holder.`,
    photoUrl: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=85",
    fallbackPhoto: "https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 9,
    shippingDays: "1 - 2 Hari", shippingFee: 0,
    name: "Buku Notebook Hardcover A5 & Pulpen Metal",
    category: "Perlengkapan",
    basePrice: 48000,
    discountPercent: 15,
    sold: "1,1RB Terjual",
    rating: "4.8",
    reviewsCount: "375 Penilaian",
    stock: 90,
    badgeStamp: "UNPAM NOTES • A5",
    variants: ["Paket Hitam Eksklusif", "Paket Cokelat Kulit"],
    specs: {
      "Ukuran Buku": "A5 (14.8 cm x 21 cm) • Hardcover Kulit Sintetis",
      "Isi Kertas": "100 Lembar (200 Halaman) Bookpaper Krem 80 GSM Bergaris",
      "Fitur Buku": "Tali Karet Pengunci + Pita Pembatas Halaman + Tempat Pulpen",
      "Bonus": "1x Pulpen Metal Rollerball Tinta Hitam 0.5mm",
      "Custom": "Emboss / Cetak Nama di Sampul Depan"
    },
    description: `Set buku catatan eksekutif Hardcover A5 lengkap dengan pulpen metal yang cocok untuk mencatat materi kuliah, rapat organisasi, maupun seminar.

Keunggulan Produk:
• Kertas bookpaper warna krem yang lembut di mata dan tidak tembus tinta (bleed-proof).
• Dilengkapi elastic band penutup dan pen-loop agar pulpen selalu tersimpan rapi bersama buku.
• Bisa dicetak nama Anda di pojok kanan bawah sampul buku.`,
    photoUrl: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=85",
    fallbackPhoto: "https://images.pexels.com/photos/733857/pexels-photo-733857.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 10,
    shippingDays: "1 - 2 Hari (Packing Kayu/Bubble)", shippingFee: 5000,
    name: "Mug Keramik Putih Custom Foto & Wisuda",
    category: "Perlengkapan",
    basePrice: 40000,
    discountPercent: 40,
    sold: "1,6RB Terjual",
    rating: "4.9",
    reviewsCount: "588 Penilaian",
    stock: 120,
    badgeStamp: "UNPAM MUG • KADO WISUDA",
    variants: ["Mug Putih Standar", "Mug + Box Kado Pita"],
    specs: {
      "Material": "Keramik Standar SNI Lapis Coating Sublimasi Glossy",
      "Kapasitas": "325 ml (11 oz) • Tinggi 9.5 cm, Diameter 8 cm",
      "Ketahanan": "Aman untuk Microwave & Dishwasher, Cetak Permanen",
      "Pengemasan": "Extra Bubble Wrap Tebal + Kardus Individual Aman",
      "Custom": "Bebas Cetak Nama, Gelar Wisuda, & Ucapan Selamat"
    },
    description: `Mug keramik putih mengkilap dengan hasil cetak tajam dan mengkilap. Pilihan favorit untuk kenang-kenangan wisuda, hadiah dosen pembimbing, maupun koleksi meja belajar.

Keunggulan Produk:
• Menggunakan keramik impor berkualitas dengan permukaan rata dan gagang ergonomis.
• Hasil cetak meresap ke lapisan coating keramik sehingga tidak akan terkelupas.
• Tuliskan nama lengkap beserta gelar (misal: "Budi Santoso, S.Kom.") di kolom kustomisasi.`,
    photoUrl: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=85",
    fallbackPhoto: "https://images.pexels.com/photos/1251175/pexels-photo-1251175.jpeg?auto=compress&cs=tinysrgb&w=800"
  }
];

let currentRole = localStorage.getItem('unpam_role_v7') || 'CUSTOMER';
let userSession = JSON.parse(localStorage.getItem('unpam_session_v7')) || null;
let cart = JSON.parse(localStorage.getItem('unpam_cart')) || [];
let balances = JSON.parse(localStorage.getItem('unpam_balances_v7')) || {
  CUSTOMER: 0,
  EMPLOYEE: 0
};
let transactions = JSON.parse(localStorage.getItem('unpam_transactions')) || [];
let topupHistory = JSON.parse(localStorage.getItem('unpam_topup_history')) || [];
let userAddresses = JSON.parse(localStorage.getItem('unpam_addresses_v10')) || {
  CUSTOMER: null,
  EMPLOYEE: null
};
let activeCategory = 'ALL';

function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

function saveStorage() {
  localStorage.setItem('unpam_role_v7', currentRole);
  localStorage.setItem('unpam_session_v7', JSON.stringify(userSession));
  localStorage.setItem('unpam_cart', JSON.stringify(cart));
  localStorage.setItem('unpam_balances_v7', JSON.stringify(balances));
  localStorage.setItem('unpam_transactions', JSON.stringify(transactions));
  localStorage.setItem('unpam_topup_history', JSON.stringify(topupHistory));
  localStorage.setItem('unpam_addresses_v10', JSON.stringify(userAddresses));
}

// ================= SISTEM NOTIFIKASI MODERN (ERROR / WARNING / SUCCESS) =================
function showSystemToast(type, title, message, actionLabel = "", actionCallback = null) {
  const existing = document.getElementById('unpam-status-toast');
  if (existing) existing.remove();

  const iconMap = {
    error: "⚠️",
    warning: "🔔",
    success: "✅",
    info: "ℹ️"
  };

  const toast = document.createElement('div');
  toast.id = 'unpam-status-toast';
  toast.className = `status-toast-card toast-${type}`;
  toast.innerHTML = `
    <div class="st-progress"></div>
    <div class="st-body">
      <div class="st-icon-badge">${iconMap[type] || "🔔"}</div>
      <div class="st-content">
        <div class="st-title">${title}</div>
        <div class="st-msg">${message}</div>
        ${actionLabel ? `<button type="button" class="st-action-btn" id="st-dynamic-btn">${actionLabel}</button>` : ''}
      </div>
      <button type="button" class="st-close" onclick="closeStatusToast()">✕</button>
    </div>
  `;

  document.body.appendChild(toast);

  if (actionLabel && typeof actionCallback === 'function') {
    const btn = document.getElementById('st-dynamic-btn');
    if (btn) {
      btn.onclick = () => {
        closeStatusToast();
        actionCallback();
      };
    }
  }

  setTimeout(() => toast.classList.add('show'), 20);

  clearTimeout(window._statusToastTimer);
  window._statusToastTimer = setTimeout(() => {
    closeStatusToast();
  }, 4600);
}

function closeStatusToast() {
  const t = document.getElementById('unpam-status-toast');
  if (t) {
    t.classList.remove('show');
    setTimeout(() => t.remove(), 300);
  }
}

// ================= NOTIFIKASI KARTU PRODUK SAAT TAMBAH KE KERANJANG =================
function showProductAddedToast(product, variant, qty, customText) {
  const existing = document.getElementById('unpam-rich-toast');
  if (existing) existing.remove();

  const totalItems = cart.reduce((sum, item) => sum + (item.qty || 1), 0);
  const unitPrice = calculatePrice(product);

  const toast = document.createElement('div');
  toast.id = 'unpam-rich-toast';
  toast.className = 'rich-product-toast';
  toast.innerHTML = `
    <div class="toast-progress-bar"></div>
    <div class="toast-top-row">
      <div class="toast-badge-ok">
        <span class="check-circle">✓</span>
        <span>Berhasil Masuk Keranjang!</span>
      </div>
      <button type="button" class="toast-close-x" onclick="closeRichToast()">✕</button>
    </div>
    <div class="toast-product-body">
      <img src="${product.photoUrl}" alt="${product.name}" class="toast-prod-img" onerror="this.onerror=null; this.src='${product.fallbackPhoto}';">
      <div class="toast-prod-info">
        <div class="toast-prod-title">${product.name}</div>
        <div class="toast-prod-meta">Varian: <strong>${variant}</strong> • Jumlah: <strong>${qty} pcs</strong></div>
        <div class="toast-prod-meta">Kustom: "${customText}"</div>
        <div class="toast-prod-price">${formatRupiah(unitPrice * qty)}</div>
      </div>
    </div>
    <div class="toast-action-footer">
      <span class="toast-cart-summary">Total di keranjang: <strong>${totalItems} item</strong></span>
      <a href="keranjang.html" class="btn-toast-view-cart">Lihat Keranjang & Checkout →</a>
    </div>
  `;

  document.body.appendChild(toast);

  const navCart = document.getElementById('nav-cart-count');
  const botCart = document.getElementById('bottom-cart-count');
  [navCart, botCart].forEach(el => {
    if (el) {
      el.classList.remove('badge-bounce');
      void el.offsetWidth;
      el.classList.add('badge-bounce');
    }
  });

  setTimeout(() => {
    toast.classList.add('show');
  }, 20);

  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    closeRichToast();
  }, 4500);
}

function closeRichToast() {
  const toast = document.getElementById('unpam-rich-toast');
  if (toast) {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }
}

// ================= KEAMANAN & HALAMAN LOGIN =================
let captchaAnswer = 7;
let failedLoginAttempts = 0;

function generateCaptcha() {
  const a = Math.floor(Math.random() * 9) + 1;
  const b = Math.floor(Math.random() * 9) + 1;
  captchaAnswer = a + b;
  const el = document.getElementById('captcha-text-cust');
  if (el) el.innerText = `${a} + ${b} = ?`;
}

function switchLoginMode(mode) {
  const tabCust = document.getElementById('tab-customer');
  const tabEmp = document.getElementById('tab-employee');
  const formCust = document.getElementById('form-customer');
  const formEmp = document.getElementById('form-employee');
  const brandPanel = document.getElementById('login-brand-panel');
  const formTitle = document.getElementById('form-title');
  const formSub = document.getElementById('form-subtitle');
  const heroDesc = document.getElementById('hero-desc-text');
  const alertBox = document.getElementById('login-alert');

  if (alertBox) alertBox.style.display = 'none';

  if (mode === 'CUSTOMER') {
    tabCust.classList.add('active');
    tabEmp.classList.remove('active');
    formCust.style.display = 'block';
    formEmp.style.display = 'none';
    brandPanel.classList.remove('emp-brand-mode');
    document.body.classList.remove('emp-login-bg');
    formTitle.innerText = "Masuk sebagai Pelanggan";
    formSub.innerText = "Akses katalog lengkap merchandise resmi, promo kilat, dan gratis ongkir.";
    if (heroDesc) {
      heroDesc.innerText = "Belanja merchandise resmi Universitas Pamulang lebih aman, cepat, dan terpercaya dengan promo Flash Sale setiap hari.";
    }
    generateCaptcha();
  } else {
    tabEmp.classList.add('active');
    tabCust.classList.remove('active');
    formEmp.style.display = 'block';
    formCust.style.display = 'none';
    brandPanel.classList.add('emp-brand-mode');
    document.body.classList.add('emp-login-bg');
    formTitle.innerText = "Portal Login Karyawan & Staf";
    formSub.innerText = "Khusus civitas pegawai internal kampus dengan hak diskon ekstra & potong gaji.";
    if (heroDesc) {
      heroDesc.innerText = "Akses khusus karyawan & dosen Universitas Pamulang: Nikmati ekstra diskon 20% seluruh produk dan kemudahan pembayaran potong gaji.";
    }
  }
}

function togglePassword(inputId, btnEl) {
  const inp = document.getElementById(inputId);
  if (!inp) return;
  if (inp.type === "password") {
    inp.type = "text";
    btnEl.innerText = "🙈";
  } else {
    inp.type = "password";
    btnEl.innerText = "👁️";
  }
}

function showLoginAlert(message, isError = true) {
  const alertBox = document.getElementById('login-alert');
  if (!alertBox) return;
  alertBox.style.display = 'block';
  alertBox.className = isError ? 'login-alert error' : 'login-alert success';
  alertBox.innerHTML = message;
}

function fillDemoAccount(mode) {
  if (mode === 'CUSTOMER') {
    document.getElementById('cust-email').value = "mahasiswa.unpam@gmail.com";
    document.getElementById('cust-pass').value = "unpam2026";
    document.getElementById('cust-captcha').value = captchaAnswer;
  } else {
    document.getElementById('emp-nip').value = "NIP-19920817";
    document.getElementById('emp-pass').value = "stafunpam2026";
    document.getElementById('emp-pin').value = "123456";
  }
}

function generateSessionToken() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let token = 'SEC-';
  for (let i = 0; i < 12; i++) {
    token += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return token;
}

function handleSecureLogin(event, mode) {
  event.preventDefault();

  if (failedLoginAttempts >= 5) {
    showLoginAlert("🔒 Terlalu banyak percobaan gagal. Silakan muat ulang halaman demi keamanan.");
    return;
  }

  if (mode === 'CUSTOMER') {
    const emailVal = document.getElementById('cust-email').value.trim();
    const passVal = document.getElementById('cust-pass').value;
    const capVal = parseInt(document.getElementById('cust-captcha').value, 10);

    if (emailVal.length < 4) {
      failedLoginAttempts++;
      showLoginAlert("⚠️ Masukkan Email, NIM, atau Nomor HP yang valid.");
      return;
    }
    if (passVal.length < 6) {
      failedLoginAttempts++;
      showLoginAlert("⚠️ Kata sandi minimal harus 6 karakter demi keamanan akun.");
      return;
    }
    if (capVal !== captchaAnswer) {
      failedLoginAttempts++;
      showLoginAlert("⚠️ Jawaban verifikasi keamanan (Captcha) salah. Silakan hitung ulang.");
      generateCaptcha();
      document.getElementById('cust-captcha').value = "";
      return;
    }

    currentRole = 'CUSTOMER';
    userSession = {
      id: emailVal,
      displayName: emailVal.split('@')[0],
      role: 'CUSTOMER',
      token: generateSessionToken(),
      loginTime: new Date().toLocaleTimeString('id-ID')
    };
  } else {
    const nipVal = document.getElementById('emp-nip').value.trim();
    const passVal = document.getElementById('emp-pass').value;
    const pinVal = document.getElementById('emp-pin').value.trim();

    if (nipVal.length < 5) {
      failedLoginAttempts++;
      showLoginAlert("⚠️ Masukkan NIP / NIDN / ID Karyawan minimal 5 karakter.");
      return;
    }
    if (passVal.length < 6) {
      failedLoginAttempts++;
      showLoginAlert("⚠️ Kata sandi kepegawaian minimal 6 karakter.");
      return;
    }
    if (!/^\d{6}$/.test(pinVal)) {
      failedLoginAttempts++;
      showLoginAlert("⚠️ Kode Keamanan / PIN Staf harus berupa 6 digit angka.");
      return;
    }

    currentRole = 'EMPLOYEE';
    userSession = {
      id: nipVal.toUpperCase(),
      displayName: nipVal.toUpperCase(),
      role: 'EMPLOYEE',
      token: generateSessionToken(),
      loginTime: new Date().toLocaleTimeString('id-ID')
    };
  }

  failedLoginAttempts = 0;
  saveStorage();
  showLoginAlert("✅ Verifikasi keamanan berhasil! Mengalihkan ke toko...", false);
  setTimeout(() => {
    window.location.href = "katalog.html";
  }, 550);
}

function logoutUser(e) {
  if (e) e.preventDefault();
  userSession = null;
  localStorage.removeItem('unpam_session_v7');
  window.location.href = "index.html";
}

function verifyActiveSession() {
  const isLoginPage = document.body.classList.contains('login-body');
  if (!isLoginPage && (!userSession || !userSession.token)) {
    window.location.href = "index.html";
  }
}

function openProductDetail(productId) {
  window.location.href = `produk.html?id=${productId}`;
}

function activateFlashFilter(e) {
  const flashBtn = document.getElementById('pill-flash');
  if (flashBtn) {
    e.preventDefault();
    filterCategory('FLASH', flashBtn);
    flashBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
    document.querySelectorAll('.realistic-bottom-dock .dock-item').forEach(el => el.classList.remove('active'));
    e.currentTarget.classList.add('active');
  }
}

// ================= PENGATURAN TAMPILAN KHUSUS PELANGGAN VS KARYAWAN =================
function updateHeaderUI() {
  const isEmployee = (currentRole === 'EMPLOYEE');

  if (isEmployee) {
    document.body.classList.add('employee-theme');
  } else {
    document.body.classList.remove('employee-theme');
  }

  const walletRoleTagEl = document.getElementById('wallet-role-tag');
  const walletBalanceEl = document.getElementById('wallet-balance');
  const navCartCountEl = document.getElementById('nav-cart-count');
  const bottomCartCountEl = document.getElementById('bottom-cart-count');
  const topRoleBadgeEl = document.getElementById('top-role-badge');
  const topRoleSepEl = document.getElementById('top-role-sep');
  const topUserGreetingEl = document.getElementById('top-user-greeting');
  const headerSubBadgeEl = document.getElementById('header-sub-badge');

  const totalItemsInCart = cart.reduce((sum, item) => sum + (item.qty || 1), 0);

  if (walletBalanceEl) walletBalanceEl.innerText = formatRupiah(balances[currentRole]);
  if (navCartCountEl) navCartCountEl.innerText = totalItemsInCart;
  if (bottomCartCountEl) {
    bottomCartCountEl.innerText = totalItemsInCart;
    bottomCartCountEl.style.display = totalItemsInCart > 0 ? 'flex' : 'none';
  }

  if (isEmployee) {
    if (walletRoleTagEl) walletRoleTagEl.innerText = '(Karyawan)';
    if (headerSubBadgeEl && headerSubBadgeEl.innerText === 'UNPAM') {
      headerSubBadgeEl.innerText = 'Karyawan';
    }
  } else {
    if (walletRoleTagEl) walletRoleTagEl.innerText = '';
    if (headerSubBadgeEl && headerSubBadgeEl.innerText === 'Karyawan') {
      headerSubBadgeEl.innerText = 'UNPAM';
    }
  }
}

// ================= ROTASI PROMO & DISKON DINAMIS TIAP 2 DETIK =================
let promoTick = 0;
let promoIntervalId = null;

function startPromoRotator() {
  if (promoIntervalId) clearInterval(promoIntervalId);

  const isEmployee = (currentRole === 'EMPLOYEE');

  const bannerSlides = isEmployee ? [
    {
      tag: "🪪 PORTAL INTERNAL KARYAWAN & DOSEN",
      title: "EKSTRA DISKON KARYAWAN 20% + POTONG GAJI",
      desc: "Harga seluruh produk di bawah sudah otomatis dipotong tambahan 20% khusus staf kampus!",
      badge: "EKSTRA 20% OFF"
    },
    {
      tag: "💳 FASILITAS POTONG GAJI BULANAN",
      title: "BELANJA SEKARANG, POTONG GAJI BULAN DEPAN",
      desc: "Pilih metode Potong Gaji saat checkout tanpa perlu top up saldo terlebih dahulu.",
      badge: "POTONG GAJI"
    },
    {
      tag: "🚚 PENGIRIMAN INTERNAL KAMPUS",
      title: "GRATIS ANTAR KE RUANG FAKULTAS & UNIT",
      desc: "Pengiriman bebas ongkos kirim ke seluruh gedung kampus Universitas Pamulang.",
      badge: "GRATIS ONGKIR"
    }
  ] : [
    {
      tag: "DIRECT MARKETING • OFFICIAL STORE",
      title: "MERCHANDISE RESMI KAMPUS",
      desc: "Klik produk mana saja untuk melihat spesifikasi lengkap, ulasan, dan kustomisasi nama",
      badge: "DISKON S/D 70%"
    },
    {
      tag: "🚚 PROMO PENGIRIMAN HARI INI",
      title: "GRATIS ONGKIR RP0 SE-JABODETABEK",
      desc: "Klaim otomatis tanpa minimum belanja khusus pengiriman kampus & rumah!",
      badge: "GRATIS ONGKIR"
    },
    {
      tag: "⚡ FLASH SALE & CASHBACK UNPAMPAY",
      title: "CASHBACK 50% BAYAR PAKAI UNPAMPAY",
      desc: "Isi saldo UnpamPay sekarang dan nikmati potongan ekstra saat checkout!",
      badge: "CASHBACK 50%"
    },
    {
      tag: "🎁 VOUCHER SPESIAL PELANGGAN",
      title: "GRATIS SABLON & GRAFIR NAMA KUSTOM",
      desc: "Pilih varian ukuran dan masukkan nama kustom di halaman detail produk!",
      badge: "FREE CUSTOM"
    }
  ];

  promoIntervalId = setInterval(() => {
    promoTick++;

    const bannerEl = document.getElementById('dynamic-banner');
    if (bannerEl) {
      const slide = bannerSlides[promoTick % bannerSlides.length];
      document.getElementById('banner-tag').innerText = slide.tag;
      document.getElementById('banner-title').innerText = slide.title;
      document.getElementById('banner-desc').innerText = slide.desc;

      const badgeEl = document.getElementById('banner-badge');
      badgeEl.innerText = slide.badge;
      badgeEl.classList.remove('pulse-pop');
      void badgeEl.offsetWidth;
      badgeEl.classList.add('pulse-pop');
    }

    document.querySelectorAll('.ribbon-discount').forEach(ribbon => {
      const baseText = ribbon.getAttribute('data-base-discount');
      const variants = [
        { text: baseText, cls: "" },
        { text: "GRATIS<br>ONGKIR", cls: "promo-green" },
        { text: "CASHBACK<br>50%", cls: "promo-purple" },
        { text: "FLASH<br>DEAL ⚡", cls: "promo-red" }
      ];
      const current = variants[promoTick % variants.length];
      ribbon.innerHTML = current.text;
      ribbon.className = `ribbon-discount ${current.cls} pulse-pop`;
    });

    document.querySelectorAll('.tag-dynamic-promo').forEach(tag => {
      const promoTags = isEmployee ? [
        { text: "🪪 Ekstra Diskon 20%", cls: "promo-blue" },
        { text: "💳 Bisa Potong Gaji", cls: "promo-orange" },
        { text: "🚚 Gratis Antar Kampus", cls: "" }
      ] : [
        { text: "🚚 Gratis Ongkir", cls: "" },
        { text: "🔥 Diskon Kilat", cls: "promo-orange" },
        { text: "💳 Cashback UnpamPay", cls: "promo-blue" },
        { text: "✨ Bisa COD Kampus", cls: "" }
      ];
      const currentTag = promoTags[promoTick % promoTags.length];
      tag.innerText = currentTag.text;
      tag.className = `tag-dynamic-promo ${currentTag.cls}`;
    });

  }, 2000);
}

// ================= MODAL TOP UP UNPAMPAY =================
let pendingTopUp = {
  nominal: 0,
  methodCode: 'VA',
  methodLabel: '',
  paymentCode: '',
  bankName: 'BCA'
};

function openTopUpModal() {
  const modal = document.getElementById('topup-modal');
  if (!modal) return;
  const roleLabelEl = document.getElementById('modal-role-label');
  if (roleLabelEl) {
    roleLabelEl.innerText = currentRole === 'EMPLOYEE' ? '(Karyawan)' : '';
  }
  document.getElementById('modal-current-saldo').innerText = formatRupiah(balances[currentRole]);
  backToTopUpStep1();
  modal.classList.add('show');
}

function closeTopUpModal() {
  const modal = document.getElementById('topup-modal');
  if (modal) modal.classList.remove('show');
}

function selectNominal(amount, btnEl) {
  document.getElementById('custom-topup-input').value = amount;
  document.querySelectorAll('.nom-btn').forEach(btn => btn.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
}

function clearActiveNominal() {
  document.querySelectorAll('.nom-btn').forEach(btn => btn.classList.remove('active'));
}

function backToTopUpStep1() {
  const step1 = document.getElementById('topup-step-1');
  const step2 = document.getElementById('topup-step-2');
  if (step1) step1.style.display = 'block';
  if (step2) step2.style.display = 'none';
}

function copyPaymentCode(codeText, btnEl) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(codeText);
  }
  const orig = btnEl.innerText;
  btnEl.innerText = "Tersalin ✓";
  showSystemToast("success", "Kode Berhasil Disalin", `Kode <strong>${codeText}</strong> siap ditempel di aplikasi pembayaran Anda.`);
  setTimeout(() => { btnEl.innerText = orig; }, 1600);
}

function switchVABank(bankName, btnEl) {
  pendingTopUp.bankName = bankName;
  const prefixes = { BCA: "3901", BRI: "8881", Mandiri: "89508" };
  const randomSuffix = pendingTopUp.paymentCode.slice(-10);
  pendingTopUp.paymentCode = prefixes[bankName] + randomSuffix;
  pendingTopUp.methodLabel = `Virtual Account ${bankName}`;

  document.querySelectorAll('.bank-pill').forEach(b => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
  document.getElementById('va-number-display').innerText = pendingTopUp.paymentCode;
  document.getElementById('va-bank-title').innerText = `Virtual Account ${bankName}`;
}

function generateQRISSvg(seedStr) {
  let cells = '';
  let hash = 0;
  for (let i = 0; i < seedStr.length; i++) {
    hash = ((hash << 5) - hash) + seedStr.charCodeAt(i);
    hash |= 0;
  }
  const size = 21;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const topLeft = (r < 7 && c < 7);
      const topRight = (r < 7 && c >= size - 7);
      const bottomLeft = (r >= size - 7 && c < 7);
      if (topLeft || topRight || bottomLeft) continue;

      const bit = Math.abs((hash + r * 31 + c * 17) ^ (r * c)) % 3 === 0;
      if (bit) {
        cells += `<rect x="${10 + c * 6}" y="${10 + r * 6}" width="5" height="5" fill="#0f172a"/>`;
      }
    }
  }

  return `
    <svg width="144" height="144" viewBox="0 0 146 146" xmlns="http://www.w3.org/2000/svg">
      <rect width="146" height="146" fill="#ffffff"/>
      <rect x="10" y="10" width="36" height="36" fill="none" stroke="#0f172a" stroke-width="5"/>
      <rect x="20" y="20" width="16" height="16" fill="#0f172a"/>
      <rect x="100" y="10" width="36" height="36" fill="none" stroke="#0f172a" stroke-width="5"/>
      <rect x="110" y="20" width="16" height="16" fill="#0f172a"/>
      <rect x="10" y="100" width="36" height="36" fill="none" stroke="#0f172a" stroke-width="5"/>
      <rect x="20" y="110" width="16" height="16" fill="#0f172a"/>
      ${cells}
      <rect x="56" y="61" width="34" height="22" rx="3" fill="#ee4d2d"/>
      <text x="73" y="75" font-size="8" font-weight="bold" fill="#ffffff" text-anchor="middle">QRIS</text>
    </svg>
  `;
}

function generatePaymentInstruction() {
  const inputVal = document.getElementById('custom-topup-input').value;
  const nominal = parseInt(inputVal, 10);

  if (!nominal || nominal < 10000) {
    showSystemToast("error", "Nominal Top Up Tidak Valid", "Minimal pengisian saldo UnpamPay adalah <strong>Rp10.000</strong>.");
    return;
  }

  const selectedMethodEl = document.querySelector('input[name="topupMethod"]:checked');
  const methodCode = selectedMethodEl ? selectedMethodEl.value : "VA";

  pendingTopUp.nominal = nominal;
  pendingTopUp.methodCode = methodCode;

  const box = document.getElementById('payment-instruction-box');
  const random10 = Math.floor(1000000000 + Math.random() * 9000000000).toString();
  const roleSuffix = currentRole === 'EMPLOYEE' ? ' (Karyawan)' : '';

  if (methodCode === 'VA') {
    pendingTopUp.bankName = 'BCA';
    pendingTopUp.paymentCode = '3901' + random10;
    pendingTopUp.methodLabel = 'Virtual Account BCA';

    box.innerHTML = `
      <div class="pay-detail-card">
        <div class="pay-detail-header">
          <span>🏦 <strong id="va-bank-title">Virtual Account BCA</strong></span>
          <span style="color:#059669; font-weight:bold;">Otomatis</span>
        </div>
        <div style="font-size:0.8rem; color:#64748b;">Total Top Up UnpamPay${roleSuffix}</div>
        <div class="pay-nominal-highlight">${formatRupiah(nominal)}</div>

        <div class="bank-select-row">
          <button type="button" class="bank-pill active" onclick="switchVABank('BCA', this)">BCA VA</button>
          <button type="button" class="bank-pill" onclick="switchVABank('BRI', this)">BRI VA</button>
          <button type="button" class="bank-pill" onclick="switchVABank('Mandiri', this)">Mandiri VA</button>
        </div>

        <div style="font-size:0.78rem; color:#475569; margin-bottom:4px;">Nomor Virtual Account Pembayaran:</div>
        <div class="code-copy-box">
          <span class="code-number-text" id="va-number-display">${pendingTopUp.paymentCode}</span>
          <button type="button" class="btn-copy-code" onclick="copyPaymentCode(pendingTopUp.paymentCode, this)">Salin</button>
        </div>

        <div class="pay-steps-note">
          <strong>Cara Pembayaran:</strong><br>
          1. Buka m-Banking / ATM pilihan Anda.<br>
          2. Pilih menu <strong>Transfer Virtual Account</strong> & masukkan nomor VA di atas.<br>
          3. Pastikan nama penerima <strong>UNPAMPAY TOPUP</strong>, lalu klik <em>Saya Sudah Bayar</em>.
        </div>
      </div>
    `;
  } else if (methodCode === 'QRIS') {
    const qrisRef = "QRIS-UNPAM-" + Math.floor(100000 + Math.random() * 900000);
    pendingTopUp.paymentCode = qrisRef;
    pendingTopUp.methodLabel = 'QRIS Instan';

    box.innerHTML = `
      <div class="pay-detail-card">
        <div class="pay-detail-header">
          <span>📱 <strong>Scan QRIS Instan</strong></span>
          <span style="color:#ee4d2d; font-weight:bold;">NMID: ID1020268899</span>
        </div>
        <div style="font-size:0.8rem; color:#64748b;">Total Pembayaran QRIS${roleSuffix}</div>
        <div class="pay-nominal-highlight">${formatRupiah(nominal)}</div>

        <div class="qris-frame">
          <div class="qris-badge-top">QRIS • UNPAMMALL</div>
          ${generateQRISSvg(qrisRef + nominal)}
          <div style="font-size:0.72rem; color:#64748b; margin-top:4px;">Ref: ${qrisRef}</div>
        </div>

        <div class="pay-steps-note">
          <strong>Cara Pembayaran QRIS:</strong><br>
          1. Buka aplikasi <strong>GoPay, OVO, DANA, ShopeePay, atau m-Banking</strong>.<br>
          2. Scan kode QR di atas & pastikan nominal sesuai.<br>
          3. Setelah berhasil di aplikasi Anda, klik tombol <strong>Saya Sudah Bayar</strong>.
        </div>
      </div>
    `;
  } else {
    const alfaCode = "UNPM-" + Math.floor(10000000 + Math.random() * 90000000);
    pendingTopUp.paymentCode = alfaCode;
    pendingTopUp.methodLabel = 'Minimarket (Alfamart / Indomaret)';

    box.innerHTML = `
      <div class="pay-detail-card">
        <div class="pay-detail-header">
          <span>🏪 <strong>Alfamart / Indomaret</strong></span>
          <span style="color:#d97706; font-weight:bold;">Tunai Kasir</span>
        </div>
        <div style="font-size:0.8rem; color:#64748b;">Total Bayar di Kasir${roleSuffix}</div>
        <div class="pay-nominal-highlight">${formatRupiah(nominal)}</div>

        <div style="font-size:0.78rem; color:#475569; margin-bottom:4px;">Kode Pembayaran Gerai Minimarket:</div>
        <div class="code-copy-box">
          <span class="code-number-text">${alfaCode}</span>
          <button type="button" class="btn-copy-code" onclick="copyPaymentCode('${alfaCode}', this)">Salin</button>
        </div>

        <div class="pay-steps-note">
          <strong>Cara Pembayaran di Kasir:</strong><br>
          1. Kunjungi gerai <strong>Alfamart, Alfamidi, atau Indomaret</strong> terdekat.<br>
          2. Sampaikan ke kasir ingin bayar <strong>Top Up UnpamPay / Merchant</strong>.<br>
          3. Tunjukkan kode pembayaran <strong>${alfaCode}</strong> & bayar tunai.
        </div>
      </div>
    `;
  }

  document.getElementById('topup-step-1').style.display = 'none';
  document.getElementById('topup-step-2').style.display = 'block';
}

function completeTopUpPayment() {
  const nominal = pendingTopUp.nominal;
  balances[currentRole] += nominal;

  const now = new Date();
  const dateStr = now.toLocaleDateString('id-ID', {
    day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
  });

  topupHistory.unshift({
    id: "TOP-" + Math.floor(100000 + Math.random() * 900000),
    date: dateStr,
    role: currentRole === 'EMPLOYEE' ? 'Karyawan' : 'Pelanggan',
    method: `${pendingTopUp.methodLabel} (${pendingTopUp.paymentCode})`,
    amount: nominal
  });

  saveStorage();
  updateHeaderUI();
  renderTopUpHistoryPage();
  const inlineWallet = document.getElementById('checkout-wallet-inline');
  if (inlineWallet) inlineWallet.innerText = formatRupiah(balances[currentRole]);
  closeTopUpModal();

  showSystemToast(
    "success",
    "Top Up UnpamPay Berhasil!",
    `Saldo bertambah <strong>+${formatRupiah(nominal)}</strong> via ${pendingTopUp.methodLabel}. Total saldo: <strong>${formatRupiah(balances[currentRole])}</strong>.`
  );
}

function calculatePrice(product) {
  let price = product.basePrice;
  if (product.discountPercent > 0) {
    price = price - (price * product.discountPercent / 100);
  }
  if (currentRole === 'EMPLOYEE') {
    price = price - (price * 0.20);
  }
  return Math.round(price);
}

// ================= HALAMAN KATALOG =================
function filterCategory(cat, btnEl) {
  activeCategory = cat;
  document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
  const keyword = document.getElementById('search-input') ? document.getElementById('search-input').value : "";
  renderProducts(keyword);
}

function createProductCardHTML(p) {
  const finalPrice = calculatePrice(p);
  const isEmployee = (currentRole === 'EMPLOYEE');
  const showOldPrice = (p.discountPercent > 0 || isEmployee);

  const baseDiscountText = p.discountPercent > 0
    ? (isEmployee ? `-${p.discountPercent}%+20%<br>STAF` : `-${p.discountPercent}%<br>OFF`)
    : (isEmployee ? `-20%<br>STAF` : `PROMO<br>SPESIAL`);

  return `
    <div class="shopee-card" onclick="openProductDetail(${p.id})" title="Klik untuk melihat detail & deskripsi ${p.name}">
      <span class="ribbon-mall">${isEmployee ? '🪪 Harga Karyawan' : 'Mall • Official'}</span>
      <span class="ribbon-discount" data-base-discount="${baseDiscountText}">${baseDiscountText}</span>
      <div>
        <div class="product-photo-box">
          <img src="${p.photoUrl}" alt="${p.name}" loading="lazy" onerror="this.onerror=null; this.src='${p.fallbackPhoto}';">
          <span class="photo-official-stamp">${p.badgeStamp}</span>
        </div>
        <div class="card-body">
          <div class="product-cat-label">${p.category}</div>
          <h3 class="product-title">${p.name}</h3>
          <div class="price-row">
            <span class="price-now">${formatRupiah(finalPrice)}</span>
            ${showOldPrice ? `<span class="price-old">${formatRupiah(p.basePrice)}</span>` : ''}
          </div>
          <div class="meta-row">
            <span class="tag-dynamic-promo">${p.shippingFee === 0 ? '🚚 Gratis Ongkir' : '🚚 Ongkir ' + formatRupiah(p.shippingFee)}</span>
            <span>⏱️ ${p.shippingDays}</span>
          </div>
          <div class="meta-row" style="margin-bottom:2px;">
            <span style="color:#059669; font-weight:700;">🛵 Mitra Ojol / Kurir</span>
            <span>⭐ ${p.rating} | ${p.sold}</span>
          </div>
        </div>
      </div>
      <div class="card-detail-cta">Lihat Deskripsi & Pesan →</div>
    </div>
  `;
}

function renderProducts(filterKeyword = "") {
  const container = document.getElementById('product-list');
  if (!container) return;

  const isEmployee = (currentRole === 'EMPLOYEE');
  const statusEl = document.getElementById('role-status');
  const statusIconEl = document.getElementById('status-icon');
  const catTitleEl = document.getElementById('catalog-section-title');

  if (statusEl) {
    statusEl.innerText = isEmployee
      ? "Akun Karyawan Aktif • Ekstra Diskon 20% + Fasilitas Potong Gaji"
      : "Gratis Ongkir se-Jabodetabek & Gratis Kustom Nama";
  }
  if (statusIconEl) {
    statusIconEl.innerText = isEmployee ? "🪪" : "🏷️";
  }
  if (catTitleEl) {
    if (activeCategory === 'FLASH') {
      catTitleEl.innerText = "⚡ FLASH SALE HARI INI (DISKON SPESIAL ≥ 30%)";
    } else if (isEmployee) {
      catTitleEl.innerText = "🪪 KATALOG KHUSUS KARYAWAN (HARGA SUDAH DIPOTONG EKSTRA 20%)";
    } else {
      catTitleEl.innerText = "⚡ KATALOG LENGKAP & DEEP DISCOUNTER";
    }
  }

  const filtered = products.filter(p => {
    const matchName = p.name.toLowerCase().includes(filterKeyword.toLowerCase());
    let matchCat = true;
    if (activeCategory === 'FLASH') {
      matchCat = (p.discountPercent >= 30);
    } else if (activeCategory !== 'ALL') {
      matchCat = (p.category === activeCategory);
    }
    return matchName && matchCat;
  });

  container.innerHTML = '';
  if (filtered.length === 0) {
    container.innerHTML = '<p style="color:#666;">Produk tidak ditemukan.</p>';
    return;
  }

  filtered.forEach(p => {
    container.innerHTML += createProductCardHTML(p);
  });
}

function searchProducts() {
  const keyword = document.getElementById('search-input').value;
  renderProducts(keyword);
}

// ================= HALAMAN DETAIL PRODUK TERPISAH (produk.html) =================
let selectedVariantValue = "";
let selectedQuantity = 1;

function renderProductDetailPage() {
  const detailContainer = document.getElementById('product-detail-container');
  if (!detailContainer) return;

  const params = new URLSearchParams(window.location.search);
  const productId = parseInt(params.get('id'), 10) || 1;
  const product = products.find(p => p.id === productId) || products[0];

  document.title = `${product.name} - UnpamMall`;
  const breadCat = document.getElementById('bread-category');
  const breadName = document.getElementById('bread-name');
  if (breadCat) breadCat.innerText = product.category;
  if (breadName) breadName.innerText = product.name;

  selectedVariantValue = product.variants[0];
  selectedQuantity = 1;

  const isEmployee = (currentRole === 'EMPLOYEE');
  const finalPrice = calculatePrice(product);
  const showOldPrice = (product.discountPercent > 0 || isEmployee);
  const totalDiscountLabel = isEmployee
    ? `DISKON ${product.discountPercent}% + EKSTRA 20% KARYAWAN`
    : `DISKON ${product.discountPercent}%`;

  const variantButtonsHtml = product.variants.map((v, idx) =>
    `<button type="button" class="variant-pill ${idx === 0 ? 'active' : ''}" onclick="selectDetailVariant('${v.replace(/'/g, "\'")}', this)">${v}</button>`
  ).join('');

  const specsRowsHtml = Object.entries(product.specs).map(([key, val]) =>
    `<tr><td>${key}</td><td>${val}</td></tr>`
  ).join('');

  detailContainer.innerHTML = `
    <div class="detail-main-card">
      <div class="detail-gallery-col">
        <div class="detail-main-photo">
          <img src="${product.photoUrl}" alt="${product.name}" onerror="this.onerror=null; this.src='${product.fallbackPhoto}';">
          <span class="photo-official-stamp">${product.badgeStamp}</span>
        </div>
        <div class="detail-guarantee-strip">
          <span>✅ 100% Produk Original</span>
          <span>🚚 Gratis Ongkir Kampus</span>
          <span>🎨 Gratis Kustom Nama</span>
        </div>
      </div>

      <div class="detail-info-col">
        <div class="detail-badge-row">
          <span class="badge-mall-inline">Mall • Official Store</span>
          <span style="font-size:0.8rem; color:#64748b; font-weight:600;">Kategori: ${product.category}</span>
        </div>

        <h1>${product.name}</h1>

        <div class="detail-rating-bar">
          <span><strong style="color:#ee4d2d;">⭐ ${product.rating}</strong> (${product.reviewsCount})</span>
          <span>|</span>
          <span><strong>${product.sold}</strong></span>
          <span>|</span>
          <span style="color:#059669; font-weight:600;">Stok Tersedia: ${product.stock}</span>
        </div>

        <div class="detail-price-box">
          <div class="detail-price-main">
            <span class="detail-price-now">${formatRupiah(finalPrice)}</span>
            ${showOldPrice ? `<span class="detail-price-old">${formatRupiah(product.basePrice)}</span>` : ''}
            <span class="detail-discount-pill">${totalDiscountLabel}</span>
          </div>
          <div style="font-size:0.8rem; color:#059669; margin-top:6px; font-weight:600;">
            ${isEmployee ? '🪪 Harga Khusus Karyawan sudah termasuk ekstra potongan 20% + bisa Potong Gaji!' : '🛍️ Harga Promo Spesial • Gratis Kustom Nama'}
          </div>
        </div>

        <div class="detail-shipping-card">
          <div class="dsc-row">
            <span class="dsc-label">🚚 Ongkos Kirim:</span>
            <strong style="color:#059669;">${product.shippingFee === 0 ? 'GRATIS ONGKIR (Rp0)' : formatRupiah(product.shippingFee) + ' (Reguler)'}</strong>
          </div>
          <div class="dsc-row">
            <span class="dsc-label">⏱️ Lama Pengiriman:</span>
            <strong>${product.shippingDays}</strong>
          </div>
          <div class="dsc-row">
            <span class="dsc-label">🛵 Mitra Pengiriman:</span>
            <span>PamulangRide Instant (Ojol Lokal), UnpamExpress Same-Day, SuryaKencana Reguler</span>
          </div>
        </div>

        <div class="detail-option-group">
          <label class="detail-option-label">Pilih Varian / Ukuran:</label>
          <div class="variant-pill-group">
            ${variantButtonsHtml}
          </div>
        </div>

        <div class="detail-option-group">
          <label class="detail-option-label" for="detail-custom-text">Kustomisasi Nama / NIM / Catatan Sablon (Opsional):</label>
          <input type="text" id="detail-custom-text" class="modal-input" placeholder="Contoh: Ahmad Fauzi - 221011400123 (Kosongkan jika polos)">
        </div>

        <div class="detail-option-group">
          <label class="detail-option-label">Kuantitas:</label>
          <div class="qty-control-row">
            <div class="qty-box">
              <button type="button" onclick="changeDetailQty(-1)">−</button>
              <span id="detail-qty-display">1</span>
              <button type="button" onclick="changeDetailQty(1)">+</button>
            </div>
            <span style="font-size:0.82rem; color:#64748b;">Tersisa ${product.stock} buah</span>
          </div>
        </div>

        <div class="detail-action-buttons">
          <button type="button" class="btn-outline-cart" onclick="addDetailToCart(${product.id}, false)">🛒 Masukkan Keranjang</button>
          <button type="button" class="btn-solid-buy" onclick="addDetailToCart(${product.id}, true)">Beli Sekarang</button>
        </div>
      </div>
    </div>

    <div class="detail-spec-card">
      <h2 class="detail-spec-title">📋 SPESIFIKASI PRODUK</h2>
      <table class="spec-table">
        <tbody>
          ${specsRowsHtml}
        </tbody>
      </table>

      <h2 class="detail-spec-title">📝 DESKRIPSI LENGKAP PRODUK</h2>
      <div class="detail-description-text">${product.description}</div>
    </div>
  `;

  const relatedContainer = document.getElementById('related-products-list');
  if (relatedContainer) {
    const related = products.filter(item => item.id !== product.id).slice(0, 4);
    relatedContainer.innerHTML = '';
    related.forEach(item => {
      relatedContainer.innerHTML += createProductCardHTML(item);
    });
  }
}

function selectDetailVariant(variantName, btnEl) {
  selectedVariantValue = variantName;
  document.querySelectorAll('.variant-pill').forEach(btn => btn.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
}

function changeDetailQty(delta) {
  selectedQuantity = Math.max(1, selectedQuantity + delta);
  const disp = document.getElementById('detail-qty-display');
  if (disp) disp.innerText = selectedQuantity;
}

function addDetailToCart(productId, goCheckoutImmediately) {
  const product = products.find(p => p.id === productId);
  const customInput = document.getElementById('detail-custom-text');
  const customText = (customInput && customInput.value.trim() !== "")
    ? customInput.value.trim()
    : "Tanpa Kustom";

  const chosenVariant = selectedVariantValue || product.variants[0];

  cart.push({
    product: product,
    size: chosenVariant,
    customText: customText,
    qty: selectedQuantity
  });

  saveStorage();
  updateHeaderUI();

  if (goCheckoutImmediately) {
    window.location.href = "keranjang.html?step=checkout";
  } else {
    showProductAddedToast(product, chosenVariant, selectedQuantity, customText);
  }
}

// ================= FITUR GOOGLE MAPS & ALAMAT PENGGUNA =================
function getActiveUserAddress() {
  return userAddresses[currentRole] || null;
}

function updateGmapsFrame(queryText) {
  const cleanQuery = (queryText && queryText.trim() !== "") ? queryText.trim() : "Universitas Pamulang Pusat";
  const encoded = encodeURIComponent(cleanQuery);
  const iframe = document.getElementById('gmaps-preview-iframe');
  const extLink = document.getElementById('gmaps-external-link');
  if (iframe) {
    iframe.src = `https://maps.google.com/maps?q=${encoded}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
  }
  if (extLink) {
    extLink.href = `https://www.google.com/maps/search/?api=1&query=${encoded}`;
  }
}

function previewGmapsFromInput() {
  clearTimeout(window._gmapDebounce);
  window._gmapDebounce = setTimeout(() => {
    const q = document.getElementById('gmaps-search-query').value;
    if (q.trim().length >= 3) {
      updateGmapsFrame(q);
    }
  }, 550);
}

function searchOnGoogleMaps() {
  const q = document.getElementById('gmaps-search-query').value.trim();
  if (!q) {
    showSystemToast("warning", "Masukkan Kata Kunci Lokasi", "Ketik nama jalan, gedung, atau kelurahan untuk mencari titik di Google Maps.");
    return;
  }
  updateGmapsFrame(q);
  const detailEl = document.getElementById('addr-detail');
  if (detailEl && detailEl.value.trim() === "") {
    detailEl.value = q;
  }
  showSystemToast("success", "Titik Lokasi Ditemukan", `Peta diarahkan ke <strong>${q}</strong>.`);
}

function applyCampusPreset(campusType) {
  if (campusType === 'PUSAT') {
    document.getElementById('addr-label').value = "Kampus Pusat UNPAM";
    document.getElementById('addr-city').value = "Pamulang, Tangerang Selatan 15417";
    document.getElementById('addr-detail').value = "Jl. Surya Kencana No.1, Gedung A Lantai 1 (Lobby Utama Kampus Pusat UNPAM), Pamulang Barat";
    document.getElementById('gmaps-search-query').value = "Universitas Pamulang Pusat";
    updateGmapsFrame("Universitas Pamulang Pusat");
    showSystemToast("info", "Titik Kampus Pusat Dipilih", "Alamat & pin Google Maps Kampus Pusat UNPAM otomatis terisi.");
  } else {
    document.getElementById('addr-label').value = "Kampus Viktor UNPAM";
    document.getElementById('addr-city').value = "Serpong, Tangerang Selatan 15310";
    document.getElementById('addr-detail').value = "Jl. Raya Puspitek No.46, Gedung Viktor Kampus 2 UNPAM, Buaran, Serpong";
    document.getElementById('gmaps-search-query').value = "Universitas Pamulang Kampus Viktor";
    updateGmapsFrame("Universitas Pamulang Kampus Viktor");
    showSystemToast("info", "Titik Kampus Viktor Dipilih", "Alamat & pin Google Maps Kampus Viktor Serpong otomatis terisi.");
  }
}

function detectCurrentLocationGPS() {
  if (!navigator.geolocation) {
    showSystemToast("error", "GPS Tidak Didukung", "Browser Anda tidak mendukung deteksi lokasi otomatis. Gunakan kotak pencarian peta di bawah.");
    return;
  }

  showSystemToast("info", "Mendeteksi Titik GPS...", "Mohon izinkan akses lokasi pada browser untuk mengisi alamat otomatis.");

  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const lat = pos.coords.latitude.toFixed(6);
      const lon = pos.coords.longitude.toFixed(6);
      updateGmapsFrame(`${lat},${lon}`);

      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=18&addressdetails=1`);
        const data = await res.json();
        if (data && data.address) {
          const a = data.address;
          const road = a.road || a.pedestrian || a.suburb || "Titik Koordinat GPS";
          const village = a.village || a.suburb || a.neighbourhood || "";
          const city = a.city || a.town || a.county || "Tangerang Selatan";
          const postcode = a.postcode || "";

          document.getElementById('addr-city').value = `${village ? village + ', ' : ''}${city} ${postcode}`.trim();
          document.getElementById('addr-detail').value = `${road}${village ? ', ' + village : ''} (Pin GPS: ${lat}, ${lon})`;
          document.getElementById('gmaps-search-query').value = `${lat}, ${lon}`;
          showSystemToast("success", "Lokasi GPS Berhasil Ditemukan!", `Alamat otomatis diisi berdasarkan koordinat <strong>${lat}, ${lon}</strong>.`);
          return;
        }
      } catch (err) {
        // Fallback jika offline / API reverse geocode dibatasi
      }

      document.getElementById('addr-detail').value = `Koordinat Pin Google Maps: ${lat}, ${lon} (Silakan lengkapi patokan rumah/gedung)`;
      document.getElementById('gmaps-search-query').value = `${lat}, ${lon}`;
      showSystemToast("success", "Pin Koordinat GPS Terkunci", `Peta dikunci di titik <strong>${lat}, ${lon}</strong>.`);
    },
    () => {
      showSystemToast("error", "Akses Lokasi Ditolak / Gagal", "Pastikan izin lokasi (GPS) aktif atau pilih preset Kampus / cari alamat di kotak Google Maps.");
    },
    { timeout: 8000 }
  );
}

function syncMapFromAddressFields() {
  clearTimeout(window._addrSyncDebounce);
  window._addrSyncDebounce = setTimeout(() => {
    const det = document.getElementById('addr-detail').value.trim();
    const cty = document.getElementById('addr-city').value.trim();
    const combined = `${det} ${cty}`.trim();
    if (combined.length >= 6) {
      updateGmapsFrame(combined);
    }
  }, 700);
}

function renderSavedAddress() {
  const displayEl = document.getElementById('saved-address-display');
  const formEl = document.getElementById('address-edit-form');
  const btnToggle = document.getElementById('btn-toggle-addr');
  if (!displayEl) return;

  const addr = getActiveUserAddress();
  if (!addr) {
    displayEl.innerHTML = `
      <div class="empty-address-warning">
        <span>⚠️ Anda belum mengatur alamat pengiriman. Gunakan <strong>Pin Google Maps / GPS</strong> di bawah agar cepat tanpa repot!</span>
      </div>
    `;
    if (formEl) formEl.style.display = 'block';
    if (btnToggle) btnToggle.style.display = 'none';
    if (userSession && document.getElementById('addr-name').value === "") {
      document.getElementById('addr-name').value = userSession.displayName;
    }
  } else {
    const mapQuery = encodeURIComponent(addr.mapQuery || `${addr.detail}, ${addr.city}`);
    displayEl.innerHTML = `
      <div class="addr-badge-row">
        <span class="addr-label-tag">${addr.label}</span>
        <strong>${addr.name}</strong>
        <span class="addr-phone-txt">(${addr.phone})</span>
      </div>
      <div class="addr-full-text">${addr.detail}</div>
      <div class="addr-city-text">${addr.city}</div>
      <div class="saved-gmaps-strip">
        <span>📍 Titik Google Maps Tersemat</span>
        <a href="https://www.google.com/maps/search/?api=1&query=${mapQuery}" target="_blank" rel="noopener">Lihat Titik di Google Maps ↗</a>
      </div>
    `;
    if (formEl) formEl.style.display = 'none';
    if (btnToggle) {
      btnToggle.style.display = 'inline-block';
      btnToggle.innerText = '✏️ Ubah Alamat / Maps';
    }
  }
}

function toggleAddressForm() {
  const formEl = document.getElementById('address-edit-form');
  if (!formEl) return;
  const isHidden = formEl.style.display === 'none';
  if (isHidden) {
    const addr = getActiveUserAddress();
    if (addr) {
      document.getElementById('addr-name').value = addr.name;
      document.getElementById('addr-phone').value = addr.phone;
      document.getElementById('addr-label').value = addr.label;
      document.getElementById('addr-city').value = addr.city;
      document.getElementById('addr-detail').value = addr.detail;
      updateGmapsFrame(addr.mapQuery || `${addr.detail}, ${addr.city}`);
    } else if (userSession) {
      document.getElementById('addr-name').value = userSession.displayName;
    }
    formEl.style.display = 'block';
  } else {
    formEl.style.display = 'none';
  }
}

function cancelEditAddress() {
  const addr = getActiveUserAddress();
  if (!addr) {
    showSystemToast("warning", "Alamat Belum Tersimpan", "Silakan isi dan simpan alamat pengiriman terlebih dahulu.");
    return;
  }
  document.getElementById('address-edit-form').style.display = 'none';
}

function saveUserAddress() {
  const name = document.getElementById('addr-name').value.trim();
  const phone = document.getElementById('addr-phone').value.trim();
  const label = document.getElementById('addr-label').value;
  const city = document.getElementById('addr-city').value.trim();
  const detail = document.getElementById('addr-detail').value.trim();
  const gmapQ = document.getElementById('gmaps-search-query').value.trim();

  if (!name || !phone || !city || !detail) {
    showSystemToast(
      "error",
      "Data Alamat Belum Lengkap",
      "Mohon lengkapi <strong>Nama Penerima, No. HP, Kecamatan/Kota,</strong> dan <strong>Alamat Lengkap</strong> sebelum menyimpan."
    );
    return;
  }

  userAddresses[currentRole] = {
    name,
    phone,
    label,
    city,
    detail,
    mapQuery: gmapQ || `${detail}, ${city}`
  };
  saveStorage();
  renderSavedAddress();
  showSystemToast("success", "Alamat & Pin Maps Tersimpan", `Pengiriman akan ditujukan ke <strong>${name}</strong> (${label}).`);
}

// ================= HALAMAN KERANJANG, CHECKOUT & KODE PEMBAYARAN =================
function renderCartPage() {
  const cartContainer = document.getElementById('cart-items');
  if (!cartContainer) return;

  const proceedBar = document.getElementById('cart-proceed-bar');
  const stepperEl = document.getElementById('checkout-stepper');
  const addMoreLink = document.getElementById('link-add-more-cart');
  const cartView = document.getElementById('cart-stage-view');
  const checkoutView = document.getElementById('checkout-stage-view');

  if (cart.length === 0) {
    if (proceedBar) proceedBar.style.display = 'none';
    if (stepperEl) stepperEl.style.display = 'none';
    if (addMoreLink) addMoreLink.style.display = 'none';
    if (cartView) cartView.style.display = 'block';
    if (checkoutView) checkoutView.style.display = 'none';

    cartContainer.innerHTML = `
      <div class="empty-cart-box">
        <div class="empty-cart-illustration">🛒</div>
        <h3>Keranjang Belanjamu Masih Kosong</h3>
        <p>Belum ada merchandise kampus yang dipilih. Yuk jelajahi katalog dan temukan produk favoritmu!</p>
        <a href="katalog.html" class="btn-checkout-shopee" style="display:inline-block; text-decoration:none; margin-top:8px;">
          🛍️ Mulai Belanja Sekarang
        </a>
      </div>
    `;
    return;
  }

  if (proceedBar) proceedBar.style.display = 'flex';
  if (stepperEl) stepperEl.style.display = 'flex';
  if (addMoreLink) addMoreLink.style.display = 'inline-block';

  const isEmployee = (currentRole === 'EMPLOYEE');
  let total = 0;
  let totalQty = 0;
  cartContainer.innerHTML = '';

  cart.forEach((item, index) => {
    const qty = item.qty || 1;
    const unitPrice = calculatePrice(item.product);
    const subtotal = unitPrice * qty;
    total += subtotal;
    totalQty += qty;
    const thumbUrl = item.product.photoUrl || "";
    const roleTag = isEmployee ? ' • Harga Karyawan (-20%)' : '';

    cartContainer.innerHTML += `
      <div class="cart-row">
        <div style="display:flex; align-items:center; gap:12px;">
          ${thumbUrl ? `<a href="produk.html?id=${item.product.id}"><img src="${thumbUrl}" alt="${item.product.name}" class="cart-thumb"></a>` : ''}
          <div>
            <a href="produk.html?id=${item.product.id}" style="text-decoration:none; color:#222;"><strong>${item.product.name}</strong></a>
            <span style="color:#ee4d2d; font-weight:700;">(${item.size})</span><br>
            <small style="color:#666;">Jumlah: <strong>${qty} pcs</strong> • Kustom: "${item.customText}"${roleTag}</small>
          </div>
        </div>
        <div style="text-align:right;">
          <strong style="color:#ee4d2d; font-size:1.02rem;">${formatRupiah(subtotal)}</strong>
          <button onclick="removeItem(${index})" style="margin-left:10px; color:#dc2626; border:1px solid #fecaca; background:#fef2f2; padding:4px 8px; border-radius:4px; cursor:pointer; font-size:0.78rem; font-weight:700;">Hapus</button>
        </div>
      </div>
    `;
  });

  document.getElementById('cart-total-qty').innerText = totalQty;
  document.getElementById('cart-subtotal-preview').innerText = formatRupiah(total);

  const params = new URLSearchParams(window.location.search);
  if (params.get('step') === 'checkout') {
    goToCheckoutStage();
  }
}

function removeItem(index) {
  cart.splice(index, 1);
  saveStorage();
  updateHeaderUI();
  renderCartPage();
  showSystemToast("info", "Produk Dihapus", "Item berhasil dihapus dari daftar keranjang belanja.");
}


// ================= MITRA KURIR PIHAK KETIGA (WHITE-LABEL) & ESTIMASI SAMPAI =================
const courierPartners = {
  UNPAM_INSTANT: {
    code: "UNPAM_INSTANT",
    name: "PamulangRide Instant (Mitra Ojol Lokal)",
    baseFee: 12000,
    durationLabel: "1 - 3 Jam (Pengiriman Kilat Ojol Lokal)",
    addDaysMin: 0,
    addDaysMax: 0,
    hoursWindow: 3
  },
  KAMPUS_SAMEDAY: {
    code: "KAMPUS_SAMEDAY",
    name: "UnpamExpress Same-Day",
    baseFee: 7000,
    durationLabel: "6 - 24 Jam (Maksimal 1 Hari)",
    addDaysMin: 0,
    addDaysMax: 1,
    hoursWindow: 24
  },
  REGULER_CARGO: {
    code: "REGULER_CARGO",
    name: "SuryaKencana Logistik Reguler",
    baseFee: 0,
    durationLabel: "2 - 3 Hari Kerja",
    addDaysMin: 2,
    addDaysMax: 3,
    hoursWindow: 72
  }
};

function getSelectedCourier() {
  const sel = document.querySelector('input[name="courierPartner"]:checked');
  const code = sel ? sel.value : "UNPAM_INSTANT";
  return courierPartners[code] || courierPartners.UNPAM_INSTANT;
}

function calculateShippingFeeForCart(courierObj) {
  const isEmployee = (currentRole === 'EMPLOYEE');
  if (isEmployee && courierObj.code !== 'UNPAM_INSTANT') {
    return 0; // Staf kampus gratis ongkir Same-Day & Reguler
  }
  const extraProductFee = cart.reduce((acc, item) => acc + ((item.product.shippingFee || 0) * (item.qty || 1)), 0);
  if (courierObj.code === 'REGULER_CARGO') {
    return extraProductFee;
  }
  return courierObj.baseFee + extraProductFee;
}

function computeDeliverySchedule(courierObj) {
  const now = new Date();
  const bulan = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agt", "Sep", "Okt", "Nov", "Des"];
  const hari = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

  if (courierObj.addDaysMax === 0) {
    const arrival = new Date(now.getTime() + courierObj.hoursWindow * 60 * 60 * 1000);
    const jamStr = arrival.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    return {
      durationText: courierObj.durationLabel,
      arriveUntilText: `Hari Ini (${hari[arrival.getDay()]}, ${arrival.getDate()} ${bulan[arrival.getMonth()]} ${arrival.getFullYear()}) maks. pukul ${jamStr} WIB`,
      arriveTimestamp: arrival.getTime()
    };
  } else {
    const minDate = new Date(now.getTime() + courierObj.addDaysMin * 24 * 60 * 60 * 1000);
    const maxDate = new Date(now.getTime() + courierObj.addDaysMax * 24 * 60 * 60 * 1000);
    const minStr = `${minDate.getDate()} ${bulan[minDate.getMonth()]}`;
    const maxStr = `${hari[maxDate.getDay()]}, ${maxDate.getDate()} ${bulan[maxDate.getMonth()]} ${maxDate.getFullYear()}`;
    return {
      durationText: courierObj.durationLabel,
      arriveUntilText: `${minStr} s/d ${maxStr} (pukul 21:00 WIB)`,
      arriveTimestamp: maxDate.getTime()
    };
  }
}

function updateCheckoutShipping() {
  if (cart.length === 0) return;

  let subtotal = 0;
  cart.forEach(item => {
    const qty = item.qty || 1;
    subtotal += calculatePrice(item.product) * qty;
  });

  // Update label tarif di masing-masing kartu kurir
  Object.values(courierPartners).forEach(cp => {
    const feeEl = document.getElementById(`fee-${cp.code}`);
    if (feeEl) {
      const f = calculateShippingFeeForCart(cp);
      feeEl.innerText = f === 0 ? "GRATIS (Rp0)" : formatRupiah(f);
      feeEl.className = f === 0 ? "courier-price-tag free" : "courier-price-tag";
    }
  });

  const courier = getSelectedCourier();
  const shipFee = calculateShippingFeeForCart(courier);
  const schedule = computeDeliverySchedule(courier);
  const grandTotal = subtotal + shipFee;

  const billSub = document.getElementById('bill-subtotal');
  const billCourierName = document.getElementById('bill-courier-name');
  const billShipCost = document.getElementById('bill-shipping-cost');
  const billEta = document.getElementById('bill-eta-text');
  const totalEl = document.getElementById('total-price');

  if (billSub) billSub.innerText = formatRupiah(subtotal);
  if (billCourierName) billCourierName.innerText = courier.name;
  if (billShipCost) {
    billShipCost.innerText = shipFee === 0 ? "GRATIS (Rp0)" : formatRupiah(shipFee);
    billShipCost.style.color = shipFee === 0 ? "#059669" : "#0f172a";
  }
  if (billEta) billEta.innerText = schedule.arriveUntilText;
  if (totalEl) totalEl.innerText = formatRupiah(grandTotal);
}

function goToCheckoutStage() {
  if (cart.length === 0) return;

  document.getElementById('cart-stage-view').style.display = 'none';
  document.getElementById('checkout-stage-view').style.display = 'block';

  document.getElementById('step-pill-1').classList.add('completed');
  document.getElementById('step-line-1').classList.add('active');
  document.getElementById('step-pill-2').classList.add('active');

  const isEmployee = (currentRole === 'EMPLOYEE');
  const labelPotongGaji = document.getElementById('label-potong-gaji');
  if (labelPotongGaji) {
    labelPotongGaji.style.display = isEmployee ? 'flex' : 'none';
  }

  const inlineWallet = document.getElementById('checkout-wallet-inline');
  if (inlineWallet) inlineWallet.innerText = formatRupiah(balances[currentRole]);

  renderSavedAddress();

  const summaryBox = document.getElementById('checkout-products-summary');
  let total = 0;
  summaryBox.innerHTML = '';

  cart.forEach(item => {
    const qty = item.qty || 1;
    const subtotal = calculatePrice(item.product) * qty;
    total += subtotal;
    summaryBox.innerHTML += `
      <div class="checkout-item-row">
        <img src="${item.product.photoUrl}" alt="${item.product.name}" class="cart-thumb">
        <div style="flex:1;">
          <div style="font-weight:700; font-size:0.92rem; color:#1e293b;">${item.product.name}</div>
          <div style="font-size:0.8rem; color:#64748b;">Varian: ${item.size} • Kustom: "${item.customText}"</div>
          <div style="font-size:0.76rem; color:#059669; font-weight:600;">⏱️ Est. ${item.product.shippingDays} • ${item.product.shippingFee === 0 ? 'Gratis Ongkir' : 'Ongkir +' + formatRupiah(item.product.shippingFee * qty)}</div>
          <div style="font-size:0.82rem; color:#ee4d2d; font-weight:700; margin-top:2px;">${qty}x • ${formatRupiah(subtotal)}</div>
        </div>
      </div>
    `;
  });

  updateCheckoutShipping();
  togglePaymentNote();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function backToCartStage() {
  document.getElementById('checkout-stage-view').style.display = 'none';
  document.getElementById('cart-stage-view').style.display = 'block';

  document.getElementById('step-pill-2').classList.remove('active');
  document.getElementById('step-line-1').classList.remove('active');
  document.getElementById('step-pill-1').classList.remove('completed');
}

let selectedCheckoutVABank = 'BCA';

function selectCheckoutVABank(bankName, btnEl) {
  selectedCheckoutVABank = bankName;
  document.querySelectorAll('.va-bank-chip').forEach(b => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
  togglePaymentNote();
}

function getSelectedPaymentMethod() {
  const selected = document.querySelector('input[name="payMethod"]:checked');
  return selected ? selected.value : "Saldo UnpamPay";
}

function togglePaymentNote() {
  const noteEl = document.getElementById('payment-note');
  const vaSubBox = document.getElementById('va-bank-selector-box');
  if (!noteEl) return;
  const method = getSelectedPaymentMethod();

  if (vaSubBox) {
    vaSubBox.style.display = (method === 'Transfer Bank / Virtual Account') ? 'block' : 'none';
  }

  if (method === 'Saldo UnpamPay') {
    noteEl.innerHTML = `💳 Pembayaran langsung memotong saldo <strong>UnpamPay</strong> aktif Anda (Saldo: <strong>${formatRupiah(balances[currentRole])}</strong>).`;
  } else if (method === 'Potong Gaji Karyawan') {
    noteEl.innerHTML = "🪪 <strong>Fasilitas Khusus Karyawan:</strong> Nomor slip potongan gaji akan diterbitkan pada layar konfirmasi.";
  } else if (method === 'Transfer Bank / Virtual Account') {
    noteEl.innerHTML = `🏦 Nomor <strong>Virtual Account ${selectedCheckoutVABank}</strong> unik akan otomatis dibuat pada tahap konfirmasi pembayaran.`;
  } else if (method === 'QRIS') {
    noteEl.innerHTML = "📱 Kode <strong>QRIS & Nomor Referensi</strong> akan ditampilkan untuk di-scan lewat GoPay, OVO, DANA, ShopeePay, atau m-Banking.";
  } else if (method === 'Minimarket (Alfamart / Indomaret)') {
    noteEl.innerHTML = "🏪 <strong>Kode Pembayaran Kasir</strong> akan dibuat untuk dibayar tunai di gerai Alfamart / Indomaret terdekat.";
  } else {
    noteEl.innerHTML = "💵 Bayar tunai saat kurir tiba dengan menunjukkan <strong>Kode PIN Serah Terima COD</strong>.";
  }
}

// TAHAP 3: GENERATE KODE PEMBAYARAN SESUAI METODE & BUKA MODAL KONFIRMASI
let activeOrderPaymentMeta = {
  methodDisplay: "",
  paymentCode: ""
};

function openPaymentConfirmation() {
  if (cart.length === 0) return;

  const addr = getActiveUserAddress();
  if (!addr) {
    showSystemToast(
      "error",
      "Alamat Pengiriman Kosong!",
      "Silakan isi dan simpan <strong>Alamat Pengiriman Pengguna</strong> (atau pakai Pin Google Maps) terlebih dahulu sebelum membayar."
    );
    const addrNameInp = document.getElementById('addr-name');
    if (addrNameInp) addrNameInp.focus();
    return;
  }

  let subtotal = 0;
  let totalQty = 0;
  cart.forEach(item => {
    const qty = item.qty || 1;
    subtotal += calculatePrice(item.product) * qty;
    totalQty += qty;
  });
  const selectedCourier = getSelectedCourier();
  const shippingFee = calculateShippingFeeForCart(selectedCourier);
  const deliverySchedule = computeDeliverySchedule(selectedCourier);
  const total = subtotal + shippingFee;

  const paymentMethod = getSelectedPaymentMethod();

  if (paymentMethod === 'Saldo UnpamPay' && balances[currentRole] < total) {
    showSystemToast(
      "error",
      "Saldo UnpamPay Tidak Mencukupi",
      `Saldo Anda <strong>${formatRupiah(balances[currentRole])}</strong>, sedangkan total tagihan <strong>${formatRupiah(total)}</strong>. Silakan isi saldo atau pilih Virtual Account / QRIS.`,
      "+ Isi Saldo Sekarang",
      () => openTopUpModal()
    );
    return;
  }

  document.getElementById('step-pill-2').classList.add('completed');
  document.getElementById('step-line-2').classList.add('active');
  document.getElementById('step-pill-3').classList.add('active');

  const random10 = Math.floor(1000000000 + Math.random() * 9000000000).toString();
  let paymentInstructionHTML = "";

  if (paymentMethod === 'Transfer Bank / Virtual Account') {
    const prefixes = { BCA: "3901", BRI: "8881", Mandiri: "89508", BNI: "8808" };
    const vaNumber = (prefixes[selectedCheckoutVABank] || "3901") + random10;
    activeOrderPaymentMeta.methodDisplay = `Virtual Account ${selectedCheckoutVABank}`;
    activeOrderPaymentMeta.paymentCode = vaNumber;

    paymentInstructionHTML = `
      <div class="confirm-code-panel va-panel">
        <div class="ccp-header">
          <span>🏦 <strong>Virtual Account ${selectedCheckoutVABank}</strong></span>
          <span class="ccp-badge">VA AKTIF</span>
        </div>
        <div class="ccp-sub">Salin nomor Virtual Account di bawah untuk menyelesaikan pembayaran:</div>
        <div class="code-copy-box">
          <span class="code-number-text">${vaNumber}</span>
          <button type="button" class="btn-copy-code" onclick="copyPaymentCode('${vaNumber}', this)">Salin VA</button>
        </div>
        <div class="ccp-hint">Penerima: <strong>UNPAMMALL OFFICIAL STORE</strong> • Otomatis terverifikasi</div>
      </div>
    `;
  } else if (paymentMethod === 'QRIS') {
    const qrisRef = "QRIS-ORD-" + Math.floor(100000 + Math.random() * 900000);
    activeOrderPaymentMeta.methodDisplay = "QRIS Instan";
    activeOrderPaymentMeta.paymentCode = qrisRef;

    paymentInstructionHTML = `
      <div class="confirm-code-panel qris-panel">
        <div class="ccp-header">
          <span>📱 <strong>Kode Pembayaran QRIS Instan</strong></span>
          <span class="ccp-badge">NMID: ID1020268899</span>
        </div>
        <div class="qris-frame" style="margin:8px auto;">
          <div class="qris-badge-top">QRIS • UNPAMMALL</div>
          ${generateQRISSvg(qrisRef + total)}
          <div style="font-size:0.72rem; color:#64748b; margin-top:4px;">Kode Ref: <strong>${qrisRef}</strong></div>
        </div>
        <div class="code-copy-box">
          <span class="code-number-text" style="font-size:0.98rem;">${qrisRef}</span>
          <button type="button" class="btn-copy-code" onclick="copyPaymentCode('${qrisRef}', this)">Salin Ref</button>
        </div>
      </div>
    `;
  } else if (paymentMethod === 'Minimarket (Alfamart / Indomaret)') {
    const storeCode = "UNPM-PAY-" + Math.floor(10000000 + Math.random() * 90000000);
    activeOrderPaymentMeta.methodDisplay = "Minimarket (Alfamart / Indomaret)";
    activeOrderPaymentMeta.paymentCode = storeCode;

    paymentInstructionHTML = `
      <div class="confirm-code-panel store-panel">
        <div class="ccp-header">
          <span>🏪 <strong>Kode Pembayaran Kasir Minimarket</strong></span>
          <span class="ccp-badge">TUNAI KASIR</span>
        </div>
        <div class="ccp-sub">Tunjukkan kode pembayaran ini kepada kasir Alfamart / Indomaret:</div>
        <div class="code-copy-box">
          <span class="code-number-text">${storeCode}</span>
          <button type="button" class="btn-copy-code" onclick="copyPaymentCode('${storeCode}', this)">Salin Kode</button>
        </div>
      </div>
    `;
  } else if (paymentMethod === 'Potong Gaji Karyawan') {
    const payrollCode = "PAYROLL-" + (userSession ? userSession.id : "STAF") + "-" + Math.floor(1000 + Math.random() * 9000);
    activeOrderPaymentMeta.methodDisplay = "Potong Gaji Karyawan";
    activeOrderPaymentMeta.paymentCode = payrollCode;

    paymentInstructionHTML = `
      <div class="confirm-code-panel payroll-panel">
        <div class="ccp-header">
          <span>🪪 <strong>Kode Otorisasi Potong Gaji</strong></span>
          <span class="ccp-badge">INTERNAL STAF</span>
        </div>
        <div class="code-copy-box">
          <span class="code-number-text" style="font-size:0.98rem;">${payrollCode}</span>
          <button type="button" class="btn-copy-code" onclick="copyPaymentCode('${payrollCode}', this)">Salin</button>
        </div>
        <div class="ccp-hint">Tagihan otomatis tercatat pada slip gaji periode berikutnya.</div>
      </div>
    `;
  } else if (paymentMethod === 'COD (Bayar di Tempat)') {
    const codPin = "COD-" + Math.floor(100000 + Math.random() * 900000);
    activeOrderPaymentMeta.methodDisplay = "COD (Bayar di Tempat)";
    activeOrderPaymentMeta.paymentCode = codPin;

    paymentInstructionHTML = `
      <div class="confirm-code-panel cod-panel">
        <div class="ccp-header">
          <span>💵 <strong>Kode PIN Serah Terima Kurir COD</strong></span>
          <span class="ccp-badge">BAYAR TUNAI</span>
        </div>
        <div class="code-copy-box">
          <span class="code-number-text">${codPin}</span>
          <button type="button" class="btn-copy-code" onclick="copyPaymentCode('${codPin}', this)">Salin PIN</button>
        </div>
        <div class="ccp-hint">Siapkan uang pas <strong>${formatRupiah(total)}</strong> saat kurir tiba di alamat tujuan.</div>
      </div>
    `;
  } else {
    const walletCode = "UPAY-" + Math.floor(10000000 + Math.random() * 90000000);
    activeOrderPaymentMeta.methodDisplay = "Saldo UnpamPay";
    activeOrderPaymentMeta.paymentCode = walletCode;

    paymentInstructionHTML = `
      <div class="confirm-code-panel wallet-panel">
        <div class="ccp-header">
          <span>💳 <strong>Pembayaran Instan UnpamPay</strong></span>
          <span class="ccp-badge">SALDO AKTIF</span>
        </div>
        <div class="ccp-sub">Kode Referensi Transaksi Dompet: <strong>${walletCode}</strong></div>
        <div class="ccp-hint">Sisa saldo setelah bayar: <strong>${formatRupiah(balances[currentRole] - total)}</strong></div>
      </div>
    `;
  }

  const bodyEl = document.getElementById('confirm-pay-body');
  bodyEl.innerHTML = `
    <div class="confirm-summary-card">
      <div class="confirm-section">
        <div class="confirm-label">📍 Tujuan Pengiriman:</div>
        <div class="confirm-val"><strong>${addr.name}</strong> (${addr.phone})</div>
        <div class="confirm-subval">[${addr.label}] ${addr.detail}, ${addr.city}</div>
      </div>

      <div class="confirm-section">
        <div class="confirm-label">🛍️ Rincian Barang & Pengiriman:</div>
        <div class="confirm-val">${cart.length} Jenis Produk (${totalQty} pcs) • Ongkir: <span style="color:#059669; font-weight:700;">${shippingFee === 0 ? 'GRATIS (Rp0)' : formatRupiah(shippingFee)}</span></div>
        <div class="confirm-subval">🛵 Kurir: <strong>${selectedCourier.name}</strong> (${deliverySchedule.durationText})</div>
        <div class="confirm-subval" style="color:#1d4ed8; font-weight:700;">📅 Estimasi Sampai: ${deliverySchedule.arriveUntilText}</div>
      </div>

      ${paymentInstructionHTML}

      <div class="confirm-total-banner" style="margin-top:12px;">
        <span>Total Pembayaran</span>
        <strong>${formatRupiah(total)}</strong>
      </div>
    </div>

    <div style="display:flex; gap:10px; margin-top:16px;">
      <button type="button" class="btn-back-step" onclick="closeConfirmPayModal()">← Ubah Metode</button>
      <button type="button" class="btn-confirm-topup" style="flex:1;" onclick="finalizeCheckoutOrder()">✓ Konfirmasi & Selesaikan Pesanan</button>
    </div>
  `;

  document.getElementById('confirm-pay-modal').classList.add('show');
}

function closeConfirmPayModal() {
  const modal = document.getElementById('confirm-pay-modal');
  if (modal) modal.classList.remove('show');
  document.getElementById('step-pill-3').classList.remove('active');
  document.getElementById('step-line-2').classList.remove('active');
  document.getElementById('step-pill-2').classList.remove('completed');
}

function finalizeCheckoutOrder() {
  let subtotal = 0;
  const purchasedItems = cart.map(item => {
    const qty = item.qty || 1;
    const finalItemPrice = calculatePrice(item.product) * qty;
    subtotal += finalItemPrice;
    return {
      name: `${item.product.name} (${qty}x)`,
      size: item.size,
      customText: item.customText,
      price: finalItemPrice
    };
  });

  const selectedCourier = getSelectedCourier();
  const shippingFee = calculateShippingFeeForCart(selectedCourier);
  const deliverySchedule = computeDeliverySchedule(selectedCourier);
  const total = subtotal + shippingFee;

  const paymentMethod = getSelectedPaymentMethod();
  const addr = getActiveUserAddress();

  if (paymentMethod === 'Saldo UnpamPay') {
    balances[currentRole] -= total;
  }

  const now = new Date();
  const dateStr = now.toLocaleDateString('id-ID', {
    day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
  });

  const trx = {
    id: "SPM-" + Math.floor(100000 + Math.random() * 900000),
    date: dateStr,
    role: currentRole === 'EMPLOYEE' ? 'Karyawan' : 'Pelanggan',
    paymentMethod: `${activeOrderPaymentMeta.methodDisplay} (Kode: ${activeOrderPaymentMeta.paymentCode})`,
    courierName: selectedCourier.name,
    shippingFee: shippingFee,
    shippingDuration: deliverySchedule.durationText,
    arriveUntil: deliverySchedule.arriveUntilText,
    arriveTimestamp: deliverySchedule.arriveTimestamp,
    address: addr ? `${addr.name} (${addr.phone}) - [${addr.label}] ${addr.detail}, ${addr.city}` : "-",
    items: purchasedItems,
    total: total
  };

  transactions.unshift(trx);
  cart = [];
  saveStorage();
  closeConfirmPayModal();

  showSystemToast(
    "success",
    `Pesanan ${trx.id} Berhasil Dibuat!`,
    `Metode: <strong>${activeOrderPaymentMeta.methodDisplay}</strong> • Kode: <strong>${activeOrderPaymentMeta.paymentCode}</strong>. Mengalihkan ke Riwayat Pesanan...`
  );

  setTimeout(() => {
    window.location.href = "riwayat.html";
  }, 1350);
}

// ================= HALAMAN RIWAYAT =================
function renderHistoryPage() {
  const historyContainer = document.getElementById('history-list');
  if (!historyContainer) return;

  if (transactions.length === 0) {
    historyContainer.innerHTML = '<p style="color:#777;">Belum ada pesanan. Yuk mulai belanja!</p>';
    return;
  }

  historyContainer.innerHTML = '';
  transactions.forEach(trx => {
    const itemsHtml = trx.items.map(i =>
      `<li>${i.name} (${i.size}) — Kustom: "${i.customText}" (${formatRupiah(i.price)})</li>`
    ).join('');

    const isDelivered = trx.arriveTimestamp ? (Date.now() >= trx.arriveTimestamp) : false;
    const statusLabel = isDelivered
      ? (trx.role === 'Karyawan' ? '✅ SUDAH TIBA (Karyawan)' : '✅ SUDAH TIBA')
      : (trx.role === 'Karyawan' ? '🛵 DALAM PENGIRIMAN (Karyawan)' : '🛵 DALAM PENGIRIMAN');
    const statusClass = isDelivered ? 'status-topup' : 'status-selesai';

    const courierName = trx.courierName || "SuryaKencana Logistik Reguler";
    const shipDuration = trx.shippingDuration || "2 - 3 Hari Kerja";
    const arriveUntil = trx.arriveUntil || "Maksimal 3 hari sejak tanggal pemesanan";
    const shipFeeStr = (trx.shippingFee && trx.shippingFee > 0) ? formatRupiah(trx.shippingFee) : "GRATIS (Rp0)";

    const addrHtml = trx.address ? `<div style="font-size:0.82rem; color:#475569; background:#f8fafc; padding:7px 10px; border-radius:6px; margin-bottom:8px;">📍 <strong>Tujuan Pengiriman:</strong> ${trx.address}</div>` : '';

    const deliveryTrackerHtml = `
      <div class="history-delivery-box">
        <div class="hdb-row">
          <span>🛵 <strong>Mitra Kurir:</strong> ${courierName}</span>
          <span class="hdb-ongkir">Ongkir: ${shipFeeStr}</span>
        </div>
        <div class="hdb-grid">
          <div class="hdb-pill">
            <small>⏱️ Lama Pengiriman</small>
            <strong>${shipDuration}</strong>
          </div>
          <div class="hdb-pill eta">
            <small>📅 Estimasi Sampai Kapan</small>
            <strong>${arriveUntil}</strong>
          </div>
        </div>
      </div>
    `;

    historyContainer.innerHTML += `
      <div class="history-card">
        <div class="history-top">
          <span><strong>UnpamMall Official</strong> • ${trx.id} (${trx.date})</span>
          <span class="${statusClass}">${statusLabel}</span>
        </div>
        ${deliveryTrackerHtml}
        ${addrHtml}
        <ul style="margin:6px 0; padding-left:18px; font-size:0.9rem; color:#444;">
          ${itemsHtml}
        </ul>
        <div class="history-bottom">
          <span>Metode: <strong>${trx.paymentMethod}</strong></span>
          <span>Total Pesanan: <strong style="color:#ee4d2d; font-size:1.05rem;">${formatRupiah(trx.total)}</strong></span>
        </div>
      </div>
    `;
  });
}

function renderTopUpHistoryPage() {
  const topupContainer = document.getElementById('topup-history-list');
  if (!topupContainer) return;

  if (topupHistory.length === 0) {
    topupContainer.innerHTML = '<p style="color:#777;">Belum ada riwayat pengisian saldo UnpamPay.</p>';
    return;
  }

  topupContainer.innerHTML = '';
  topupHistory.forEach(item => {
    const badgeText = item.role === 'Karyawan' ? '+ BERHASIL (Karyawan)' : '+ BERHASIL';
    topupContainer.innerHTML += `
      <div class="history-card" style="border-left: 4px solid #059669;">
        <div class="history-top">
          <span><strong>${item.id}</strong> • ${item.date}</span>
          <span class="status-topup">${badgeText}</span>
        </div>
        <div class="history-bottom" style="border-top:none; padding-top:0; margin-top:4px;">
          <span>Metode: <strong>${item.method}</strong></span>
          <span>Nominal: <strong style="color:#059669; font-size:1.05rem;">+${formatRupiah(item.amount)}</strong></span>
        </div>
      </div>
    `;
  });
}

function clearHistory() {
  if (transactions.length === 0 && topupHistory.length === 0) return;
  if (confirm("Hapus semua riwayat pesanan dan riwayat isi saldo?")) {
    transactions = [];
    topupHistory = [];
    saveStorage();
    renderHistoryPage();
    renderTopUpHistoryPage();
    showSystemToast("info", "Riwayat Dibersihkan", "Seluruh riwayat transaksi telah dihapus.");
  }
}


// ================= SMART AUTO-HIDE & FLEXIBLE BOTTOM DOCK =================
function initSmartBottomDock() {
  const dock = document.querySelector('.realistic-bottom-dock');
  if (!dock) return;

  // Tambahkan tombol kecil di sudut kanan atas dock untuk lipat manual
  const minBtn = document.createElement('button');
  minBtn.type = 'button';
  minBtn.className = 'dock-minimize-tab';
  minBtn.title = 'Sembunyikan Menu Bawah';
  minBtn.setAttribute('aria-label', 'Sembunyikan Menu Bawah');
  minBtn.innerHTML = '▾';
  dock.appendChild(minBtn);

  // Tambahkan tombol pill melayang kecil untuk memunculkan kembali menu kapan saja
  const reopenPill = document.createElement('button');
  reopenPill.type = 'button';
  reopenPill.className = 'dock-reopen-pill';
  reopenPill.title = 'Tampilkan Menu Navigasi';
  reopenPill.innerHTML = '<span>☰</span><span>Menu</span>';
  document.body.appendChild(reopenPill);

  let lastScrollY = window.scrollY || 0;
  let scrollIdleTimer = null;
  let manuallyCollapsed = false;

  function hideDock(showPill) {
    dock.classList.add('dock-hidden');
    if (showPill) {
      reopenPill.classList.add('visible');
    }
  }

  function showDock() {
    if (manuallyCollapsed) return;
    dock.classList.remove('dock-hidden');
    reopenPill.classList.remove('visible');
  }

  minBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    manuallyCollapsed = true;
    hideDock(true);
  });

  reopenPill.addEventListener('click', () => {
    manuallyCollapsed = false;
    showDock();
  });

  window.addEventListener('scroll', () => {
    if (manuallyCollapsed) return;

    const currentY = window.scrollY || 0;
    const delta = currentY - lastScrollY;
    const nearTop = currentY <= 40;
    const nearBottom = (window.innerHeight + currentY) >= (document.documentElement.scrollHeight - 40);

    // Saat sedang scroll (terutama scroll ke bawah), sembunyikan dock agar layar lega
    if (Math.abs(delta) > 4 && !nearTop && !nearBottom) {
      hideDock(true);
    } else if (nearTop || nearBottom) {
      showDock();
    }

    lastScrollY = currentY;

    // Begitu berhenti scroll selama 650ms, munculkan kembali menu secara otomatis
    clearTimeout(scrollIdleTimer);
    scrollIdleTimer = setTimeout(() => {
      if (!manuallyCollapsed) {
        showDock();
      }
    }, 650);
  }, { passive: true });
}


// ================= SWITCHER DUA TAMPILAN HP (2 KOLOM GRID VS 1 KOLOM LIST) =================
function setMobileCatalogView(mode) {
  const gridEl = document.getElementById('product-list');
  const btnGrid = document.getElementById('btn-view-grid');
  const btnList = document.getElementById('btn-view-list');
  if (!gridEl) return;

  if (mode === 'list') {
    gridEl.classList.add('mobile-list-view');
    if (btnList) btnList.classList.add('active');
    if (btnGrid) btnGrid.classList.remove('active');
  } else {
    gridEl.classList.remove('mobile-list-view');
    if (btnGrid) btnGrid.classList.add('active');
    if (btnList) btnList.classList.remove('active');
  }
  localStorage.setItem('unpam_catalog_view_v15', mode);
}

function initMobileCatalogView() {
  const savedMode = localStorage.getItem('unpam_catalog_view_v15') || 'grid';
  setMobileCatalogView(savedMode);
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.body.classList.contains('login-body')) {
    generateCaptcha();
    return;
  }
  verifyActiveSession();
  initSmartBottomDock();
  initMobileCatalogView();
  updateHeaderUI();

  if (window.location.hash === '#promo-flash') {
    const flashBtn = document.getElementById('pill-flash');
    if (flashBtn) {
      filterCategory('FLASH', flashBtn);
    } else {
      renderProducts();
    }
  } else {
    renderProducts();
  }

  renderProductDetailPage();
  renderCartPage();
  renderHistoryPage();
  renderTopUpHistoryPage();
  startPromoRotator();
});
