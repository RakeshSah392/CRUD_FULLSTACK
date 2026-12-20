import "dotenv/config";
import connectDB from "../config/database.js";
import Book from "../models/books.models.js";

const seedBook = async () => {
  try {
    await connectDB();
    const response = await fetch(
      "https://openlibrary.org/subjects/programming.json?limit=20",
    );
    const data = await response.json();
    const category = ["tech", "science", "fiction", "other"];
    const formattedBook = data.works.map((item, index) => ({
      title: item.title,
      author: item.authors?.[0]?.name || "Unknown Author",
      price: 200 + (index % 5) * 100, // 200, 300, 400, 500, 600
      category: category[index % category.length],
      inStock: index % 4 !== 0, // mix of true & false
    }));

    await Book.deleteMany(); // clears old test data (optional, dev only!)
    await Book.insertMany(formattedBook);

    console.log(`seeded ${formattedBook.length} books from open library`)
    process.exit(0)

  } catch (error) {
    console.error("Failed to seed book data", error.message);
    process.exit(1);
  }
};

seedBook()