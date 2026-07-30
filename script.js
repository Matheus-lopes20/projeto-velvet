// ===============================
// VELVET BREW - SCRIPT
// ===============================

// -------- MODO ESCURO --------

const body = document.body;
const darkModeBtn = document.getElementById("darkMode");

// Carrega tema salvo
const temaSalvo = localStorage.getItem("theme");

if (temaSalvo === "dark") {
    body.classList.add("dark");
    darkModeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
}

// Alterna tema
darkModeBtn.addEventListener("click", () => {

    body.classList.toggle("dark");

    if (body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        darkModeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
        localStorage.setItem("theme", "light");
        darkModeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }

});


// -------- REVELAR ELEMENTOS --------

const itens = document.querySelectorAll(
    ".card, .cliente, .sobre, .contato"
);

// Estado inicial
itens.forEach(item => {
    item.style.opacity = "0";
    item.style.transform = "translateY(40px)";
    item.style.transition = ".8s ease";
});

function revelar() {

    const tela = window.innerHeight;

    itens.forEach(item => {

        const topo = item.getBoundingClientRect().top;

        if (topo < tela - 100) {
            item.style.opacity = "1";
            item.style.transform = "translateY(0)";
        }

    });

}

window.addEventListener("scroll", revelar);
window.addEventListener("load", revelar);


// -------- BOTÃO VOLTAR AO TOPO --------

const botaoTopo = document.createElement("button");

botaoTopo.innerHTML = "↑";
botaoTopo.id = "btnTopo";

document.body.appendChild(botaoTopo);

botaoTopo.style.cssText = `
position:fixed;
right:25px;
bottom:25px;
width:50px;
height:50px;
border:none;
border-radius:50%;
background:#d4a373;
color:white;
font-size:22px;
cursor:pointer;
display:none;
box-shadow:0 5px 15px rgba(0,0,0,.3);
transition:.3s;
z-index:999;
`;

window.addEventListener("scroll", () => {

    if (window.scrollY > 350) {
        botaoTopo.style.display = "block";
    } else {
        botaoTopo.style.display = "none";
    }

});

botaoTopo.addEventListener("click", () => {

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

});


// -------- HOVER DOS CARDS --------

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-8px) scale(1.03)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0) scale(1)";

    });

});


// -------- NAVBAR COM SOMBRA --------

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 40) {

        header.style.boxShadow = "0 8px 20px rgba(0,0,0,.25)";

    } else {

        header.style.boxShadow = "none";

    }

});