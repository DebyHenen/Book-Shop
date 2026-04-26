'use strict'

const STORAGE_KEY = 'books'

var gBooks

_createBooks()
console.log(getBooks())

function getBooks() {
    return gBooks
}

function removeBook(bookId) {
    var idx = gBooks.findIndex(book => book.id === bookId)
    gBooks.splice(idx, 1)

    _saveBooks()
}

function updateBook(newPrice, newTitle, id) {
    var book = gBooks.find(book => book.id === id)
    book.price = +newPrice
    book.title = newTitle

    _saveBooks()
}

function addBook(title, price) {
    var book = { id: makeId(), title: title, price: price, imgUrl: 'img/default-book.png' }
    gBooks.push(book)

    _saveBooks()
}

function getBookById(bookId) {
    return gBooks.find(book => book.id === bookId)
}

function _createBook(title, price, imgUrl) {
    return {
        id: makeId(),
        title,
        price: +price,
        imgUrl
    }
}

function _createBooks() {
    gBooks = loadFromStorage(STORAGE_KEY)
    if (gBooks && gBooks.length > 0) return

    gBooks = [
        _createBook('The adventures of Lori Ipsi', 120, 'img/lori-ipsi.jpg'),
        _createBook('World Atlas', 300, 'img/atlas.jpg'),
        _createBook('Zorba the Greek', 87, 'img/zorba.jpg'),
    ]

    _saveBooks()
}

function _saveBooks() {
    saveToStorage(STORAGE_KEY, gBooks)
}