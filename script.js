let semuaTokoh = [];
let kategoriAktif = "Semua";

fetch("data/tokoh.json")
  .then(response => response.json())
  .then(data => {
    semuaTokoh = data;
    tampilkanTokoh(semuaTokoh);

    const search = document.getElementById("search");
    const tombolKategori = document.querySelectorAll(".kategori button");

    search.addEventListener("keyup", () => {
      filterData();
    });

    tombolKategori.forEach(button => {
      button.addEventListener("click", () => {
        kategoriAktif = button.dataset.kategori;

        tombolKategori.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        filterData();
      });
    });
  })
  .catch(error => {
    console.error("Gagal mengambil data tokoh:", error);
    document.getElementById("container").innerHTML =
      "<p>Data tokoh gagal dimuat. Periksa file data/tokoh.json.</p>";
  });

function filterData() {
  const keyword = document.getElementById("search").value.toLowerCase();

  const hasil = semuaTokoh.filter(tokoh => {
    const cocokKategori =
      kategoriAktif === "Semua" || tokoh.kategori === kategoriAktif;

    const cocokSearch =
      tokoh.nama.toLowerCase().includes(keyword) ||
      tokoh.profil.toLowerCase().includes(keyword) ||
      tokoh.kategori.toLowerCase().includes(keyword);

    return cocokKategori && cocokSearch;
  });

  tampilkanTokoh(hasil);
}

function tampilkanTokoh(data) {
  let html = "";

  if (data.length === 0) {
    html = `<p class="not-found">Tokoh tidak ditemukan.</p>`;
  }

  data.forEach(tokoh => {
    html += `
      <div class="card">
        <img src="${tokoh.foto}" alt="${tokoh.nama}">

        <h2>${tokoh.nama}</h2>

        <p>${tokoh.ringkasan || tokoh.profil}</p>

        <p>
          <strong>Kategori:</strong> ${tokoh.kategori}
        </p>

        <a href="detail.html?id=${tokoh.id}">
          <button>Lihat Detail</button>
        </a>
      </div>
    `;
  });

  document.getElementById("container").innerHTML = html;
}