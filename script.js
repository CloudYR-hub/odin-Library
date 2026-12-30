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
addBookToLibrary(crypto.randomUUID(), "The Hobbit", "J.R.R Tolkien", 295, false);
library[0].info();
function displayBooks(array){
    array.forEach(book => {
        let displayedBook = document.createElement('div');
        let bookContent = document.createElement('div');
        displayedBook.classList.add('book');
        bookContent.classList.add('book-content');
        let title = document.createElement('h2');
        let author = document.createElement('h3');
        let pages = document.createElement('p');
        let status = document.createElement('button');
        let deleteButton = document.createElement('button');
        status.classList.add('status-button');
        deleteButton.classList.add('delete-button')
        title.textContent = book.title;
        author.textContent = book.author;
        pages.textContent = `Pages: ${book.pages}`;
        status.textContent = `${book.read ? 'have read' : `have not read`}`
        deleteButton.textContent = "x";
        bookContent.appendChild(title);
        bookContent.appendChild(author);
        bookContent.appendChild(pages);
        displayedBook.appendChild(bookContent);
        displayedBook.appendChild(status);
        displayedBook.appendChild(deleteButton);
        bookContainer.appendChild(displayedBook);
        status.addEventListener('click', () =>{
            book.read = !book.read;
            status.classList.toggle('dark-mode');
            status.textContent = `${book.read ? 'have read' : `have not read`}`;
        })
    });
}
displayBooks(library);