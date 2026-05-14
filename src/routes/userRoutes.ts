import express from "express";
import {
  changeUserRole,
  deleteUser,
  getAllUsers,
  getUserById,
  getUserNotifications,
  markNotificationRead,
  updateUser,
} from "../controllers/userController";
import { authMiddleware } from "../middleware/authMiddleware";
import { authorizeRoles } from "../middleware/roleMiddleware";

const router = express.Router();

router.use(authMiddleware);

router.get("/", authorizeRoles("Admin"), getAllUsers);
router.get("/:id", getUserById);
router.patch("/:id", updateUser);
router.delete("/:id", authorizeRoles("Admin"), deleteUser);
router.patch("/:id/role", authorizeRoles("Admin"), changeUserRole);
router.get("/:id/notifications", getUserNotifications);
router.patch("/:id/notifications/:notificationId/read", markNotificationRead);

export default router;
