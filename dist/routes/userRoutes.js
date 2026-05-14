"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const userController_1 = require("../controllers/userController");
const authMiddleware_1 = require("../middleware/authMiddleware");
const roleMiddleware_1 = require("../middleware/roleMiddleware");
const router = express_1.default.Router();
router.use(authMiddleware_1.authMiddleware);
router.get("/", (0, roleMiddleware_1.authorizeRoles)("Admin"), userController_1.getAllUsers);
router.get("/:id", userController_1.getUserById);
router.patch("/:id", userController_1.updateUser);
router.delete("/:id", (0, roleMiddleware_1.authorizeRoles)("Admin"), userController_1.deleteUser);
router.patch("/:id/role", (0, roleMiddleware_1.authorizeRoles)("Admin"), userController_1.changeUserRole);
router.get("/:id/notifications", userController_1.getUserNotifications);
router.patch("/:id/notifications/:notificationId/read", userController_1.markNotificationRead);
exports.default = router;
