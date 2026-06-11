const urlParams = new URLSearchParams(window.location.search);
const idTokoh = urlParams.get("id");

if (!idTokoh) {
    document.getElementById("detail").innerHTML = `
        <div class="detail-card">
            <h1>ID tokoh tidak ditemukan</h1>
            <p>Link detail harus berbentuk: detail.html?id=abu-bakar</p>
        </div>
    `;
} else {
    ambilDataTokoh();
}

function ambilDataTokoh() {
    fetch("data/tokoh.json")
        .then(response => {
            if (!response.ok) {
                throw new Error("data/tokoh.json tidak ditemukan");
            }
            return response.json();
        })
        .then(data => {
            prosesData(data);
        })
        .catch(() => {
            fetch("tokoh.json")
                .then(response => {
                    if (!response.ok) {
                        throw new Error("tokoh.json tidak ditemukan");
                    }
                    return response.json();
                })
                .then(data => {
                    prosesData(data);
                })
                .catch(error => {
                    document.getElementById("detail").innerHTML = `
                        <div class="detail-card">
                            <h1>Data gagal dimuat</h1>
                            <p>File tokoh.json tidak ditemukan. Cek posisi file di GitHub.</p>
                        </div>
                    `;
                    console.error(error);
                });
        });
}

function prosesData(data) {
    const tokoh = data.find(item => item.id === idTokoh);

    if (!tokoh) {
        document.getElementById("detail").innerHTML = `
            <div class="detail-card">
                <h1>Tokoh tidak ditemukan</h1>
                <p>ID tokoh: ${idTokoh}</p>
                <p>Pastikan id ini ada di file tokoh.json.</p>
            </div>
        `;
        return;
    }

    tampilkanDetail(tokoh);
}

function tampilkanDetail(tokoh) {
    const keteladanan = (tokoh.keteladanan || [])
        .map(item => `<li>${item}</li>`)
        .join("");

    document.getElementById("detail").innerHTML = `
        <div class="detail-card">

            <div class="detail-header">

                <div class="detail-foto">
                    <img src="${tokoh.foto}" alt="${tokoh.nama}">
                </div>

                <div class="detail-identitas">
                    <h1>${tokoh.nama}</h1>

                    <div class="detail-info">
                        <span>${tokoh.lahir} — ${tokoh.wafat}</span>
                        <span>${tokoh.kategori}</span>
                    </div>
                </div>

            </div>

            <section id="profil" class="detail-section">
                <h2>Biografi</h2>
                <p>${tokoh.profil}</p>
            </section>

            <section id="sejarah" class="detail-section">
                <h2>Sejarah</h2>
                <p>${tokoh.sejarah}</p>
            </section>

            <section id="keteladanan" class="detail-section">
                <h2>Keteladanan</h2>
                <ul>
                    ${keteladanan}
                </ul>
            </section>

        </div>
    `;
}