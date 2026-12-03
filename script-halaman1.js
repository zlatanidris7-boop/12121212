const KODE_BENAR = "1A2B3C";
const kolom = document.getElementById("kode");
const tombol = document.getElementById("tombol");
const pesan = document.getElementById("pesan");

kolom.addEventListener("input", () => {
  const nilai = kolom.value.trim().toUpperCase();
  kolom.classList.remove("salah");
  pesan.textContent = "";

  if (nilai === KODE_BENAR) {
    tombol.disabled = false;       // tombol aktif
  } else {
    tombol.disabled = true;        // kode salah, tombol mati
    if (nilai.length >= KODE_BENAR.length) {
      kolom.classList.add("salah");
      pesan.textContent = "Kode salah";
    }
  }
});

tombol.addEventListener("click", () => {
  if (kolom.value.trim().toUpperCase() === KODE_BENAR) {
    sessionStorage.setItem("akses", "ok");
    window.location.href = "halaman2.html";
  }
});