import express from "express";

const router = express.Router();
import ValidationMiddleware from "../validators/validation.js";

import upload from "../middlewares/uploadMiddleware.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import roleMiddleware from "../middlewares/roleMiddleware.js";
import { updateProfile , deleteAccount, userDashboard} from "../controllers/userController.js";


router.put(
  "/profile",
  authMiddleware,
  upload.single("profileImage"),
  updateProfile,
);


router.delete(
  "/delete/account",
  authMiddleware,
  deleteAccount
);


router.get(
  "/dashboard",
  authMiddleware,
  userDashboard
);

export default router;
