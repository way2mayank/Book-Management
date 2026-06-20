import mongoose from "mongoose";
import book from "../models/bookModel.js";
import Review from "../models/reviewModel.js";
import updateBookRating from "../utils/updateBookRating.js";

const createReview = async (req, res) => {
  try {
    const { bookId } = req.params;
    const { rating, comment } = req.body;

    if (!mongoose.Types.ObjectId.isValid(bookId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid book id",
      });
    }

    const Book = await book.findOne({
      _id: bookId,
      isDeleted: false,
    });

    if (!Book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    // Prevent duplicate review
    const existingReview = await Review.findOne({
      user: req.user.id,
      book: bookId,
    });

    if (existingReview) {
      return res.status(400).json({
        success: false,
        message: "You have already reviewed this book",
      });
    }

    const review = await Review.create({
      user: req.user.id,
      book: bookId,
      rating,
      comment,
    });

    await updateBookRating(bookId);

    return res.status(201).json({
      success: true,
      message: "Review added successfully",
      review,
    });
  } catch (error) {
    // Duplicate index protection
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "You have already reviewed this book",
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getBookReviews = async (req, res) => {
  try {
    const { bookId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(bookId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid book id",
      });
    }

    const Book = await book.findOne({
      _id: bookId,
      isDeleted: false,
    });

    if (!Book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    const reviews = await Review.find({
      book: bookId,
    })
      .populate("user", "name")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      totalReviews: reviews.length,
      avgRating: Book.avgRating,
      reviews,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const { rating, comment } = req.body;

    if (!mongoose.Types.ObjectId.isValid(reviewId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid review id",
      });
    }

    const review = await Review.findById(reviewId);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found",
      });
    }

    // Only review owner can update
    if (review.user.toString() !== req.user.id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    if (rating !== undefined) {
      review.rating = rating;
    }

    if (comment !== undefined) {
      review.comment = comment;
    }

    await review.save();

    await updateBookRating(review.book);

    return res.status(200).json({
      success: true,
      message: "Review updated successfully",
      review,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(reviewId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid review id",
      });
    }

    const review = await Review.findById(reviewId);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found",
      });
    }

    // Review owner OR admin can delete
    if (
      review.user.toString() !== req.user.id.toString() &&
      req.user.role !== "ADMIN"
    ) {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    const bookId = review.book;

    await review.deleteOne();

    await updateBookRating(bookId);

    return res.status(200).json({
      success: true,
      message: "Review deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export { createReview, getBookReviews, updateReview, deleteReview };
