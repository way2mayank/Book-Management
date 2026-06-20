import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    // 👤 who wrote review
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // 📚 which book reviewed
    book: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book",
      required: true,
    },

    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },

    comment: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

reviewSchema.index(
  { user: 1, book: 1 },
  { unique: true }
);

export default mongoose.model("Review", reviewSchema);