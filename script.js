const library = [];

function Book(author, title, pages, read) {
    this.author = author;
    this.title = title;
    this.pages = pages;
    this.read = read;
    this.id = crypto.randomUUID();
}

function addBookToLibrary(name, title, pages, read) {
    let book = new Book(name, title, pages, read);
    library.push(book);
}