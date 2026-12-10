const cards = [
    {
        id: 1,
        image: "media/bistrup.png",
        name: "BISTRUP",
        description: "Стілець обідній BISTRUP оливковий/дуб",
        sale: "40",
        newPrice: 60,
        oldPrice: 100
    },
    {
        id: 2,
        image: "media/rypestarr.png",
        name: "RYPESTARR",
        description: "Килим RYPESTARR 160x230см чорний",
        sale: "40",
        newPrice: 60,
        oldPrice: 100
    },
    {
        id: 3,
        image: "media/bistrup_2.png",
        name: "BISTRUP",
        description: "Стілець обідній BISTRUP оливковий/дуб",
        sale: "40",
        newPrice: 60,
        oldPrice: 100
    },
    {
        id: 4,
        image: "media/tardrup.png",
        name: "TARDRUP",
        description: "Комод TAPDRUP 3шух дуб",
        sale: "40",
        newPrice: 60,
        oldPrice: 100
    },
    {
        id: 5,
        image: "media/julius.png",
        name: "JULIUS",
        description: "Лампа настільна JULIUS д.19см в.39см",
        sale: "40",
        newPrice: 60,
        oldPrice: 100
    },
    {
        id: 6,
        image: "media/fladstjerne.png",
        name: "FLADSTJERNE",
        description: "Подушка FLADSTJERNE 30x30см в асортименті",
        sale: "40",
        newPrice: 60,
        oldPrice: 100
    },
    {
        id: 7,
        image: "media/VEJLBY.png",
        name: "BISTRUP",
        description: "Софа-ліжко VEJLBY з шезлонгом св.пісочний",
        sale: "40",
        newPrice: 60,
        oldPrice: 100
    },
    {
        id: 8,
        image: "media/bistrup.png",
        name: "BISTRUP",
        description: "Стілець обідній BISTRUP оливковий/дуб",
        sale: "40",
        newPrice: 60,
        oldPrice: 100
    },
]




let template = document.querySelector("#template").innerHTML;
let output = document.querySelector("#catalog");
let localcards = JSON.parse(localStorage.getItem("products"));

let adminButton = document.querySelector("#login");

adminButton.addEventListener("click", function () {
    let password = prompt("Введите пароль Админ Панели:", "admin")
    if (password == "admin") {
        window.location.href = "admin.html";
    }
    else {
        alert("Неправильный пароль")
    }
})

function renderCatalog() {
    output.innerHTML = "";

    localcards.forEach(card => {
        let renderedHtml = Mustache.render(template, card);
        output.insertAdjacentHTML("beforeend", renderedHtml);
    });
};

function saveProduct() {
    localStorage.setItem("products", JSON.stringify(localcards));
}

if (localcards == null) {
    localcards = cards;
    saveProduct();
}

renderCatalog();

