// Simulasi input RGB (Nanti ini bisa dihubungkan ke picker warna)
function updateAnalysis(r, g, b) {
    // Tampilkan angka di UI
    document.getElementById('r-val').innerText = r;
    document.getElementById('g-val').innerText = g;
    document.getElementById('b-val').innerText = b;
    document.getElementById('color-preview').style.backgroundColor = `rgb(${r},${g},${b})`;

    // Logika pH berdasarkan penurunan nilai Green (G)
    let ph = 9.0 - ((g - 50) * (9.0 - 4.5) / (220 - 50));
    ph = Math.max(4.5, Math.min(9.0, ph)).toFixed(1);
    
    document.getElementById('ph-res').innerText = ph;

    // Update Status & Pointer (Sederhana)
    const statusTag = document.getElementById('status-tag');
    if (ph >= 7.5) {
        statusTag.innerText = "🚨 INFEKSI AKTIF";
        statusTag.className = "status-tag danger";
    } else {
        statusTag.innerText = "✅ REGENERASI AMAN";
        statusTag.className = "status-tag success";
    }
}

// Jalankan simulasi awal
updateAnalysis(178, 70, 0);