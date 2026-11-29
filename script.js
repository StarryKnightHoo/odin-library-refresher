let library = [];
const cards = document.querySelector(".cards")
const newBookButton = document.querySelector(".new-book")
const submitBookButton = document.querySelector(".submit-book");
const form = document.getElementById("form");
const formNode = document.querySelector(".new-book-button");

function Book(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = crypto.randomUUID();
}

function addBookToLibrary(title, author, pages, read, library) {
    let book = new Book(title, author, pages, read);
    library.push(book);
}

function displayLibrary(library) {
    deleteLibrary();
    library.forEach(book => {
        let cardDiv = document.createElement("div");
        cardDiv.classList.add("card");
        let authorTitleDiv = document.createElement("div");

        let authorDiv = document.createElement("div");
        let titleDiv = document.createElement("div");

        let pagesStatusDiv = document.createElement("div");
        let pagesDiv = document.createElement("div");
        let statusDiv = document.createElement("div");
        let buttons = document.createElement("div");
        buttons.classList.add("delete-button");
        let deleteButton = document.createElement("button");
        deleteButton.classList.add("delete");
        let changeButton = document.createElement("button");
        changeButton.classList.add("status");

        titleDiv.textContent = book.title;
        authorDiv.textContent = book.author;
        pagesDiv.textContent = book.pages;
        statusDiv.textContent = book.read;
        deleteButton.textContent = "Delete";
        changeButton.textContent = "Change";

        cards.appendChild(cardDiv);
        cardDiv.appendChild(authorTitleDiv);
        authorTitleDiv.appendChild(titleDiv);
        authorTitleDiv.appendChild(authorDiv);
        cardDiv.appendChild(pagesStatusDiv);
        pagesStatusDiv.appendChild(pagesDiv);
        pagesStatusDiv.appendChild(statusDiv);
        cardDiv.appendChild(buttons);
        buttons.appendChild(deleteButton);
        buttons.appendChild(changeButton);

        deleteButton.addEventListener("click", () => {
            removeFromLibrary(book.title);
            cardDiv.remove();
        });

        changeButton.addEventListener("click", () => {
            if (book.read === false) {
                book.read = true;
                statusDiv.textContent = "true";
            } else if (book.read === true) {
                book.read = false;
                statusDiv.textContent = "false";
            };
        });
    });
};

function deleteLibrary() {
    let books = document.querySelectorAll(".card");
    books.forEach(book => {
        book.remove();
    })
}

function removeFromLibrary(bookToRemove) {
    library = library.filter(book => book.title !== bookToRemove);
}

newBookButton.addEventListener("click", () => {
    formNode.classList.toggle("hide");
})


form.addEventListener("submit", (event) => {
    event.preventDefault();
    let titleInput = document.querySelector(".title-input").value;
    let authorInput = document.querySelector(".author-input").value;
    let pagesInput = document.querySelector(".pages-input").value;
    let statusInput = document.querySelector(".status-input").checked;

    addBookToLibrary(titleInput, authorInput, pagesInput, statusInput, library);
    displayLibrary(library);
    form.reset();
})
