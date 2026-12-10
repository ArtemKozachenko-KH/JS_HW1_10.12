let template = document.querySelector("#template").innerHTML;
let output = document.querySelector("#catalog");
let localcards = JSON.parse(localStorage.getItem("products"));

let exitButton = document.querySelector("#exit");
let eCard;
let saveButton = document.querySelector("#save");
let cancelButton = document.querySelector("#cancel");
let addButton = document.querySelector("#add")

addButton.addEventListener("click", function () {
    eCard={};
    document.querySelector("#edit").style.display = "block";
    inputAll = document.querySelectorAll("input");
    inputAll.forEach(input => {
        input.value = "";
    })
})

saveButton.addEventListener("click", function () {
    if (confirm("Вы уверены что хотите сохранить изменения?")) {
        eCard.name = document.querySelector("#eName").value;
        eCard.description = document.querySelector("#eDescript").value
        eCard.newPrice = Number(document.querySelector("#eNewPrice").value);
        eCard.oldPrice = Number(document.querySelector("#eOldPrice").value);
        eCard.sale = document.querySelector("#eSale").value;
        eCard.image = document.querySelector("#eImage").value;
        if (eCard.id == null) {
            eCard.id = localcards.length + 1;
            localcards.push(eCard);
        }
        saveProduct();
        renderCatalog();
        document.querySelector("#edit").style.display = "none";
        eCard = null;
    }
})

cancelButton.addEventListener("click", function () {
    if (confirm("Вы уверены что хотите выйти из режима редактирования? Внесенные изменения не сохранятся")) {
        document.querySelector("#edit").style.display = "none";
        eCard = null;
    }
})

exitButton.addEventListener("click", function () {
    if (confirm("Вы уверены что хотите выйти?")) {
        window.location.href = "index.html";
    }
})

function renderCatalog() {
    output.innerHTML = "";

    localcards.forEach((card, index) => {
        let renderedHtml = Mustache.render(template, card);
        output.insertAdjacentHTML("beforeend", renderedHtml);

        let deleteButton = document.getElementById(`delete-${card.id}`);
        deleteButton.addEventListener("click", function () {
            if (confirm("Вы уверены что хотите удалить этот товар?")) {
                localcards.splice(index, 1);
                saveProduct();
                renderCatalog();
            }
        })

        let changeButton = document.getElementById(`change-${card.id}`);
        changeButton.addEventListener("click", function () {
            if (confirm("Вы уверены что хотите изменить этот товар?")) {
                document.querySelector("#edit").style.display = "block";
                document.querySelector("#eName").value = card.name;
                document.querySelector("#eDescript").value = card.description;
                document.querySelector("#eNewPrice").value = card.newPrice;
                document.querySelector("#eOldPrice").value = card.oldPrice;
                document.querySelector("#eSale").value = card.sale;
                document.querySelector("#eImage").value = card.image;
                eCard = card;
            }

        })

    });
};

function saveProduct() {
    localStorage.setItem("products", JSON.stringify(localcards));
}


renderCatalog();
