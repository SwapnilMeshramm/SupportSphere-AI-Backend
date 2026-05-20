// Authentication Routes

import express from "express";
import {
  loginUser,
  logoutUser,
  registerUser,
  createAdmin,
} from "../controllers/authController";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);
router.post("/create-admin", createAdmin);

export default router;
