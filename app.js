let myLibrary = [];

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
  return newBook;
}

addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 310, true);
addBookToLibrary("1984", "George Orwell", 328, false);
addBookToLibrary("To Kill a Mockingbird", "Harper Lee", 281, true);
addBookToLibrary("Dune", "Frank Herbert", 412, false);
addBookToLibrary("Clean Code", "Robert C. Martin", 464, false);
addBookToLibrary("The Name of the Wind", "Patrick Rothfuss", 662, true);

const container = document.querySelector(".container");

function addBookCard(b) {
  const card = document.createElement("div");
  card.className = "card";
  container.appendChild(card);

  const title = document.createElement("p");
  title.className = "title";
  title.textContent = b.title;

  const div1 = document.createElement("div");
  const div2 = document.createElement("div");
  div2.className = "buttons";

  const author = document.createElement("p");
  author.className = "author";
  author.textContent = b.author;

  const pages = document.createElement("p");
  pages.className = "pages";
  pages.textContent = `${b.pages} pages`;

  const readBtn = document.createElement("button");

  function renderReadBtn(readBtn) {
    if (b.read) {
      readBtn.textContent = "Read";
    } else {
      readBtn.textContent = "Not Read";
    }
  }

  renderReadBtn(readBtn);

  readBtn.addEventListener("click", () => {
    b.read = !b.read;
    renderReadBtn(readBtn);
  });

  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove";
  removeBtn.addEventListener("click", () => {
    myLibrary = myLibrary.filter((book) => book.id !== b.id);
    card.remove();
  });

  div1.appendChild(author);
  div1.appendChild(pages);

  div2.appendChild(readBtn);
  div2.appendChild(removeBtn);

  card.appendChild(title);
  card.appendChild(div1);
  card.appendChild(div2);
}

function renderLibrary() {
  myLibrary.forEach((b) => {
    addBookCard(b);
  });
}

renderLibrary();

const addBtn = document.getElementById("add-book");
const form = document.getElementById("book-info");
const dialog = document.getElementById("dialog");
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

  const newBook = addBookToLibrary(title, author, pages, read);
  addBookCard(newBook);

  form.reset();
  dialog.close();
});
