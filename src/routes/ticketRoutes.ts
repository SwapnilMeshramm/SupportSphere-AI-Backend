import express from "express";
import {
  addComment,
  assignTicket,
  createTicket,
  deleteTicket,
  getDashboardStats,
  getTicketById,
  getTicketComments,
  getTickets,
  updateTicket,
  updateTicketPriority,
  updateTicketStatus,
} from "../controllers/ticketController";
import { authMiddleware } from "../middleware/authMiddleware";
import { authorizeRoles } from "../middleware/roleMiddleware";

const router = express.Router();

router.use(authMiddleware);

router.get(
  "/stats",
  authorizeRoles("Admin", "SupportAgent"),
  getDashboardStats,
);
router.post(
  "/",
  authorizeRoles("Customer", "SupportAgent", "Admin"),
  createTicket,
);
router.get("/", getTickets);
router.get("/:id", getTicketById);
router.patch("/:id", updateTicket);
router.delete("/:id", deleteTicket);
router.post("/:id/comments", addComment);
router.get("/:id/comments", getTicketComments);
router.patch(
  "/:id/assign",
  authorizeRoles("Admin", "SupportAgent"),
  assignTicket,
);
router.patch(
  "/:id/status",
  authorizeRoles("Admin", "SupportAgent"),
  updateTicketStatus,
);
router.patch(
  "/:id/priority",
  authorizeRoles("Admin", "SupportAgent"),
  updateTicketPriority,
);

export default router;
