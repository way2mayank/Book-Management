import express from "express";
const router = express.Router();

import validation from "../validators/validation.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import roleMiddleware from "../middlewares/roleMiddleware.js";
import upload from "../middlewares/uploadMiddleware.js";

import {
  createBookValidation,
  updateBookValidation,
} from "../validators/bookValidation.js";

import {
  createBook,
  getAllBooks,
  getSingleBook,
  updateBook,
  deleteBook,
  restoreBook,
  getDeletedBooks,
} from "../controllers/bookController.js";

router.post(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN"),
  validation(createBookValidation),
  upload.single("coverImage"),
  createBook,
);

router.get("/", getAllBooks);

router.get(
  "/deleted",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getDeletedBooks
);

router.get("/:id", getSingleBook);

router.patch(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  upload.single("coverImage"),
  validation(updateBookValidation),
  updateBook,
);


router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  deleteBook
);


router.patch(
  "/:id/restore",
  authMiddleware,
  roleMiddleware("ADMIN"),
  restoreBook
);




export default router;
