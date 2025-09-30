const express = require("express");
const router = express.Router();
const Book = require("../models/book");

// Search books by title or author
router.get("/searchbooks", async (req, res) => {
  try {
    const query = req.query.q;
    if (!query) {
      return res.status(400).json({ message: "Query is required" });
    }

    const books = await Book.find({
      $or: [
        { title: { $regex: query, $options: "i" } },
        { author: { $regex: query, $options: "i" } },
      ],
    });

    res.status(200).json({
      status: "success",
      results: books.length,
      data: books,
    });
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

module.exports = router;
