import express from "express";

const router = express.Router();
import ValidationMiddleware from "../validators/validation.js";

import {
  registerValidation,
  loginValidation,
  changePasswordValidation,
} from "../validators/authValidator.js";

import {
  registerUser,
  loginUser,
  changePassword,

  getMe,
  logoutUser,
} from "../controllers/authController.js";

import authMiddleware from "../middlewares/authMiddleware.js";
// import upload from "../middlewares/uploadMiddleware.js";
// import roleMiddleware from "../middlewares/roleMiddleware.js";


router.post(
  "/register",
  ValidationMiddleware(registerValidation),
  registerUser,
);

router.post("/login", ValidationMiddleware(loginValidation), loginUser);

router.put(
  "/change-password",
  authMiddleware,
  ValidationMiddleware(changePasswordValidation),
  changePassword,
);

// router.put(
//   "/user/profile",
//   authMiddleware,
//   upload.single("profileImage"),
//   updateProfile,
// );

router.get("/me", authMiddleware, getMe);

router.post("/logout", authMiddleware, logoutUser);


// Role based access control (RBAC) 

// router.get(
//   "/admin/users",
//   authMiddleware,
//   roleMiddleware("ADMIN"),
//   getAllUsers
// );


export default router;
