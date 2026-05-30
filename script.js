/* ==========================================================================
   WIDYA PURWAKA - SEJARAH KERAJAAN INDONESIA
   LOGIKA JAVASCRIPT UTAMA (SUDAH DIRAPIKAN)
   ========================================================================== */

// ==================== 1. DATABASE ARTIKEL KERAJAAN ====================
const kingdomDatabase = {
    tarumanegara: {
        title: "Kerajaan Tarumanegara",
        desc: "Pusat peradaban Hindu tertua di Jawa Barat yang mengubah bentang alam Nusantara.",
        image: "tarumanegara.jpg.jpg",
        ceritaKerajaan: "Kerajaan Tarumanegara berkembang pesat antara abad ke-4 hingga abad ke-7 Masehi di pesisir barat Pulau Jawa, menjadikannya pusat peradaban Hindu tertua di tatar Sunda. Berpusat di dataran rendah subur sekitar lembah Sungai Citarum, kerajaan ini mengandalkan roda ekonomi melalui sektor pertanian padi intensif dan perdagangan maritim internasional.",
        ceritaRaja: "Puncak keemasan peradaban diraih pada masa kekuasaan Sri Maharaja Purnawarman. Beliau bukan hanya dikenal sebagai panglima perang tak terkalahkan, melainkan juga dinobatkan sebagai arsitek teknik sipil pertama lewat instruksi pembangunan kanal irigasi raksasa Sungai Gomati sepanjang 12 kilometer.",
        ceritaPeninggalan: "Warisan arkeologis utama yang paling terkenal adalah Prasasti Ciaruteun, yang mengabadikan pahatan sepasang telapak kaki Raja Purnawarman yang disetarakan dengan telapak kaki Dewa Wisnu.",
        mapImageUrl: "peta indonesia.jpg.jpeg"
    },
    pajajaran: {
        title: "Kerajaan Pajajaran",
        desc: "Kerajaan Sunda bercorak Hindu yang termasyhur dengan kemakmuran tatar pasundan.",
        image: "kerajaanpjj.jpg.jpeg",
        ceritaKerajaan: "Kerajaan Pajajaran atau Kerajaan Sunda merupakan imperium yang menguasai wilayah barat pulau Jawa. Beribu kota di Pakuan (sekarang Bogor), kerajaan ini hidup makmur melalui komoditas perdagangan lada murni dan pertanian yang sangat maju.",
        ceritaRaja: "Sri Baduga Maharaja atau yang lebih dikenal dengan nama Prabu Siliwangi adalah raja paling ikonik. Di bawah pimpinannya, Pajajaran berada dalam era kedamaian, keadilan sosial, dan kedaulatan wilayah yang sangat dihormati.",
        ceritaPeninggalan: "Peninggalan sejarahnya meliputi Prasasti Batu Tulis di Bogor, Situs Karangkamulyan, serta babad purba seperti Carita Parahyangan.",
        mapImageUrl: "peta indonesia.jpg.jpeg"
    },
    samudera_pasai: {
        title: "Kesultanan Samudera Pasai",
        desc: "Kerajaan Islam pertama di Nusantara yang menjadi mercusuar perdagangan Selat Malaka.",
        image: "kerajaansamudera.jpg.jpeg",
        ceritaKerajaan: "Terletak di pesisir utara Aceh, Samudera Pasai didirikan pada abad ke-13. Kerajaan ini menjadi bandar transito internasional yang mempertemukan saudagar dari Arab, India, Persia, dan Tiongkok.",
        ceritaRaja: "Sultan Malik as-Saleh adalah pendiri sekaligus penguasa pertama yang berhasil mengislamkan wilayah tersebut. Masa kejayaannya berlanjut di bawah Sultan Malik az-Zahir, di mana Pasai menjadi pusat penyebaran Islam dan studi dunia.",
        ceritaPeninggalan: "Peninggalan pentingnya berupa mata uang koin emas (Dirham) kuno, serta Makam Sultan Malik as-Saleh dengan nisan berukir indah.",
        mapImageUrl: "peta indonesia.jpg.jpeg"
    },
    majapahit: {
        title: "Kerajaan Majapahit",
        desc: "Kemaharajaan lintas samudera yang menyatukan wilayah Nusantara dari ujung ke ujung.",
        image: "kerajaanmapahit.jpg.jpeg",
        ceritaKerajaan: "Majapahit didirikan pada tahun 1293 M oleh Raden Wijaya setelah berhasil memanfaatkan serbuan pasukan Mongol. Berpusat di Trowulan, Jawa Timur, kemaharajaan ini mengandalkan sistem ekonomi dwitunggal agraris dan maritim, serta memonopoli perdagangan rempah global.",
        ceritaRaja: "Raja Hayam Wuruk adalah penguasa terbesar yang memimpin bersama Mahapatih Gajah Mada. Sinergi ini melahirkan era keemasan Nusantara lewat Sumpah Palapa yang diikrarkan Gajah Mada untuk menyatukan seluruh wilayah di bawah panji kemegahan Majapahit.",
        ceritaPeninggalan: "Sisa kemegahan ibu kota dapat disaksikan melalui Gapura Bajang Ratu dan Candi Tikus. Warisan intelektual yang paling abadi adalah Kitab Sutasoma karya Mpu Tantular, yang di dalamnya memuat bait kalimat suci 'Bhinneka Tunggal Ika'.",
        mapImageUrl: "peta indonesia.jpg.jpeg"
    },
    demak: {
        title: "Kesultanan Demak",
        desc: "Kerajaan Islam pertama di Jawa yang menjadi poros penyebaran agama dan budaya baru.",
        image: "masjid demak.jpg.jpeg",
        ceritaKerajaan: "Kesultanan Demak berdiri di penghujung abad ke-15 (1478 M) sebagai penerus sah kejayaan Majapahit. Berlokasi strategis di pesisir utara Jawa, Demak menjadi emporium perdagangan internasional sekaligus pusat dakwah Islam yang digerakkan oleh dewan Wali Songo.",
        ceritaRaja: "Raden Patah adalah pendiri sekaligus sultan pertama Demak. Namun, puncak kejayaan militer diraih pada masa Sultan Trenggana, yang mengutus panglima Fatahillah untuk mengusir armada Portugis dari pelabuhan Sunda Kelapa pada tahun 1527.",
        ceritaPeninggalan: "Peninggalan paling ikonik adalah Masjid Agung Demak yang menggabungkan arsitektur atap tumpang khas Jawa tradisional dengan fungsi masjid Islam, serta memiliki tiang utama legendaris yang dibuat dari serpihan sisa kayu (Soko Tatal).",
        mapImageUrl: "peta indonesia.jpg.jpeg"
    },
    banten: {
        title: "Kesultanan Banten",
        desc: "Ujung barat pulau Jawa yang menjelma menjadi raksasa perdagangan lada internasional.",
        image: "kesultanan banten.jpg.jpeg",
        ceritaKerajaan: "Kesultanan Banten melepaskan diri dari Demak pada abad ke-16 di bawah tuntunan Sunan Gunung Jati. Letaknya yang berada di tepi Selat Sunda menjadikannya jalur alternatif perdagangan utama yang sangat ramai setelah kejatuhan Malaka.",
        ceritaRaja: "Sultan Ageng Tirtayasa membawa Banten ke puncak kejayaan absolut. Beliau gigih menentang monopoli dagang VOC Belanda dan membangun sistem pengairan persawahan raksasa untuk memakmurkan rakyatnya.",
        ceritaPeninggalan: "Situs bersejarah yang masih kokoh hingga kini adalah Masjid Agung Banten dengan menara unik mirip mercusuar, serta reruntuhan Istana Keraton Kaibon.",
        mapImageUrl: "peta indonesia.jpg.jpeg"
    },
    kediri: {
        title: "Kerajaan Kediri",
        desc: "Kerajaan di Jawa Timur yang terkenal akan ramalan masa depan dan karya sastra adiluhung.",
        image: "candi penataran kediri.jpg.jpeg",
        ceritaKerajaan: "Kerajaan Kediri atau Panjalu berdiri tegak di Jawa Timur sekitar abad ke-11 sebagai belahan dari Kerajaan Kahuripan. Kerajaan ini sangat makmur karena mengandalkan lalu lintas perdagangan di sepanjang aliran Sungai Brantas.",
        ceritaRaja: "Raja Jayabaya adalah penguasa paling legendaris dari Kediri. Selain membawa kerajaan ke puncak kejayaan politik dan militer, beliau sangat tersohor hingga kini karena kitab jangka ramalannya (Ramalan Jayabaya) yang presisi.",
        ceritaPeninggalan: "Peninggalan berharganya berupa Prasasti Hantang, Prasasti Ngantang, serta perkembangan karya sastra emas seperti Kitab Bharatayudha yang digubah oleh Mpu Sedah dan Mpu Panuluh.",
        mapImageUrl: "peta indonesia.jpg.jpeg"
    },
    cirebon: {
        title: "Kesultanan Cirebon",
        desc: "Kerajaan kosmopolitan paku jagat tatar Sunda yang mempertemukan ragam budaya dunia.",
        image: "kesultanan cirebon.jpeg",
        ceritaKerajaan: "Kesultanan Cirebon didirikan di pesisir utara Jawa Barat pada abad ke-15. Sebagai pelabuhan penting, Cirebon tumbuh menjadi jembatan kultural yang harmonis antara kebudayaan Jawa, Sunda, Tiongkok, dan Arab.",
        ceritaRaja: "Syarif Hidayatullah atau Sunan Gunung Jati merupakan pemimpin sekaligus Wali Songo yang mengesahkan Cirebon sebagai kesultanan Islam yang merdeka penuh dari pengaruh Pajajaran.",
        ceritaPeninggalan: "Peninggalan indahnya yang masih terjaga rapi adalah kompleks Keraton Kasepuhan, Keraton Kanoman, serta kereta kencana Paksi Naga Liman yang sangat ikonik.",
        mapImageUrl: "peta indonesia.jpg.jpeg"
    }
};

// Variabel Global untuk Riwayat Membaca
let readHistory = [];

// ==================== 2. INISIALISASI APLIKASI CORES ====================
document.addEventListener('DOMContentLoaded', () => {
    // Generate semua kartu kerajaan di halaman utama
    generateKingdomCards();
    
    // Sistem timer perpindahan Splash Screen ke Aplikasi Utama (2 Detik)
    setTimeout(() => {
        const splash = document.getElementById('splash-screen');
        const mainApp = document.getElementById('main-app-content');
        
        if (splash) splash.classList.add('fold-anim');
        
        setTimeout(() => {
            if (mainApp) mainApp.classList.add('app-visible');
            setupMusicAutoPlay();
        }, 400);

        setTimeout(() => {
            if (splash) splash.style.display = 'none';
        }, 1000);

    }, 2000); 
});

// ==================== 3. SISTEM NAVIGASI & TAB SWITCHER ====================
function switchTab(tabId) {
    // Sembunyikan seluruh section halaman
    document.querySelectorAll('.page-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Tampilkan section yang dipilih
    document.getElementById(`section-${tabId}`).classList.add('active');

    // Atur status aktif pada link navigasi menu
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));

    if (tabId === 'home') navLinks[0].classList.add('active');
    if (tabId === 'tentang') navLinks[1].classList.add('active');
}

// ==================== 4. MANAJEMEN KONTEN KERAJAAN ====================

// Fungsi membuat/merender kartu kerajaan di HTML
function generateKingdomCards() {
    const grid = document.getElementById('kingdomGrid');
    if (!grid) return;
    grid.innerHTML = '';

    for (const key in kingdomDatabase) {
        const item = kingdomDatabase[key];
        const card = document.createElement('div');
        
        card.className = 'kingdom-card';
        card.setAttribute('data-name', item.title.toLowerCase());
        card.onclick = () => openKingdomPage(key);

        card.innerHTML = `
            <div class="card-img-wrapper">
                <img src="${item.image}" alt="${item.title}" onerror="this.src='placeholder.jpg'; this.onerror=null;">
            </div>
            <div class="card-info">
                <h3>${item.title}</h3>
                <p>${item.desc}</p>
            </div>
        `;
        grid.appendChild(card);
    }
}

// Fungsi membuka halaman detail artikel kerajaan
function openKingdomPage(key) {
    // Memutar Sound Effect Klik jika elemen audio tersedia
    const sfx = document.getElementById('clickSound');
    if (sfx) {
        sfx.currentTime = 0;
        sfx.play().catch(() => {});
    }

    const data = kingdomDatabase[key];
    if (!data) return;
    
    // Mengisi data konten teks artikel
    const container = document.getElementById('articleDataContainer');
    container.innerHTML = `
        <h2>${data.title}</h2>
        <img src="${data.image}" alt="${data.title}" onerror="this.src='placeholder.jpg';">
        
        <div class="article-content-wrapper">
            <h4>1. Cerita Kerajaan</h4>
            <p>${data.ceritaKerajaan}</p>
            
            <h4>2. Cerita Raja</h4>
            <p>${data.ceritaRaja}</p>
            
            <h4>3. Cerita Peninggalan</h4>
            <p>${data.ceritaPeninggalan}</p>
        </div>
    `;
    
    // Mengisi peta wilayah kerajaan
    const mapImgContainer = document.getElementById('mapImageContainer');
    if (mapImgContainer) {
        mapImgContainer.innerHTML = `<img src="${data.mapImageUrl}" alt="Peta ${data.title}" onerror="this.style.display='none';">`;
    }
    
    // Berpindah ke tab artikel dan scroll otomatis ke paling atas
    switchTab('artikel');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Tambahkan ke sistem riwayat membaca
    addHistory(data.title);
}

// Fungsi fitur live search pencarian kerajaan
function filterKingdoms() {
    const input = document.getElementById('searchInput').value.toLowerCase();
    const cards = document.querySelectorAll('.kingdom-card');

    cards.forEach(card => {
        const name = card.getAttribute('data-name');
        if (name.includes(input)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// ==================== 5. FITUR RIWAYAT MEMBACA (HISTORY) ====================
function addHistory(kingdomTitle) {
    // Hapus duplikasi jika artikel yang sama dibaca lagi, lalu taruh di posisi paling atas
    readHistory = readHistory.filter(item => item !== kingdomTitle);
    readHistory.unshift(kingdomTitle);
    updateHistoryDOM();
}

function updateHistoryDOM() {
    const historyList = document.getElementById('historyList');
    if (!historyList) return;

    if (readHistory.length === 0) {
        historyList.innerHTML = `<li class="no-history">Belum ada riwayat membaca.</li>`;
        return;
    }

    historyList.innerHTML = '';
    readHistory.forEach(item => {
        const li = document.createElement('div');
        li.style.fontSize = "12.5px";
        li.style.color = "#444";
        li.style.padding = "5px 0";
        li.style.borderBottom = "1px dashed #e1d6c3";
        li.innerHTML = `Telah membaca artikel <strong>${item}</strong>`;
        historyList.appendChild(li);
    });
}

// ==================== 6. FITUR EDIT PROFIL USER ====================
function toggleEditForm() {
    const form = document.getElementById('editForm');
    if (form) {
        form.style.display = form.style.display === 'block' ? 'none' : 'block';
    }
}

function saveProfile() {
    const newName = document.getElementById('inputName').value.trim();
    const fileInput = document.getElementById('inputFilePhoto');
    const nameDisplay = document.getElementById('usernameDisplay');
    const imgDisplay = document.getElementById('userImg');

    // Update nama jika input tidak kosong
    if (newName !== "") {
        nameDisplay.textContent = newName;
    }

    // Update foto profil menggunakan FileReader API
    if (fileInput.files && fileInput.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) { 
            imgDisplay.src = e.target.result; 
        };
        reader.readAsDataURL(fileInput.files[0]);
    }

    // Reset input form dan sembunyikan kembali form edit
    document.getElementById('inputName').value = '';
    fileInput.value = '';
    toggleEditForm();
}

// ==================== 7. SISTEM MULTIMEDIA (AUDIO) ====================
function setupMusicAutoPlay() {
    const bgMusic = document.getElementById('bgMusic');
    if (!bgMusic) return;
    bgMusic.volume = 0.2; // Mengatur volume agar tidak terlalu keras (20%)
    bgMusic.play().catch(() => {
        console.log("Autoplay musik diblokir browser, menunggu interaksi user.");
    });
}