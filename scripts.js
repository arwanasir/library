let myLibrary = [];
function Book(title,author, pages, read){
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = crypto.randomUUID();
}
Book.prototype.readst = function(){
   this.read = !this.read;
}

function addBookToLibrary(title,author,pages,read) {
    const newBook = new Book(title,author,pages,read);
    myLibrary.push(newBook);    
}
addBookToLibrary("Life","Mark Smith","100",false);
addBookToLibrary("Alone","Clarke Will","500",true);
addBookToLibrary("The Mighty","steve Tony","1000",true);
addBookToLibrary("Alone","Brown brad","150", false);
display();
function deleteBook(bookId){
    myLibrary = myLibrary.filter(book => book.id !== bookId);
    display();

}
function readStatus(bookId){
    const book = myLibrary.find(book =>book.id === bookId);
    book.readst();
    display();
}


function display(){
    const library = document.querySelector("#library");
     library.innerHTML = '';
        
    myLibrary.forEach(book => {
        const inner = document.createElement("div");
        const button = document.createElement("button");
        const status = document.createElement("button");
        inner.dataset.id = book.id;
        status.classList.add("status");
        button.classList.add("status")
        inner.classList.add("books");
        status.textContent = "read status";
        button.textContent = "delete";
        button.addEventListener("click", ()=>{
            deleteBook(book.id);
        });
        status.addEventListener("click",()=>{
            readStatus(book.id);
            
        })
        
        inner.innerHTML = `<h3>${book.title}</h3>
                            <p> Author: ${book.author}</p>
                            <p>Number of Pages: ${book.pages}</p>
                            <p> Read : ${book.read ? "Read ✅" : "Unread ❌"}</p>
                            <p> Id: ${book.id}</p>`;
        inner.appendChild(status);
        inner.appendChild(button);
        library.appendChild(inner);
        });    
}
const newbook = document.querySelector(".newbutton");
const forms = document.querySelector("#newbook");
const submit = document.querySelector("#submit");
forms.style.display = "none";
newbook.addEventListener("click",()=>{
    forms.style.display = "block";

});

submit.addEventListener("click", (event) =>{
    event.preventDefault();
    const title = document.getElementById("titles").value;
    const author = document.getElementById("authors").value;
    const pages = document.getElementById("page").value;
    const read = document.getElementById("reads").checked;
    addBookToLibrary(title,author,pages,read);
    display();
}

);
const close = document.getElementById("close");
close.addEventListener("click", ()=>{
    forms.style.display = "none";
})








