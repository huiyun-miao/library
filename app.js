const myLibrary = [];

function Book(title, author, pages, read) {
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
  this.id = crypto.randomUUID();
  this.info = function () {
    return `${title} by ${author}, ${pages} pages, ${read ? "read already" : "not read yet"}`;
  };
}

function addBookToLibrary(title, author, pages, read) {
  const newBook = new Book(title, author, pages, read);
  myLibrary.push(newBook);
}

addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 310, true);
addBookToLibrary("1984", "George Orwell", 328, false);
addBookToLibrary("To Kill a Mockingbird", "Harper Lee", 281, true);
addBookToLibrary("Dune", "Frank Herbert", 412, false);
addBookToLibrary("Clean Code", "Robert C. Martin", 464, false);
addBookToLibrary("The Name of the Wind", "Patrick Rothfuss", 662, true);

const container = document.querySelector(".container");

function display() {
  container.textContent = "";

  myLibrary.forEach((b) => {
    const card = document.createElement("div");
    card.className = "card";
    container.appendChild(card);

    const title = document.createElement("p");
    title.className = "title";
    title.textContent = b.title;

    const div = document.createElement("div");

    const author = document.createElement("p");
    author.className = "author";
    author.textContent = b.author;

    const pages = document.createElement("p");
    pages.className = "pages";
    pages.textContent = `${b.pages} pages`;

    const read = document.createElement("button");
    if (b.read) {
      read.className = "read";
      read.textContent = "Read";
    } else {
      read.className = "not-read";
      read.textContent = "Not Read";
    }

    div.appendChild(author);
    div.appendChild(pages);
    card.appendChild(title);
    card.appendChild(div);
    card.appendChild(read);
  });
}

display();

const addBtn = document.getElementById("add-book");
const form = document.getElementById("book-info");
const cancelBtn = document.getElementById("cancelBtn");
const submitBtn = document.getElementById("submitBtn");

addBtn.addEventListener("click", () => {
  dialog.showModal();
});

cancelBtn.addEventListener("click", () => {
  form.reset();
  dialog.close();
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = new FormData(form);
  const title = formData.get("title");
  const author = formData.get("author");
  const pages = formData.get("pages");
  const read = formData.get("read") === "yes";

  addBookToLibrary(title, author, pages, read);
  display();

  form.reset();
  dialog.close();
});
