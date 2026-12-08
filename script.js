// 1. МЕНЮНҮ АЧУУ ЖАНА ЖАБУУ

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", function () {
    nav.classList.toggle("active");
});


// 2. СЕБЕТТИН САНЫН АЛУУ

let cartCount = 0;

const countElement = document.getElementById("cartCount");
const messageElement = document.getElementById("cartMessage");


// 3. ТОВАРДЫ СЕБЕТКЕ КОШУУ

const addButtons = document.querySelectorAll(".add-btn");

addButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const productName = button.dataset.name;
        const productPrice = button.dataset.price;

        cartCount++;

        countElement.textContent = cartCount;

        messageElement.textContent =
            productName + " себетке кошулду! Баасы: " +
            productPrice + " сом";

    });

});


// 4. МЕНЮДАН БӨЛҮМ ТАНДАГАНДА ЖАБУУ

const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {
        nav.classList.remove("active");
    });

});