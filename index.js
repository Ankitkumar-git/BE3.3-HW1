const express = require("express")
const app = express()

const PORT = process.env.PORT || 3000

const books = [
    { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", year: 1925 },
    { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee", year: 1960 },
    { id: 3, title: "1984", author: "George Orwell", year: 1949 },
]

const todos = [
    { id: 1, title: "Water the plants", day: "Saturday" },
    { id: 2, title: "Go for a walk", day: "Sunday" },
]

// 1. Home route
app.get("/", (req, res) => {
    res.send("Hello, From Express Server.")
})

// 2. Delete a book by id
app.delete("/books/:id", (req, res) => {
    const index = books.findIndex((book) => book.id === Number(req.params.id))

    if (index === -1) {
        return res.status(404).json({ error: "Book not found" })
    }

    const [deletedBook] = books.splice(index, 1)
    res.json({ message: "Book deleted", book: deletedBook })
})

// 3. Get all books
app.get("/books", (req, res) => {
    res.json(books)
})

// 4. Delete a todo by id
app.delete("/todos/:id", (req, res) => {
    const index = todos.findIndex((todo) => todo.id === Number(req.params.id))

    if (index === -1) {
        return res.status(404).json({ error: "Todo does not exist" })
    }

    const [deletedTodo] = todos.splice(index, 1)
    res.json({ message: "Todo deleted", todo: deletedTodo })
})

// 5. Get all todos
app.get("/todos", (req, res) => {
    res.json(todos)
})

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})
