let slides = document.querySelectorAll(".slide");
let index = 0;

// Fungsi slide otomatis
setInterval(() => {
  // hilangkan slide aktif
  slides[index].classList.remove("active");

  // ke slide berikutnya
  index = (index + 1) % slides.length;

  // stampilkan slide baru
  slides[index].classList.add("active");
}, 6000);  // 6 detik per slide
