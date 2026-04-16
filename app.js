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

console.log(myLibrary);

const container = document.querySelector(".container");

function display() {
  myLibrary.forEach((b) => {
    const card = document.createElement("div");
    card.className = "card";
    card.textContent = b.title;
    container.appendChild(card);
  });
}

display();
