// Data Kandidat (menggunakan nama file foto yang diunggah)
const kandidatData = [
    { 
        id: 1, 
        nomor: 1,
        nama: "Afrizal & Yunita", 
        ketua: "Afrizal",
        wakil: "Yunita",
        visi_misi: "Menciptakan budaya belajar yang unggul dan inklusif, serta mengoptimalkan peran OSIS sebagai jembatan aspirasi.", 
        foto: "1000154352.jpg" 
    },
    { 
        id: 2, 
        nomor: 2,
        nama: "Irma Fitriyani & Gyo Sapuira", 
        ketua: "Irma Fitriyani",
        wakil: "Gyo Sapuira",
        visi_misi: "Memberi ruang bagi setiap siswa untuk berpendapat dan mewujudkan OSIS yang aktif, kreatif, dan inspiratif.", 
        foto: "1000154353.jpg" 
    },
    { 
        id: 3, 
        nomor: 3,
        nama: "Sri Lentina & Alif Al Hafsi", 
        ketua: "Sri Lentina",
        wakil: "Alif Al Hafsi",
        visi_misi: "Mewujudkan OSIS yang inspiratif, produktif, dan peduli, serta membangun budaya disiplin, toleransi, dan peduli.", 
        foto: "1000154351.jpg" 
    }
];

// Data Pemilih
const TOTAL_STUDENTS = 114;
const TOTAL_TEACHERS = 23;
// Total pemilih keseluruhan adalah 137. Namun, progress bar dan hasil dibuka berdasarkan suara siswa.
const RESULT_THRESHOLD = TOTAL_STUDENTS; 

// Inisialisasi status
let suara = { 1: 0, 2: 0, 3: 0 };
let pemilihMemilih = 0; // Menghitung total suara yang masuk
let sudahMemilih = false; // Status untuk mencegah double vote dari satu sesi/pengguna

// --- Elemen DOM ---
const kandidatContainer = document.getElementById('kandidat-container');
const progressContainer = document.getElementById('progress-bar');
const pemilihMemilihEl = document.getElementById('pemilih-memilih');
const totalTargetEl = document.getElementById('total-target');
const lihatHasilBtn = document.getElementById('lihat-hasil-btn');
const hasilSection = document.getElementById('hasil-section');
const hasilContainer = document.getElementById('hasil-container');
const resetBtn = document.getElementById('reset-btn');
const pesanFeedback = document.getElementById('pesan-feedback');

// Pastikan target ditampilkan dengan benar
totalTargetEl.textContent = TOTAL_STUDENTS;

// Fungsi untuk merender kandidat
function renderKandidat() {
    kandidatContainer.innerHTML = '';
    kandidatData.forEach(kandidat => {
        const card = document.createElement('div');
        card.className = 'kandidat-card';
        card.setAttribute('data-id', kandidat.id);
        card.innerHTML = `
            <h3>No. Urut ${kandidat.nomor}</h3>
            <img src="${kandidat.foto}" alt="Foto Pasangan ${kandidat.nama}">
            <h4>${kandidat.ketua} (Ketua) & ${kandidat.wakil} (Wakil)</h4>
            <p style="font-style: italic; margin-bottom: 10px;">"${kandidat.visi_misi.substring(0, 70)}..."</p>
            <button class="btn primary-btn vote-btn" data-id="${kandidat.id}" ${sudahMemilih ? 'disabled' : ''}>Pilih Pasangan Ini</button>
        `;
        kandidatContainer.appendChild(card);
    });

    // Tambahkan event listener untuk tombol pilih
    document.querySelectorAll('.vote-btn').forEach(button => {
        button.addEventListener('click', handleVote);
    });
}

// Fungsi untuk menangani pemilihan
function handleVote(event) {
    if (sudahMemilih) return;

    const kandidatId = parseInt(event.target.getAttribute('data-id'));
    const kandidatNama = kandidatData.find(k => k.id === kandidatId).nama;

    // --- Konfirmasi sebelum memilih ---
    if (confirm(`Apakah Anda yakin memilih Pasangan Nomor ${kandidatId} (${kandidatNama})? Suara Anda tidak dapat diubah.`)) {
        
        // Simulasi penambahan suara
        suara[kandidatId]++;
        pemilihMemilih++;
        sudahMemilih = true;

        // Update UI
        updateProgress();
        disableVoting();

        // --- Ucapan terima kasih setelah memilih ---
        pesanFeedback.textContent = "? Terima kasih! Suara Anda telah dicatat. Mari sukseskan demokrasi sekolah!";
        
        // Cek jika threshold hasil sudah tercapai
        if (pemilihMemilih >= RESULT_THRESHOLD) {
            lihatHasilBtn.disabled = false;
        }
    }
}

// Fungsi untuk update progress bar
function updateProgress() {
    // Progress dihitung berdasarkan total suara yang masuk dibagi dengan target minimum (114)
    let persentase = (pemilihMemilih / RESULT_THRESHOLD) * 100;
    
    // Batasi maksimum visual progress bar di 100%
    if (persentase > 100) persentase = 100;

    progressContainer.style.width = `${persentase}%`;
    pemilihMemilihEl.textContent = pemilihMemilih;

    if (pemilihMemilih >= RESULT_THRESHOLD) {
        lihatHasilBtn.disabled = false;
        if (pemilihMemilih === RESULT_THRESHOLD) {
            pesanFeedback.textContent = "?? Target siswa memilih telah tercapai! Silakan lihat hasilnya.";
        }
    }
}

// Fungsi untuk menonaktifkan tombol voting
function disableVoting() {
    document.querySelectorAll('.vote-btn').forEach(btn => {
        btn.disabled = true;
        btn.textContent = 'Suara Anda Sudah Tercatat';
    });
}

// Fungsi untuk menampilkan hasil
function tampilkanHasil() {
    // 1. Hitung Hasil
    const hasil = kandidatData.map(kandidat => ({
        id: kandidat.id,
        nama: kandidat.nama,
        suara: suara[kandidat.id],
        // Persentase dihitung dari total suara yang telah masuk (pemilihMemilih)
        persentase: ((suara[kandidat.id] / pemilihMemilih) * 100).toFixed(2)
    }));

    // 2. Urutkan berdasarkan suara (Peringkat 1, 2, 3)
    hasil.sort((a, b) => b.suara - a.suara);

    // 3. Render Hasil
    hasilContainer.innerHTML = '';
    hasil.forEach((item, index) => {
        const div = document.createElement('div');
        let peringkat = index + 1;
        let emoji = peringkat === 1 ? '??' : (peringkat === 2 ? '??' : '??');
        
        div.innerHTML = `
            <div>
                ${emoji} Peringkat ${peringkat}: Pasangan No. ${item.id} - <strong>${item.nama}</strong> 
            </div>
            <div>
                ${item.suara} Suara (${item.persentase}%)
            </div>
        `;
        hasilContainer.appendChild(div);
    });

    // Tampilkan bagian hasil
    hasilSection.classList.remove('hidden');
    document.getElementById('kandidat-section').classList.add('hidden');
    document.getElementById('progress-section').classList.add('hidden');
    document.getElementById('aksi-section').classList.add('hidden');

    // 4. Animasi Konfeti (Sederhana)
    if (hasil[0].suara > 0) {
        // Menggunakan alert sederhana sebagai simulasi konfeti
        alert(`?? SELAMAT! PEMENANG PILKETOS ADALAH PASANGAN NO. ${hasil[0].id} (${hasil[0].nama}) dengan ${hasil[0].persentase}% suara! ??`);
    }
}

// Fungsi untuk reset pemilihan
function resetPemilihan() {
    if (!confirm("?? PERINGATAN: Apakah Anda yakin ingin me-reset pemilihan? Tindakan ini akan menghapus semua data suara yang telah tercatat.")) {
        return;
    }
    
    // Reset state
    suara = { 1: 0, 2: 0, 3: 0 };
    pemilihMemilih = 0;
    sudahMemilih = false;

    // Reset UI
    updateProgress();
    renderKandidat();
    pesanFeedback.textContent = '';
    lihatHasilBtn.disabled = true;
    hasilSection.classList.add('hidden');
    document.getElementById('kandidat-section').classList.remove('hidden');
    document.getElementById('progress-section').classList.remove('hidden');
    document.getElementById('aksi-section').classList.remove('hidden');
}

// --- Event Listeners Utama ---
lihatHasilBtn.addEventListener('click', tampilkanHasil);
resetBtn.addEventListener('click', resetPemilihan);

// Inisialisasi saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
    // Catatan: Jika Anda ingin mensimulasikan beberapa vote awal,
    // Anda bisa mengomentari bagian ini dan mengubah nilai 'suara' dan 'pemilihMemilih' di atas.
    
    renderKandidat();
    updateProgress();
});