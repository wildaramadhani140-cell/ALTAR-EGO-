async function startAnalysis() {
    // Validasi data sederhana
    const emotion = document.getElementById('emotionInput').value;
    const reflection = document.getElementById('reflectionInput').value;

    if (!emotion || !reflection) {
        alert("Harap isi emosi dan refleksi kejadian terlebih dahulu!");
        return;
    }

    // Ambil data untuk analisis nanti
    const data = {
        mental: parseInt(document.getElementById('mentalInput').value),
        social: parseInt(document.getElementById('socialInput').value),
        emotion: emotion,
        source: document.getElementById('pressureSource').value,
        reflection: reflection
    };

    // Pindah Tampilan
    document.getElementById('setup-section').style.display = 'none';
    document.getElementById('analysis-section').style.display = 'block';

    // AKTIFKAN KAMERA
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        const video = document.getElementById('webcam');
        video.srcObject = stream;

        // Simulasi Scanning Selama 4 Detik
        setTimeout(() => {
            showReflectiveResults(data);
        }, 4000);

    } catch (err) {
        alert("Kamera tidak bisa diakses. Gunakan HTTPS atau localhost agar fitur ini jalan.");
        console.error(err);
    }
}

function showReflectiveResults(data) {
    document.getElementById('results').style.display = 'block';
    document.getElementById('scan-text').innerText = "SCAN COMPLETE ✅";

    // Hitung Persentase Logika
    let internalRole = (data.source === 'internal') ? 70 : 40;
    let externalRole = 100 - internalRole;

    // Update Progress Bars
    document.getElementById('internalBar').style.width = internalRole + '%';
    document.getElementById('externalBar').style.width = externalRole + '%';
    document.getElementById('internalPercent').innerText = internalRole + '%';
    document.getElementById('externalPercent').innerText = externalRole + '%';

    // Render Radar Chart
    const ctx = document.getElementById('analysisChart').getContext('2d');
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Self-Control', 'Social Influence', 'Resilience', 'Empathy', 'Growth'],
            datasets: [{
                label: 'Mental Mapping Profile',
                data: [internalRole, externalRole, (11 - data.mental) * 10, data.social, 65],
                backgroundColor: 'rgba(0, 242, 255, 0.2)',
                borderColor: '#00f2ff',
                pointBackgroundColor: '#ff3333'
            }]
        },
        options: { scales: { r: { beginAtZero: true, max: 100, grid: { color: '#333' } } } }
    });

    // Generate Detail Rekomendasi
    document.getElementById('suggestionDetail').innerHTML = `
        <h3>Analysis & Action Plan</h3>
        <p><strong>🧠 Reframing:</strong> Masalah <em>"${data.reflection}"</em> yang bikin lo ngerasa <strong>${data.emotion}</strong> ini dipicu oleh ${externalRole}% faktor luar.</p>
        <p><strong>⚖️ Control:</strong> Fokus ke ${internalRole}% kendali internal lo. Lo gak bisa ngatur tuntutan orang lain, tapi lo bisa ngatur gimana cara lo beristirahat hari ini.</p>
        <p><strong>🚀 Langkah:</strong> Jangan nyalahin diri sendiri. Ambil waktu 15 menit buat tenangin pikiran, lalu coba balik lagi dengan progres kecil.</p>
    `;
}