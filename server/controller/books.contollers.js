import Book from "../models/books.models.js";
import asyncHandler from "../utils/asyncHandler.js";

export const createBook = asyncHandler(async(req, res) =>{
    const {title, author, price, category, inStock} = req.body;

    if(!title.trim() || !title || !author || price === undefined){
        return res.status(400).json({
            success: false,
            message: "All fildes are required"
        })
    }

    const newBook = await Book.create({
        title,
        author,
        price,
        category,
        inStock
    })

    res.status(201).json({
        success: true,
        message: "Book created successfully",
        data: newBook
    })



})

export const updateBook = asyncHandler(async(req, res) =>{
    const{id} = req.params
    const book = await Book.findByIdAndUpdate(id, req.body, {new: true, runValidators: true})
    if(!book){
        return res.status(404).json({
            success: false,
            message: "Book not found"
        })
    }
    res.status(200).json({
        success: true,
        message: "Book Updated successfully",
        data: book,
    })
})

export const deleteBook = asyncHandler(async(req, res) =>{
    const {id} = req.params
    const book = await Book.findByIdAndDelete(id);

    if(!book){
        return res.status(404).json({
            success: false,
            message: "Book not found"
        })
    }
    res.status(200).json({
        success: true,
        message: "Book deleted successfully",
        data: book
    })
})



export const getBookById = asyncHandler(async(req, res) =>{
    const {id} = req.params
    const book =  await Book.find()
    if(!book){
        return res.status(404).json({
            success: false,
            message: "Failed to get books"
        })
    }
    res.status(200).json({
        success: true,
        message: "student found successfully"
    })
})


export const getBook = asyncHandler(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 5;
  const skip = (page - 1) * limit;

  const filter = {};

  if (req.query.category) {
    filter.category = req.query.category;
  }

  if (req.query.inStock !== undefined) {
    filter.inStock = req.query.inStock === "true";
  }

  if (req.query.search) {
    filter.title = new RegExp(req.query.search, "i");
  }

  const sortBy = req.query.sort || "-createdAt";

  const books = await Book.find(filter).sort(sortBy).skip(skip).limit(limit);
  const totalBooks = await Book.countDocuments(filter);

  res.status(200).json({
    success: true,
    message: "Books found successfully",
    data: books,
    pagination: {
      totalBooks,
      currentPage: page,
      totalPages: Math.ceil(totalBooks / limit),
      limit,
    },
  });
});