// ==========================================
// 1. DATA PRODUK (ARRAY DATABASE)
// ==========================================
const products = [
    {
        id: 1,
        name: "Laptop Asus ROG Gaming Nitro",
        price: 15499000,
        category: "Elektronik",
        rating: 5,
        image: "images/laptop asus rog.jpg",
        description: "Laptop gaming berspesifikasi tinggi dengan prosesor generasi terbaru, RAM 16GB, dan kartu grafis RTX yang mumpuni untuk komputasi berat serta gaming rata kanan."
    },
    {
        id: 2,
        name: "Jaket Denim Premium Unisex",
        price: 349000,
        category: "Fashion",
        rating: 4,
        image: "images/jaket denim.jpg",
        description: "Jaket denim berkualitas tinggi dengan jahitan kuat, bahan adem, fleksibel, serta sangat trendy untuk menunjang gaya kasual harian Anda."
    },
    {
        id: 3,
        name: "Sepatu Lari Nike Ultra Breathable",
        price: 899000,
        category: "Olahraga",
        rating: 5,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=400&auto=format&fit=crop",
        description: "Sepatu olahraga khusus lari yang ringan dengan sol empuk anti slip serta sirkulasi udara optimal untuk menjaga kenyamanan kaki Anda."
    },
    {
        id: 4,
        name: "Smartwatch AMOLED Series X",
        price: 1250000,
        category: "Aksesoris",
        rating: 4,
        image: "images/smartwatch gg.jpg",
        description: "Smartwatch canggih dengan layar AMOLED sentuh, pelacak detak jantung 24/7, monitor saturasi oksigen, serta GPS presisi bawaan."
    },
    {
        id: 5,
        name: "Blender Juicer Portable Elektrik",
        price: 450000,
        category: "Rumah Tangga",
        rating: 4,
        image: "https://images.unsplash.com/photo-1578643463396-0997cb5328c1?q=80&w=400&auto=format&fit=crop",
        description: "Blender praktis nirkabel berdaya baterai besar yang mudah dibawa ke kantor, gym, atau saat bepergian untuk membuat jus segar seketika."
    },
    {
        id: 6,
        name: "Serum Vitamin C Booster Alami",
        price: 185000,
        category: "Kesehatan",
        rating: 5,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=400&auto=format&fit=crop",
        description: "Serum perawatan kulit wajah premium yang kaya akan Vitamin C murni guna mencerahkan kulit, menyamarkan flek hitam, serta menangkal radikal bebas."
    },
    {
        id: 7,
        name: "Keyboard Mechanical RGB Wireless",
        price: 799000,
        category: "Elektronik",
        rating: 5,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=400&auto=format&fit=crop",
        description: "Keyboard mekanikal ergonomis dengan lampu latar RGB penuh, tactile switch yang mantap, serta konektivitas wireless Bluetooth multi-device."
    },
    {
        id: 8,
        name: "Tas Ransel Kompartemen Waterproof",
        price: 299000,
        category: "Aksesoris",
        rating: 4,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400&auto=format&fit=crop",
        description: "Tas punggung berdaya tahan tinggi berlapis bahan anti air, dilengkapi kompartemen laptop berbusa tebal dan slot pengisi daya USB eksternal."
    },
    {
        id: 9,
        name:"Mouse Gaming Wireless LED Light 1800 DPI - X8 Free Wolf Wireless",
        price: 500000,
        category: "Elektronik",
        rating: 5,
        image: "images/mouse gaming.jpg",
        description: "Mouse gaming dengan sensor presisi tinggi dan lampu RGB"
    },
    {
        id: 10,
        name:"Television skyworth",
        price: 1500000,
        category: "Elektronik",
        rating: 5,
        image: "images/tv.jpg",
        description: "Smart TV Android 43 Inch dengan kualitas gambar Full HD yang tajam dan jernih. Dilengkapi akses ke berbagai aplikasi streaming seperti YouTube, Netflix, dan Disney+, serta konektivitas WiFi dan Bluetooth untuk pengalaman hiburan yang lebih modern."
    },
    {
        id: 11,
        name:"Headset Gaming RGB",
        price: 250000,
        category: "Elektronik",
        rating: 5,
        image: "images/headset gaming.jpg",
        description: "Headset Gaming dengan kualitas suara yang menendang dan cocok dipakai untuk bermain game"
    },
    {
        id: 12,
        name:"Speaker Bluetooth Portable",
        price: 150000,
        category: "Elektronik",
        rating: 5,
        image: "images/speaker jbl.jpg",
        description: "Speaker Bluetooth dengan suara bass yang bagus dan mudah untuk di bawa kemana mana"
    },
    {
        id: 13,
        name:"Powerbank Anker 20.000 mAh (22,5W Built-In USB-C Cable)",
        price: 310000,
        category: "Elektronik",
        rating: 5,
        image: "images/powerbank.jpg",
        description: "Anker Power Bank (20.000mAh, 22,5W, Kabel USB-C Bawaan)Power Bank 20.000mAh yang Cepat dan NyamanNikmati kenyamanan kabel USB-C"
    },
    {
        id: 14,
        name:"Monitor Gaming 144hz",
        price: 2500000,
        category: "Elektronik",
        rating: 5,
        image: "images/monitor.jpg",
        description: "Monitor dengan kualitas gambar yang jernih, bagus & nyaman di gunakan sambil bermain game"
    },
    {
        id: 15,
        name:"Hoodie ALL SZN French Terry Unisex (Pria & Wanita)",
        price: 600000,
        category: "Fashion",
        rating: 5,
        image: "images/hoodie putih.webp",
        description: "Hoodie premium berbahan fleece lembut dengan desain oversize modern yang nyaman digunakan sehari-hari. Cocok untuk berbagai aktivitas dan mudah dipadukan dengan berbagai gaya berpakaian"
    },
    {
        id: 16,
        name:"POLO SHIRT SOLID PERFORMANCE UNISEX (Pria & Wanita)",
        price: 900000,
        category: "Fashion",
        rating: 5,
        image: "images/polo shirt.webp",
        description: "Polo shirt berbahan katun premium dengan potongan modern fit yang nyaman digunakan untuk acara santai maupun formal"
    },
    {
        id: 17,
        name:"Celana Chino Panjang Slim Fit Pria Wanita Warna Hitam Black Soldi Unisex Distro Skate Pantai Kasual Bahan Twill Cotton",
        price: 122500,
        category: "Fashion",
        rating: 5,
        image: "images/celana.png",
        description: "Celana chino slim fit dengan bahan berkualitas yang nyaman dan mudah dipadukan dengan berbagai outfit"
    },
    {
        id: 18,
        name:"Jaket Bomber Polos Pria - Cocok Untuk Semua Gaya",
        price: 102500,
        category: "Fashion",
        rating: 5,
        image: "images/jaket bomber.jpg",
        description: "Jaket bomber dengan desain modern dan bahan berkualitas yang memberikan kenyamanan sekaligus meningkatkan penampilan agar terlihat lebih stylish"
    },
    {
         id: 19,
        name:"Jaket Baseball Varsity Casuall",
        price: 170500,
        category: "Fashion",
        rating: 5,
        image: "images/varsity.jpg",
        description: "Jaket varsity bergaya modern dengan bahan berkualitas dan desain sporty yang cocok untuk menunjang penampilan sehari-hari"
    },
    {
        id: 20,
        name:"Dress Floral Elegan",
        price: 355500,
        category: "Fashion",
        rating: 5,
        image: "images/dress floral wanita.jpg",
        description: "Dress bermotif floral dengan bahan ringan dan nyaman yang memberikan kesan anggun serta feminin dalam berbagai kesempatan"
    },
    {
        id: 21,
        name:"Blouse Casual Wanita",
        price: 375500,
        category: "Fashion",
        rating: 5,
        image: "images/Blouse Casual Wanita.jpg",
        description: "Blouse modern dengan desain simpel dan elegan yang cocok digunakan untuk aktivitas kantor maupun acara santai."
    },
    {
        id: 22,
        name:"Sepatu Lari Ultrarun 5 W (3.5 UK)",
        price: 1300000,
        category: "Olahraga",
        rating: 5,
        image: "images/sepatu running adidas.jpg",
        description: "Sepatu running dengan desain ergonomis, sol empuk, dan teknologi sirkulasi udara yang membantu menjaga kenyamanan selama berolahraga maupun aktivitas harian"
    },
    {
        id: 23,
        name:"Yoga Mat Premium",
        price: 130000,
        category: "Olahraga",
        rating: 5,
        image: "images/alas yoga.jpg",
        description: "Matras yoga berkualitas tinggi dengan permukaan anti slip yang nyaman digunakan untuk yoga, pilates, stretching, maupun latihan kebugaran lainnya."
    },
    {
        id: 24,
        name:"SMART CCTV",
        price: 1570000,
        category: "Rumah Tangga",
        rating: 5,
        image: "images/cctv canggih.jpg",
        description: "CCTV dengan gambar yang jernih dan bisa di hubungkan melalui smartphone"
    },
    {
        id: 25,
        name:"Dumbbell Set Adjustable",
        price: 450000,
        category: "Olahraga",
        rating: 5,
        image: "images/dumbell.jpg",
        description: "Dumbbell multifungsi dengan beban yang dapat disesuaikan sesuai kebutuhan latihan untuk membantu meningkatkan kekuatan dan massa otot"
    },
    {
        id: 26,
        name:"Bola Sepak Premium Match Quality",
        price: 450000,
        category: "Olahraga",
        rating: 5,
        image: "images/bola.jpg",
        description: "Bola sepak berkualitas tinggi dengan material tahan lama dan kontrol yang optimal untuk latihan maupun pertandingan"
    },
    {
        id: 27,
        name:"Bola Basket Spalding React Tf-250 Indoor-outdoor Size 6 Orange",
        price: 480000,
        category: "Olahraga",
        rating: 5,
        image: "images/bola basket.jpg",
        description: "Bola basket dengan grip yang nyaman dan daya tahan tinggi sehingga cocok digunakan di lapangan indoor maupun outdoor"
    },
    {
        id: 28,
        name:"Helm Sepeda Safety",
        price: 357000,
        category: "Olahraga",
        rating: 5,
        image: "images/helm sepeda.jpg",
        description: "Helm sepeda dengan desain aerodinamis dan sistem ventilasi optimal untuk memberikan perlindungan serta kenyamanan saat bersepeda"
    },
    {
        id: 29,
        name:"Sepeda Fixie Police Toronto FX Pandora AR Ukuran 700C",
        price: 2580000,
        category: "Olahraga",
        rating: 5,
        image: "images/sepeda fixie.jpg",
        description: "Sepeda Fixie cocok untuk olahraga santai & nyaman di gunakan"
    },
    {
        id: 30,
        name:"Timbangan Digital Profesional",
        price: 280000,
        category: "Rumah Tangga",
        rating: 5,
        image: "images/timbangan digital.jpg",
        description: "Timbangan digital untuk olahragawan profesional dengan pengukuran berat badan yang sesuai"
    },
    {
        id: 31,
        name:"Masker Seven Surgical Premium 5ply isi 50 / Masker Medis 5 ply",
        price: 56000,
        category: "Kesehatan",
        rating: 5,
        image: "images/masker.jpg",
        description: "Masker berkualitas dengan material nyaman dan filtrasi yang baik untuk membantu melindungi dari debu dan polusi saat beraktivitas"
    },
    {
        id: 32,
        name:"Sunscreen Skintific SPF50+ PA++++",
        price: 89000,
        category: "Kesehatan",
        rating: 5,
        image: "images/sunscreen.jpg",
        description: "Sunscreen dengan SPF tinggi, cocok untuk semua kulit & aman dipakai saat panas terik"
    },
    {
        id: 33,
        name:"Ultimate Clarity Facial Foam Ponds",
        price: 40000,
        category: "Kesehatan",
        rating: 5,
        image: "images/sabun cuci muka.jpg",
        description: "Sabun cuci muka dengan kelembapan tingkat tinggi & aman untuk semua kulit"
    },
    {
        id: 34,
        name:"Moicare Brightening Moisturizer 5% Niacinamide Alpha Arbutin",
        price: 45000,
        category: "Kesehatan",
        rating: 5,
        image: "images/mosturizer.jpg",
        description: "Mosturizer dengan kelembapan tingkat tinggi & aman untuk semua kulit"
    },
    {
        id: 35,
        name:"WHITE INC Alpha Glow White Body Lotion Whitening Moisturizing",
        price: 48500,
        category: "Kesehatan",
        rating: 5,
        image: "images/body lotion.jpg",
        description: "Body Lotion untuk mencerahkan semua kulit dan tidak lengket"
    },
    {
        id: 36,
        name:"LCD Digital Thermometer, Oral Digital Thermometer Indonesia",
        price: 50500,
        category: "Kesehatan",
        rating: 5,
        image: "images/termometer.jpg",
        description: "Monitor suhu tubuh dengan cepat dan akurat menggunakan Digital Thermometer"
    },
    {
        id: 37,
        name:"Oximeter Jari Digital",
        price: 58700,
        category: "Kesehatan",
        rating: 5,
        image: "images/oximeter.avif",
        description: "Alat kesehatan yang berfungsi untuk mengukur kadar oksigen dalam darah dan denyut nadi secara cepat"
    },
    {
        id: 38,
        name:"Vacuum Cleaner Basah & Kering - Copper",
        price: 458700,
        category: "Rumah Tangga",
        rating: 5,
        image: "images/vacum cleaner.avif",
        description: "Membersihkan rumah menjadi lebih cepat dan praktis dengan vacuum cleaner berdaya hisap kuat yang mampu menjangkau debu hingga ke sudut-sudut ruangan"
    },
    {
        id: 39,
        name:"Dispenser Air Galon Bawah Low Watt",
        price: 2443000,
        category: "Rumah Tangga",
        rating: 5,
        image: "images/dispenser.png",
        description: "Nikmati kemudahan mendapatkan air panas maupun dingin kapan saja dengan dispenser yang praktis dan hemat energi"
    },
    {
        id: 40,
        name:"Advance Blender BL-5 Blender Listrik /Blender Juice Multifungsi",
        price: 743000,
        category: "Rumah Tangga",
        rating: 5,
        image: "images/blender.jpg",
        description:"Membantu mengolah berbagai bahan makanan dan minuman dengan cepat, mulai dari jus buah hingga bumbu masakan"
    },
    {
        id: 41,
        name:"CUCKOO Digital Rice Cooker 1 L CR-0680F",
        price: 843000,
        category: "Rumah Tangga",
        rating: 5,
        image: "images/rice cooker.jpg",
        description: "Memasak nasi menjadi lebih mudah dan sempurna dengan rice cooker multifungsi yang juga dapat digunakan untuk menghangatkan makanan"
    },
    {
        id: 42,
        name:"Philips Air Fryer 3.2 Liter NA210/00 - Hitam",
        price: 899000,
        category: "Rumah Tangga",
        rating: 5,
        image: "images/air fryer.jpg",
        description: "Nikmati makanan favorit yang lebih sehat dengan teknologi sirkulasi udara panas yang mengurangi penggunaan minyak berlebih"
    },
    {
        id: 43,
        name:"Kacamata fashion Small candy color sunglasses pria & wanita",
        price: 30000,
        category: "Aksesoris",
        rating: 5,
        image: "images/kacamata.jpg",
        description: "Lengkapi gaya Anda dengan kacamata fashion modern yang memberikan tampilan lebih trendi sekaligus nyaman digunakan sepanjang hari"
    },
    {
        id: 44,
        name:"Tas Selempang Puma HER 1,5 L",
        price: 500000,
        category: "Aksesoris",
        rating: 5,
        image: "images/tas selempang.avif",
        description:"Tas dengan desain minimalis dan kapasitas yang cukup untuk membawa barang-barang penting saat bepergian maupun beraktivitas sehari-hari"
    },
    {
        id: 45,
        name:"Bitzen Ikat Pinggang Pria Nylon Canvas Sabuk Berkualitas",
        price: 57000,
        category: "Aksesoris",
        rating: 5,
        image: "images/gesper.jpg",
        description: "Aksesoris wajib yang memberikan sentuhan rapi dan profesional pada penampilan. Terbuat dari bahan berkualitas yang tahan lama"
    },
    {
        id: 46,
        name:"Kalung Wanita Berlian Korea Fashion",
        price: 157000,
        category: "Aksesoris",
        rating: 5,
        image: "images/kalung.webp",
        description: "Kalung dengan desain modern yang cocok digunakan untuk berbagai kesempatan dan membantu mempercantik penampilan Anda"
    },
    {
        id: 47,
        name:"Gelang Tangan Wanita Gold",
        price: 127000,
        category: "Aksesoris",
        rating: 5,
        image: "images/gelang.jpg",
        description: "Tambahkan kesan elegan dan trendi pada gaya Anda dengan gelang yang dirancang menggunakan material berkualitas dan desain yang menarik"
    },
    {
        id: 48,
        name:"Cincin Chrome Hearts Pria & Wanita",
        price: 15027000,
        category: "Aksesoris",
        rating: 5,
        image: "images/cincin.webp",
        description: "Cincin bergaya modern yang memberikan sentuhan elegan dan menjadi pelengkap sempurna untuk berbagai kesempatan"
    }
];

// Mapping Category Icons
const categoryIcons = {
    "Elektronik": "fa-laptop",
    "Fashion": "fa-shirt",
    "Olahraga": "fa-baseball-bat-ball",
    "Kesehatan": "fa-heart-pulse",
    "Rumah Tangga": "fa-house-chimney",
    "Aksesoris": "fa-glasses"
};

// State Aplikasi Global
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentCategory = 'all';
let searchQuery = '';
let currentSort = 'default';

// ==========================================
// 2. INITIALIZATION / BOOTSTRAPPER ON LOAD
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    // Matikan overlay loading
    setTimeout(() => {
        const overlay = document.getElementById('loading-overlay');
        if(overlay) {
            overlay.style.opacity = '0';
            overlay.style.visibility = 'hidden';
        }
    }, 600);

    // Render Komponen Statis & Dinamis
    buildCategories();
    populateCategoryFilterDropdown();
    filterAndRender();
    updateCartUI();
    setupEventListeners();
    initTheme();
});

// ==========================================
// 3. EVENT LISTENERS MANAGEMENT
// ==========================================
function setupEventListeners() {
    // Tombol Cari & Input
    document.getElementById('search-btn').addEventListener('click', executeSearch);
    document.getElementById('search-input').addEventListener('keyup', (e) => {
        if(e.key === 'Enter') executeSearch();
    });

    // Filter & Sort Dropdown
    document.getElementById('category-filter').addEventListener('change', (e) => {
        currentCategory = e.target.value;
        filterAndRender();
    });
    document.getElementById('price-sort').addEventListener('change', (e) => {
        currentSort = e.target.value;
        filterAndRender();
    });

    // Back To Top Scroll Control
    const backToTop = document.getElementById('backToTopBtn');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.style.display = 'flex';
        } else {
            backToTop.style.display = 'none';
        }
    });
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Dark Mode Toggle Trigger
    document.getElementById('dark-mode-toggle').addEventListener('click', toggleTheme);

    // Form Newsletter
    document.getElementById('newsletter-form').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Terima kasih! Anda berhasil berlangganan newsletter DRF Store.');
        e.target.reset();
    });

    // Checkout Button
    document.getElementById('checkout-btn').addEventListener('click', () => {
        if(cart.length === 0) {
            alert('Keranjang Anda masih kosong!');
            return;
        }
        alert('Terima Kasih! Pendaftaran pesanan simulasi sukses. Total pembayaran: ' + document.getElementById('cart-total').innerText);
        cart = [];
        saveCart();
        updateCartUI();
        // Tutup offcanvas bootstrap
        const cartCanvas = bootstrap.Offcanvas.getInstance(document.getElementById('cartOffcanvas'));
        if(cartCanvas) cartCanvas.hide();
    });
}

// ==========================================
// 4. RENDERING ENGINE FUNCTIONS
// ==========================================
function buildCategories() {
    const container = document.getElementById('categories-container');
    container.innerHTML = '';
    
    Object.keys(categoryIcons).forEach(cat => {
        const div = document.createElement('div');
        div.className = 'col';
        div.innerHTML = `
            <div class="card h-100 p-3 shadow-sm border-0 rounded-4 category-card" onclick="selectCategory('${cat}')">
                <div class="py-3">
                    <i class="fas ${categoryIcons[cat]} fs-1 text-primary mb-3"></i>
                    <h6 class="fw-bold text-truncate mb-0">${cat}</h6>
                </div>
            </div>
        `;
        container.appendChild(div);
    });
}

function populateCategoryFilterDropdown() {
    const select = document.getElementById('category-filter');
    Object.keys(categoryIcons).forEach(cat => {
        const opt = document.createElement('option');
        opt.value = cat;
        opt.innerText = cat;
        select.appendChild(opt);
    });
}

function selectCategory(catName) {
    currentCategory = catName;
    document.getElementById('category-filter').value = catName;
    filterAndRender();
    document.getElementById('products-section').scrollIntoView({ behavior: 'smooth' });
}

function executeSearch() {
    searchQuery = document.getElementById('search-input').value.trim().toLowerCase();
    filterAndRender();
}

// Core Algoritma Penyaringan, Pencarian & Pengurutan Data
function filterAndRender() {
    let workingList = [...products];

    // 1. Saring Kategori
    if (currentCategory !== 'all') {
        workingList = workingList.filter(p => p.category === currentCategory);
    }

    // 2. Saring Kata Kunci Pencarian
    if (searchQuery !== '') {
        workingList = workingList.filter(p => p.name.toLowerCase().includes(searchQuery));
    }

    // 3. Urutkan Harga
    if (currentSort === 'low-high') {
        workingList.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'high-low') {
        workingList.sort((a, b) => b.price - a.price);
    }

    renderProducts(workingList);
}

function renderProducts(list) {
    const container = document.getElementById('products-container');
    container.innerHTML = '';

    if (list.length === 0) {
        container.innerHTML = `
            <div class="col-12 text-center py-5 text-muted">
                <i class="fas fa-box-open fs-1 mb-3"></i>
                <p class="fs-5">Maaf, produk tidak ditemukan.</p>
            </div>
        `;
        return;
    }

    list.forEach(p => {
        const col = document.createElement('div');
        col.className = 'col';
        
        // Buat Rating Stars HTML
        let starsHTML = '';
        for (let i = 1; i <= 5; i++) {
            starsHTML += i <= p.rating ? '<i class="fas fa-star text-warning"></i>' : '<i class="far fa-star text-warning"></i>';
        }

        col.innerHTML = `
            <div class="card h-100 shadow-sm border-0 product-card">
                <div class="product-img-wrapper">
                    <img src="${p.image}" alt="${p.name}">
                    <span class="position-absolute top-0 end-0 badge bg-dark m-2 bg-opacity-70">${p.category}</span>
                </div>
                <div class="card-body d-flex flex-column p-3">
                    <h6 class="card-title fw-semibold text-truncate mb-1" title="${p.name}">${p.name}</h6>
                    <div class="mb-2 small">${starsHTML}</div>
                    <h5 class="text-primary fw-bold mb-3 mt-auto">${formatRupiah(p.price)}</h5>
                    <div class="d-flex gap-2">
                        <button class="btn btn-outline-secondary btn-sm flex-grow-1" onclick="openDetailModal(${p.id})">Detail</button>
                        <button class="btn btn-primary btn-sm px-3" onclick="addToCart(${p.id})" title="Tambah Ke Keranjang">
                            <i class="fas fa-cart-plus"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(col);
    });
}

// ==========================================
// 5. SHOPPING CART CORE SYSTEM
// ==========================================
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCart();
    updateCartUI();
    
    // Feedback visual kilat ke pengguna
    alert(`"${product.name}" berhasil ditambahkan ke keranjang belanja!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

function updateQuantity(productId, amount) {
    const item = cart.find(item => item.id === productId);
    if(item) {
        item.quantity += amount;
        if(item.quantity <= 0) {
            removeFromCart(productId);
            return;
        }
        saveCart();
        updateCartUI();
    }
}

function updateCartUI() {
    const container = document.getElementById('cart-items-container');
    const badge = document.getElementById('cart-badge');
    container.innerHTML = '';

    let totalItems = 0;
    let totalPrice = 0;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="text-center py-5 text-muted">
                <i class="fas fa-shopping-basket fs-1 mb-2"></i>
                <p>Keranjang kosong</p>
            </div>
        `;
        badge.classList.add('d-none');
        document.getElementById('cart-subtotal').innerText = formatRupiah(0);
        document.getElementById('cart-total').innerText = formatRupiah(0);
        return;
    }

    cart.forEach(item => {
        totalItems += item.quantity;
        totalPrice += (item.price * item.quantity);

        const div = document.createElement('div');
        div.className = 'd-flex align-items-center justify-content-between p-2 mb-2 border-bottom';
        div.innerHTML = `
            <div class="d-flex align-items-center gap-2 max-w-70">
                <img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 6px;">
                <div class="overflow-hidden">
                    <h6 class="mb-0 text-truncate font-size-sm" style="font-size: 0.9rem;" title="${item.name}">${item.name}</h6>
                    <small class="text-primary fw-medium">${formatRupiah(item.price)}</small>
                </div>
            </div>
            <div class="d-flex align-items-center gap-2">
                <div class="btn-group btn-group-sm">
                    <button class="btn btn-light border py-0 px-2" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="btn btn-light disabled border py-0 px-2 text-dark fw-bold">${item.quantity}</span>
                    <button class="btn btn-light border py-0 px-2" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="btn text-danger p-1" onclick="removeFromCart(${item.id})"><i class="fas fa-trash-can"></i></button>
            </div>
        `;
        container.appendChild(div);
    });

    // Atur Status Badge Keranjang di Navbar
    badge.innerText = totalItems;
    badge.classList.remove('d-none');

    // Update Angka Finansial
    document.getElementById('cart-subtotal').innerText = formatRupiah(totalPrice);
    document.getElementById('cart-total').innerText = formatRupiah(totalPrice); // Di tahap awal belum ditambah pajak/ongkir luar
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// ==========================================
// 6. MODAL DETAIL POPULATOR
// ==========================================
function openDetailModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    let starsHTML = '';
    for (let i = 1; i <= 5; i++) {
        starsHTML += i <= product.rating ? '<i class="fas fa-star text-warning"></i>' : '<i class="far fa-star text-warning"></i>';
    }

    const modalBody = document.getElementById('modal-body-content');
    modalBody.innerHTML = `
        <div class="col-md-5 text-center">
            <img src="${product.image}" class="img-fluid rounded-3 max-vh-50 object-fit-cover shadow-sm" alt="${product.name}">
        </div>
        <div class="col-md-7 d-flex flex-column justify-content-between">
            <div>
                <span class="badge bg-secondary mb-2">${product.category}</span>
                <h4 class="fw-bold text-gradient mb-1">${product.name}</h4>
                <div class="mb-3">${starsHTML} <span class="text-muted small">(${product.rating}.0 / 5)</span></div>
                <hr>
                <h3 class="text-primary fw-bold mb-3">${formatRupiah(product.price)}</h3>
                <p class="text-muted lh-base">${product.description}</p>
            </div>
            <div class="mt-4">
                <button class="btn btn-primary btn-lg w-100 rounded-pill fw-semibold shadow-sm" onclick="triggerCartAndCloseModal(${product.id})">
                    <i class="fas fa-shopping-cart me-2"></i> Tambah Ke Keranjang
                </button>
            </div>
        </div>
    `;

    // Nyalakan modal memakai instance native Bootstrap 5
    const myModal = new bootstrap.Modal(document.getElementById('productDetailModal'));
    myModal.show();
}

function triggerCartAndCloseModal(id) {
    addToCart(id);
    const modalEl = document.getElementById('productDetailModal');
    const modalInstance = bootstrap.Modal.getInstance(modalEl);
    if(modalInstance) modalInstance.hide();
}

// ==========================================
// 7. THEME MANAGEMENT (DARK / LIGHT MODE)
// ==========================================
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    let currentTheme = document.documentElement.getAttribute('data-theme');
    let targetTheme = (currentTheme === 'light') ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', targetTheme);
    localStorage.setItem('theme', targetTheme);
    updateThemeIcon(targetTheme);
}

function updateThemeIcon(theme) {
    const icon = document.getElementById('dark-mode-icon');
    if (theme === 'dark') {
        icon.className = 'fas fa-sun fs-4 text-warning';
    } else {
        icon.className = 'fas fa-moon fs-4 text-secondary';
    }
}

// ==========================================
// 8. GLOBAL UTILITIES (RUPIAH FORMATTER)
// ==========================================
function formatRupiah(angka) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(angka);
}