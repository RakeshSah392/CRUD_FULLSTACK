import express from "express"
import {createBook, updateBook, deleteBook, getBook, getBookById } from "../controller/books.contollers.js"

const router = express.Router()

router.post("/", createBook)
router.get("/", getBook)
router.delete("/:id", deleteBook)
router.patch("/:id", updateBook)
router.get("/:id", getBookById)

export default router;
