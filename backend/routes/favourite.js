const router = require("express").Router();
const User = require("../models/user");
const { authenticateToken } = require("./userAuth");

// Add book to favourites
router.put("/add-book-to-favourite", authenticateToken, async (req, res) => {
    try {
        const { bookid, id } = req.body; // Use body for bookid and id instead of headers
        
        // Check if the user exists
        const userData = await User.findById(id);
        if (!userData) {
            return res.status(404).json({ message: "User not found" });
        }

        // Check if the book is already in the user's favourites
        const isBookFavourite = userData.favourites.includes(bookid);
        if (isBookFavourite) {
            return res.status(200).json({ message: "Book is already in favourites" });
        }

        // Add book to favourites
        await User.findByIdAndUpdate(id, { $push: { favourites: bookid } });
        return res.status(200).json({ message: "Book added to favourites" });
    } catch (error) {
        console.error(error);  // Log the error for debugging purposes
        res.status(500).json({ message: "Internal server error" });
    }
});

// Remove book from favourites
router.put("/remove-book-from-favourite", authenticateToken, async (req, res) => {
    try {
        const { bookid, id } = req.headers; // Use body for bookid and id instead of headers
        
        // Check if the user exists
        const userData = await User.findById(id);
        if (!userData) {
            return res.status(404).json({ message: "User not found" });
        }

        // Check if the book is in the user's favourites
        const isBookFavourite = userData.favourites.includes(bookid);
        if (!isBookFavourite) {
            return res.status(400).json({ message: "Book is not in favourites" });
        }

        // Remove book from favourites
        await User.findByIdAndUpdate(id, { $pull: { favourites: bookid } });
        return res.status(200).json({ message: "Book removed from favourites" });
    } catch (error) {
        console.error(error);  // Log the error for debugging purposes
        res.status(500).json({ message: "Internal server error" });
    }
});

// Get favourite books of a particular user
router.get("/get-favourites-books", authenticateToken, async (req, res) => {
    try {
        const { id } = req.headers;

        // Check if the user exists
        const userData = await User.findById(id).populate("favourites"); // Corrected populate usage
        if (!userData) {
            return res.status(404).json({ message: "User not found" });
        }

        const favouriteBooks = userData.favourites;
        return res.json({
            status: "Success",
            data: favouriteBooks,
        });
    } catch (error) {
        console.error(error);  // Log the error for debugging purposes
        return res.status(500).json({ message: "An error occurred" });
    }
});

module.exports = router;
