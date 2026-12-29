const library = [];
let bookContainer = document.querySelector('.book-container')
function Book(id, title,author,pages, read){
    if(!new.target){
        throw Error("You must use the new operator to call the constructor.")
    }
    this.id = id;
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.info = function(){
        console.log(`${title} by ${author}, ${pages} pages, ${read ? "have read" : "have not read yet"}`)
    }
}

function addBookToLibrary(newId, newTitle, newAuthor, newPages, newRead){
    const newBook = new Book(newId, newTitle, newAuthor, newPages, newRead);
    library.push(newBook);
}
addBookToLibrary(crypto.randomUUID(), "The Hobbit", "J.R.R Tolkien", 295, true);
library[0].info();
function displayBooks(array){
    array.forEach(book => {
        let displayedBook = document.createElement('div');
        displayedBook.classList.add('book');
        let title = document.createElement('h2');
        let author = document.createElement('h3');
        let pages = document.createElement('p');
        let status = document.createElement('p');
        title.textContent = book.title;
        author.textContent = book.author;
        pages.textContent = `Pages: ${book.pages}`;
        status.textContent = `${book.read ? 'have read' : `have not read`}`
        displayedBook.appendChild(title);
        displayedBook.appendChild(author);
        displayedBook.appendChild(pages);
        displayedBook.appendChild(status);
        bookContainer.appendChild(displayedBook);
    });
}
displayBooks(library);