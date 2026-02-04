const newBookBtn = document.getElementById("newBookBtn");
const formContainer = document.getElementById("form-container");
const form = document.querySelector("form");
const library = document.getElementById("library");


/* Press New Book --> show form */
newBookBtn.addEventListener("click", () => {
    if (formContainer.style.display === "none") {
        formContainer.style.display = "block";
        newBookBtn.style.display = "none";
        library.style.display = "none";
    } else {
        formContainer.style.display = "none";
    }        
})

const myLibrary = [];
class Book {
    constructor(title, author, pages, isRead) {
        this.id = crypto.randomUUID();
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.isRead = isRead;
    } 

    toggleRead() {
        this.isRead = !this.isRead;
    }
}


function addBookToLibrary(title, author, pages, isRead) {
    const newBook = new Book(title, author, pages, isRead);
    myLibrary.push(newBook);
}

/* Add a div displaying book  */
function displayBook(arr) {
    library.innerHTML = "";

    for (let i = 0; i < arr.length; i++) {
        const book = arr[i];

        const div = document.createElement("div");
        div.className = "book-info";

        const titleText = document.createElement("p");
        titleText.textContent =   `Title: ${book.title}`;
        div.appendChild(titleText);

        const authorText = document.createElement("p");
        authorText.textContent = `Author: ${book.author}`;
        div.append(authorText);

        library.appendChild(div)

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.className = "remove-btn";
        div.append(removeBtn);

        removeBtn.addEventListener("click", () => {
            const index = myLibrary.findIndex(b => b.id === book.id);
            myLibrary.splice(index, 1);
            displayBook(myLibrary);
        });

        const readButton = document.createElement("button");
        readButton.textContent = book.isRead ? "Mark as Unread" : "Mark as Read";
        readButton.className = "read-btn";
        div.append(readButton);


        readButton.addEventListener("click", () => {
            book.toggleRead();
            displayBook(arr);
        }
        )
    };
}

/* Submit new book */
form.addEventListener("submit", function(event) {
    event.preventDefault();


    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const pages = form.querySelector("#pages").value;
    const isRead = form.querySelector("#read").checked;

    const newBook = new Book(title, author, pages, isRead);
    myLibrary.push(newBook);

    displayBook(myLibrary);

    form.reset();
    formContainer.style.display = "none";
    newBookBtn.style.display = "block";
    library.style.display = "flex";

})