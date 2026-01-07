// Fungsi untuk login dan menampilkan halaman ulang tahun
function login() {
    // Sembunyikan halaman login dan tampilkan halaman ulang tahun
    document.getElementById('loginPage').style.display = 'none';
    document.getElementById('birthdayPage').style.display = 'block';
    
    // Set nama pengguna ke default (opsional, jika ingin tetap ada)
    // document.getElementById('userName').textContent = 'Sayang';  // Sudah di-set di HTML, jadi bisa dihapus jika tidak perlu

    // Coba mainkan audio secara otomatis setelah interaksi (klik tombol login)
    const audio = document.getElementById('birthdayAudio');
    if (audio) {
        audio.play().catch(error => {
            console.log('Autoplay diblokir oleh browser. Pengguna perlu klik play manual.', error);
        });
    }
}

// Fungsi untuk kembali ke halaman awal
function logout() {
    document.getElementById('birthdayPage').style.display = 'none';
    document.getElementById('loginPage').style.display = 'block';
    // Hentikan audio jika diperlukan
    const audio = document.getElementById('birthdayAudio');
    if (audio) {
        audio.pause();
        audio.currentTime = 0; // Reset ke awal
    }
}
function createConfetti() {
    const confettiContainer = document.getElementById('confetti');
    for (let i = 0; i < 100; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.left = Math.random() * 100 + '%';
        piece.style.animationDelay = Math.random() * 5 + 's';
        piece.style.background = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b'][Math.floor(Math.random() * 5)]; // Warna acak
        confettiContainer.appendChild(piece);
    }
}

function clearConfetti() {
    const confettiContainer = document.getElementById('confetti');
    confettiContainer.innerHTML = '';
}