const myLibrary = [];

function Book(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

Book.prototype.toggleRead = function () {
    this.read = !this.read;
};

function addBookToLibrary(title, author, pages, read) {
    const book = new Book(title, author, pages, read);

    myLibrary.push(book);

    displayBooks();
}

function displayBooks() {

    const bookContainer = document.getElementById("book-container");

    bookContainer.innerHTML = "";

    if (myLibrary.length === 0) {
        const message = document.createElement("p");

        message.classList.add("empty-message");
        message.textContent = "Your library is empty. Add a new book!";

        bookContainer.appendChild(message);

        return;
    }

    myLibrary.forEach(function (book) {

        const bookCard = document.createElement("div");

        bookCard.classList.add("book-card");

        bookCard.dataset.id = book.id;

        const title = document.createElement("h3");
        title.textContent = book.title;

        const author = document.createElement("p");
        author.textContent = "Author: " + book.author;

        const pages = document.createElement("p");
        pages.textContent = "Pages: " + book.pages;

        const readStatus = document.createElement("p");

        readStatus.classList.add("read-status");

        if (book.read) {
            readStatus.textContent = "Read";
            readStatus.classList.add("read");
        } else {
            readStatus.textContent = "Not Read";
            readStatus.classList.add("not-read");
        }

        const bookActions = document.createElement("div");

        bookActions.classList.add("book-actions");

        const toggleButton = document.createElement("button");

        toggleButton.textContent = book.read
            ? "Mark as Unread"
            : "Mark as Read";

        toggleButton.classList.add("toggle-read");

        const removeButton = document.createElement("button");

        removeButton.textContent = "Remove";
        removeButton.classList.add("remove-book");

        bookActions.appendChild(toggleButton);
        bookActions.appendChild(removeButton);

        bookCard.appendChild(title);
        bookCard.appendChild(author);
        bookCard.appendChild(pages);
        bookCard.appendChild(readStatus);
        bookCard.appendChild(bookActions);
        bookContainer.appendChild(bookCard);

    });

}

const newBookButton = document.getElementById("new-book-btn");

const bookDialog = document.getElementById("book-dialog");

const bookForm = document.getElementById("book-form");

const cancelButton = document.getElementById("cancel-btn");

const bookContainer = document.getElementById("book-container");

newBookButton.addEventListener("click", function () {
    bookDialog.showModal();
});

cancelButton.addEventListener("click", function () {
    bookDialog.close();
    bookForm.reset();
});

bookForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const title = document.getElementById("title").value.trim();

    const author = document.getElementById("author").value.trim();

    const pages = Number(document.getElementById("pages").value);

    const read = document.getElementById("read").checked;

    addBookToLibrary(title, author, pages, read);

    bookForm.reset();

    bookDialog.close();

});

bookContainer.addEventListener("click", function (event) {

    const button = event.target.closest("button");

    if (!button) {
        return;
    }

    const bookCard = button.closest(".book-card");

    if (!bookCard) {
        return;
    }

    const bookId = bookCard.dataset.id;

    const bookIndex = myLibrary.findIndex(function (book) {
        return book.id === bookId;
    });

    if (bookIndex === -1) {
        return;
    }

    if (button.classList.contains("remove-book")) {

        myLibrary.splice(bookIndex, 1);

        displayBooks();

    } else if (button.classList.contains("toggle-read")) {

        myLibrary[bookIndex].toggleRead();

        displayBooks();

    }

});

addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 310, true);

addBookToLibrary("Atomic Habits", "James Clear", 320, false);

addBookToLibrary("Rich Dad Poor Dad", "Robert Kiyosaki", 336, true);
