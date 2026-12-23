
// Mengambil elemen HTML
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

// Ketika hamburger diklik
menuToggle.addEventListener("click", function () {

    // Menampilkan atau menyembunyikan menu
    navMenu.classList.toggle("active");

    // Memperbarui status tombol
    const isOpen = navMenu.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    // Mengubah icon
    menuToggle.innerHTML = isOpen ? "✕" : "☰";

});

// Ketika salah satu menu diklik
const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("active");

        menuToggle.innerHTML = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});
