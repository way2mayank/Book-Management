import express from "express";

import authMiddleware from "../middlewares/authMiddleware.js";
import validation from "../validators/validation.js";

import { createReview , getBookReviews, updateReview, deleteReview} from "../controllers/reviewController.js";

import {
  createReviewValidation,
    updateReviewValidation,
} from "../validators/reviewValidation.js";

const router = express.Router();

router.post(
  "/:bookId",
  authMiddleware,
  validation(createReviewValidation),
  createReview
);

router.get(
  "/book/:bookId",
  getBookReviews
);

router.patch(
  "/:reviewId",
  authMiddleware,
  validation(updateReviewValidation),
  updateReview
);

router.delete(
  "/:reviewId",
  authMiddleware,
  deleteReview
);

export default router;