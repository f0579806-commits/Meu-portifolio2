/* =========================
   MODAL DE COMPRA
========================= */

function openPurchase(car, price) {

    document.getElementById("selectedCar").textContent = car;

    document.getElementById("selectedPrice").textContent = price;

    document.getElementById("purchaseModal").classList.add("active");

}


function closePurchase() {

    document.getElementById("purchaseModal").classList.remove("active");

}


/* Fechar clicando fora do modal */

document.getElementById("purchaseModal").addEventListener("click", function(event) {

    if (event.target === this) {

        closePurchase();

    }

});


/* =========================
   FORMULÁRIO DE COMPRA
========================= */

document.getElementById("purchaseForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const car =
        document.getElementById("selectedCar").textContent;

    const price =
        document.getElementById("selectedPrice").textContent;

    const name =
        document.getElementById("buyerName").value;

    const phone =
        document.getElementById("buyerPhone").value;

    const email =
        document.getElementById("buyerEmail").value;

    const payment =
        document.getElementById("paymentMethod").value;


    const message =
        `Olá! Tenho interesse em comprar o veículo:

Veículo: ${car}
Valor: ${price}

Nome: ${name}
Telefone: ${phone}
E-mail: ${email}
Forma de pagamento: ${payment}`;


    /*
       TROQUE O NÚMERO ABAIXO PELO WHATSAPP
       DA SUA CONCESSIONÁRIA.

       Coloque somente números:
       5511999999999
    */

    const whatsapp =
        "5511999999999";


    const url =
        `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;


    window.open(url, "_blank");

});


/* =========================
   FORMULÁRIO DE CONTATO
========================= */

document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    alert(
        "Mensagem enviada! Nossa equipe entrará em contato."
    );

    this.reset();

});


/* =========================
   PESQUISA DE VEÍCULOS
========================= */

const searchInput =
    document.getElementById("searchCar");

const categoryFilter =
    document.getElementById("categoryFilter");

const cars =
    document.querySelectorAll(".car-card");


function filterCars() {

    const search =
        searchInput.value.toLowerCase();

    const category =
        categoryFilter.value;


    cars.forEach(function(car) {

        const name =
            car.querySelector("h3")
            .textContent
            .toLowerCase();

        const carCategory =
            car.dataset.category;


        const matchesSearch =
            name.includes(search);

        const matchesCategory =
            category === "todos" ||
            carCategory === category;


        if (matchesSearch && matchesCategory) {

            car.style.display = "block";

        } else {

            car.style.display = "none";

        }

    });

}


searchInput.addEventListener(
    "input",
    filterCars
);

categoryFilter.addEventListener(
    "change",
    filterCars
);