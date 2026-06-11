const urlParams = new URLSearchParams(window.location.search);
const idTokoh = urlParams.get("id");

fetch("tokoh.json")
    .then(response => response.json())
    .then(data => {
        const tokoh = data.find(item => item.id === idTokoh);

        if (!tokoh) {
            document.getElementById("detail").innerHTML = `
                <div class="detail-card">
                    <h1>Tokoh tidak ditemukan</h1>
                    <p>Data tokoh yang kamu cari tidak tersedia.</p>
                </div>
            `;
            return;
        }

        tampilkanDetail(tokoh);
    })
    .catch(error => {
        console.error("Gagal memuat data:", error);

        document.getElementById("detail").innerHTML = `
            <div class="detail-card">
                <h1>Data gagal dimuat</h1>
                <p>File tokoh.json tidak ditemukan atau path-nya salah.</p>
            </div>
        `;
    });