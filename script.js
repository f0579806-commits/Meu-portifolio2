const botao = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

botao.addEventListener("click", () => {
    menu.classList.toggle("ativo");
});

const links = document.querySelectorAll("#menu a");

links.forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("ativo");
    });
});

document.getElementById("ano").textContent =
    new Date().getFullYear();