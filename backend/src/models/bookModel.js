import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    author: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    category: {
      type: String,
      default: "General",
    },

    isbn: {
      type: String,
      unique: true,
      sparse: true,
    },

    totalCopies: {
      type: Number,
      default: 1,
    },

    availableCopies: {
      type: Number,
      default: 1,
    },

    coverImage: {
      publicId: String,
      url: String,
    },

    avgRating: {
      type: Number,
      default: 0,
    },

    totalRatings: {
      type: Number,
      default: 0,
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },

    deletedAt: {
      type: Date,
      default: null,
    },

    // 👑 WHO CREATED BOOK (ADMIN)
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("Book", bookSchema);
