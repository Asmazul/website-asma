
const menu = document.querySelector(".menu");
const nav = document.querySelector("nav");

menu.onclick = () => {
    nav.classList.toggle("show");
};


const reveals = document.querySelectorAll(".reveal");
function revealOnScroll() {
    reveals.forEach(r => {
        if (r.getBoundingClientRect().top < window.innerHeight - 100) {
            r.classList.add("active");
        }
    });
}
window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

const images = document.querySelectorAll(".gallery img");
const popup = document.querySelector(".popup");
const popupImg = document.querySelector(".popup img");

images.forEach(img => {
    img.onclick = () => {
        popup.style.display = "flex";
        popupImg.src = img.src;
    };
});

if (popup) {
    popup.onclick = () => popup.style.display = "none";
}
