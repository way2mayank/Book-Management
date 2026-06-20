import book from "../models/bookModel.js";
import {
  uploadToCloudinary,
  deleteFromCloudinary,
} from "../utils/cloudinaryUpload.js";
import mongoose from "mongoose";

const createBook = async (req, res) => {
  try {
    const {
      title,
      author,
      description,
      category,
      isbn,
      totalCopies,
      availableCopies,
    } = req.body;

    // Check duplicate title
    const existingBook = await book.findOne({
      title,
      isDeleted: false,
    });

    if (existingBook) {
      return res.status(409).json({
        success: false,
        message: "Book already exists",
      });
    }

    let coverImage = {
      publicId: "",
      url: "",
    };

    if (req.file) {
      coverImage = await uploadToCloudinary(req.file.path, "book-covers");
    }

    const Book = await book.create({
      title,
      author,
      description,
      category,
      isbn,
      totalCopies,
      availableCopies: availableCopies || totalCopies,
      coverImage,
      createdBy: req.user.id,
    });

    return res.status(201).json({
      success: true,
      message: "Book created successfully",
      Book,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getAllBooks = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const search = req.query.search || "";
    const category = req.query.category || "";
    const sort = req.query.sort || "newest";

    const filter = {
      isDeleted: false,
    };

    if (search) {
      filter.title = {
        $regex: search,
        $options: "i",
      };
    }

    if (category) {
      filter.category = category;
    }

    const sortOption = sort === "oldest" ? { createdAt: 1 } : { createdAt: -1 };

    const Books = await book
      .find(filter)
      .populate("createdBy", "name email")
      .sort(sortOption)
      .skip(skip)
      .limit(limit);

    const totalBooks = await book.countDocuments(filter);

    return res.status(200).json({
      success: true,
      currentPage: page,
      totalPages: Math.ceil(totalBooks / limit),
      totalBooks,
      Books,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getSingleBook = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid book id",
      });
    }

    const Book = await book
      .findOne({
        _id: id,
        isDeleted: false,
      })
      .populate("createdBy", "name email");

    if (!Book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    return res.status(200).json({
      success: true,
      Book,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateBook = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid book id",
      });
    }

    const Book = await book.findOne({
      _id: id,
      isDeleted: false,
    });

    if (!Book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    const {
      title,
      author,
      description,
      category,
      isbn,
      totalCopies,
      availableCopies,
    } = req.body;

    // Update image if provided
    if (req.file) {
      if (Book.coverImage?.publicId) {
        await deleteFromCloudinary(Book.coverImage.publicId);
      }

      const uploadedImage = await uploadToCloudinary(
        req.file.path,
        "book-covers",
      );

      Book.coverImage = uploadedImage;
    }

    if (title !== undefined) Book.title = title;
    if (author !== undefined) Book.author = author;
    if (description !== undefined) Book.description = description;
    if (category !== undefined) Book.category = category;
    if (isbn !== undefined) Book.isbn = isbn;
    if (totalCopies !== undefined) Book.totalCopies = totalCopies;
    if (availableCopies !== undefined) Book.availableCopies = availableCopies;

    await Book.save();

    return res.status(200).json({
      success: true,
      message: "Book updated successfully",
      Book,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid book id",
      });
    }

    const Book = await book.findOne({
      _id: id,
      isDeleted: false,
    });

    if (!Book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    Book.isDeleted = true;
    Book.deletedAt = new Date();

    await Book.save();

    return res.status(200).json({
      success: true,
      message: "Book deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const restoreBook = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid book id",
      });
    }

    const Book = await book.findOne({
      _id: id,
      isDeleted: true,
    });

    if (!Book) {
      return res.status(404).json({
        success: false,
        message: "Deleted book not found",
      });
    }

    Book.isDeleted = false;
    Book.deletedAt = null;

    await Book.save();

    return res.status(200).json({
      success: true,
      message: "Book restored successfully",
      Book,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



const getDeletedBooks = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const skip = (page - 1) * limit;

    const books = await Book.find({
      isDeleted: true,
    })
      .populate("createdBy", "name email")
      .sort({ deletedAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalBooks = await Book.countDocuments({
      isDeleted: true,
    });

    return res.status(200).json({
      success: true,
      currentPage: page,
      totalPages: Math.ceil(totalBooks / limit),
      totalBooks,
      books,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export {
  createBook,
  getAllBooks,
  getSingleBook,
  updateBook,
  deleteBook,
  restoreBook,
  getDeletedBooks,
};
