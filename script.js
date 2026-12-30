const library = [];
const colors = ['#2438C9', '#0F6B4F', '#F5C636', '#F3B6CE', '#F0694A'];
const addButton = document.getElementById('add-button');
const modal = document.querySelector('.modal');
const closeButton = document.querySelector('.close');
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
addBookToLibrary(crypto.randomUUID(), "1984", "George Orwell", 328, true);
addBookToLibrary(crypto.randomUUID(), "Dune", "Frank Herbert", 612, false);
addBookToLibrary(crypto.randomUUID(), "The Fellowship of the Ring", "J.R.R. Tolkien", 423, true);
addBookToLibrary(crypto.randomUUID(), "Crime and Punishment", "Fyodor Dostoevsky", 671, false);
addBookToLibrary(crypto.randomUUID(), "Atomic Habits", "James Clear", 320, true);
addBookToLibrary(crypto.randomUUID(), "The Martian", "Andy Weir", 369, false);
addBookToLibrary(crypto.randomUUID(), "Sapiens", "Yuval Noah Harari", 443, true);
addBookToLibrary(crypto.randomUUID(), "It", "Stephen King", 1138, false);
library[0].info();
function displayBooks(array){
    array.forEach(book => {
        const randomIndex = Math.floor(Math.random() * colors.length);
        let displayedBook = document.createElement('div');
        let bookContent = document.createElement('div');
        bookContent.style.backgroundColor = colors[randomIndex];
        bookContent.style.color = 'white';
        if(bookContent.style.backgroundColor === 'rgb(245, 198, 54)' || bookContent.style.backgroundColor === 'rgb(243, 182, 206)' || bookContent.style.backgroundColor === 'rgb(240, 105, 74)'){
            bookContent.style.color = 'black';
        }
        console.log(bookContent.style.backgroundColor);
        displayedBook.classList.add('book');
        bookContent.classList.add('book-content');
        let title = document.createElement('h2');
        let author = document.createElement('h3');
        let pages = document.createElement('p');
        let status = document.createElement('button');
        let deleteButton = document.createElement('button');
        status.classList.add('status-button');
        if(book.read){
            status.classList.toggle('dark-mode');
        }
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
        deleteButton.addEventListener('click', () =>{
            displayedBook.remove();
            const index = array.indexOf(book);
            if(index > -1){
                array.splice(index,1);
                
            }
        })
    });
}
addButton.addEventListener('click', () =>{
    modal.style.display = 'block';
})
closeButton.addEventListener('click', () =>{
    modal.style.display = "none";
})
window.addEventListener('click', (e) =>{
    if(e.target === modal){
        modal.style.display = 'none';
    }
})
displayBooks(library);