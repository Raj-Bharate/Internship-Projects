window.onscroll = function () {
    const navbar = document.getElementById("navbar");

    if (window.scrollY > 10) {
        navbar.style.background = "#2b2f45";
    } else {
        navbar.style.background = "transparent";
    }
};




document.addEventListener("DOMContentLoaded", function () {

    const toggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    toggle.addEventListener("click", function () {
        navMenu.classList.toggle("active");
    });

});
