import Review from "../models/reviewModel.js";
import book from "../models/bookModel.js";

const updateBookRating = async (bookId) => {
  const reviews = await Review.find({
    book: bookId,
  });

  let avgRating = 0;

  if (reviews.length > 0) {
    const total = reviews.reduce(
      (sum, review) => sum + review.rating,
      0
    );

    avgRating = total / reviews.length;
  }

  await book.findByIdAndUpdate(bookId, {
    avgRating,
    totalRatings: reviews.length,
  });
};

export default updateBookRating;