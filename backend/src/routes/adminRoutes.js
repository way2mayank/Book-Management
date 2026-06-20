import express from "express";

import authMiddleware from "../middlewares/authMiddleware.js";
import roleMiddleware from "../middlewares/roleMiddleware.js";
import { deleteAccount } from "../controllers/userController.js";

import {
  getAllUsers,
  blockUser,
  unblockUser,
  changeUserRole,
  getSingleUser,
  getDashboardStats,
} from "../controllers/adminController.js";

const router = express.Router();

router.get(
  "/users/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getSingleUser,
);

router.get("/users", authMiddleware, roleMiddleware("ADMIN"), getAllUsers);

router.delete(
  "/delete/account/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  deleteAccount,
);

router.patch(
  "/users/:id/block",
  authMiddleware,
  roleMiddleware("ADMIN"),
  blockUser,
);

router.patch(
  "/users/:id/unblock",
  authMiddleware,
  roleMiddleware("ADMIN"),
  unblockUser,
);

router.patch(
  "/users/:id/role",
  authMiddleware,
  roleMiddleware("ADMIN"),
  changeUserRole,
);

router.get(
  "/dashboard",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getDashboardStats,
);

export default router;
