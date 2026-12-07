// Mobile menu, shared by every page
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("nav ul");

menuToggle.addEventListener("click", function () {
    const open = navMenu.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", open);
    menuToggle.querySelector("i").className = open ? "fas fa-xmark" : "fas fa-bars";
});
