'use strict'

var gEditedId = null

function onInit() {
    renderBooks()
}

function renderBooks() {
    var books = getBooks()
    var elBooksTable = document.querySelector('.book-list')
    var strHtmls = books.map(book => ` 
<tr>
 <td>${book.title}</td>
                <td>$${book.price}</td>
                <td>
<div class="actions">
            <button onclick="onShowDetails('${book.id}')" class="btn read">Read</button>
            <button onclick="onUpdateBook('${book.id}')" class="btn update">Update</button>
            <button onclick="onRemoveBook('${book.id}')" class="btn delete">Delete</button>
          </div>
               </td>
            </tr>
`)

    elBooksTable.innerHTML = strHtmls.join('')

}

function onRemoveBook(bookId) {
    removeBook(bookId)
    renderBooks()
    showMsg('Book has been removed successfully!')
}

function onUpdateBook(bookId) {
    gEditedId = bookId
    var book = getBookById(bookId)

    var elModal = document.querySelector('.update-modal')
    document.querySelector('.update-modal h2').innerText = "Update Book"

    document.querySelector('.book-title').value = book.title
    document.querySelector('.book-price').value = book.price

    elModal.showModal()
}

function onSaveBook() {
    var elTitle = document.querySelector('.book-title')
    var elPrice = document.querySelector('.book-price')

    var newTitle = elTitle.value
    var newPrice = +elPrice.value

    if (!newTitle || newPrice === '') return
    if (gEditedId) {
        updateBook(newPrice, newTitle, gEditedId)
        showMsg('Book updated successfully!')
    } else {
        addBook(newTitle, newPrice)
        showMsg('Book added successfully!')
    }
    renderBooks()
}

function onAddBook() {
    gEditedId = null

    var elModal = document.querySelector('.update-modal')
    document.querySelector('.update-modal h2').innerText = "Add Book"

    document.querySelector('.book-title').value = ''
    document.querySelector('.book-price').value = ''

    elModal.showModal()
}

function onShowDetails(bookId) {
    var book = getBookById(bookId)

    var elDetailsModal = document.querySelector('.book-details-modal')
    var elH2Modal = document.querySelector('.book-details-modal h2')
    var elImgBook = document.querySelector('.modal-img-cover')
    var elBookInfo = document.querySelector('.book-details-modal p')
    var elPrice = document.querySelector('.modal-price')

    elH2Modal.innerText = book.title
    elImgBook.src = book.imgUrl
    elBookInfo.innerText = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'
    elPrice.innerText = `Price: $${book.price}`
    elDetailsModal.showModal()
}

function showMsg(txt) {
    var elMsg = document.querySelector('.msg')
    elMsg.innerText = txt
    elMsg.classList.add('show')
    setTimeout(() => {
        elMsg.classList.remove('show')
    }, 2000)
}

function onCloseModal() {
    var elModal = document.querySelector('.update-modal')
    elModal.close()
}