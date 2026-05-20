"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTicketComments = exports.getDashboardStats = exports.addComment = exports.updateTicketPriority = exports.updateTicketStatus = exports.assignTicket = exports.deleteTicket = exports.updateTicket = exports.getTicketById = exports.getTickets = exports.createTicket = void 0;
const db_1 = __importDefault(require("../config/db"));
const apiError_1 = require("../utils/apiError");
const checkTicketAccess = async (user, ticketId) => {
    const ticket = await db_1.default.ticket.findUnique({
        where: { id: ticketId },
        include: { createdBy: true, assignedTo: true },
    });
    if (!ticket) {
        throw new apiError_1.ApiError(404, "Ticket not found.");
    }
    if (user.role !== "Admin" &&
        user.role !== "SupportAgent" &&
        ticket.createdById !== user.userId &&
        ticket.assignedToId !== user.userId) {
        throw new apiError_1.ApiError(403, "You do not have permission to access this ticket.");
    }
    return ticket;
};
const createNotification = async (userId, ticketId, type, message) => {
    return db_1.default.notification.create({
        data: {
            userId,
            ticketId,
            type,
            message,
        },
    });
};
const createTicket = async (user, payload) => {
    const { title, description, priority = "Medium" } = payload;
    if (!title || !description) {
        throw new apiError_1.ApiError(400, "Title and description are required.");
    }
    const ticket = await db_1.default.ticket.create({
        data: {
            title,
            description,
            priority,
            status: "Open",
            createdBy: { connect: { id: user.userId } },
        },
    });
    await createNotification(user.userId, ticket.id, "TicketCreated", `Ticket '${ticket.title}' created successfully.`);
    return ticket;
};
exports.createTicket = createTicket;
const getTickets = async (user) => {
    if (user.role === "Admin" || user.role === "SupportAgent") {
        return db_1.default.ticket.findMany({
            include: {
                createdBy: true,
                assignedTo: true,
            },
            orderBy: { createdAt: "desc" },
        });
    }
    return db_1.default.ticket.findMany({
        where: { createdById: user.userId },
        include: {
            createdBy: true,
            assignedTo: true,
        },
        orderBy: { createdAt: "desc" },
    });
};
exports.getTickets = getTickets;
const getTicketById = async (user, ticketId) => {
    return checkTicketAccess(user, ticketId);
};
exports.getTicketById = getTicketById;
const updateTicket = async (user, ticketId, payload) => {
    const ticket = await checkTicketAccess(user, ticketId);
    if (user.role !== "Admin" &&
        user.role !== "SupportAgent" &&
        ticket.createdById !== user.userId) {
        throw new apiError_1.ApiError(403, "Only the ticket owner or support staff can update this ticket.");
    }
    if ((payload.status || payload.priority) && user.role === "Customer") {
        throw new apiError_1.ApiError(403, "Customers cannot update ticket status or priority through this endpoint. Use the dedicated status or priority routes.");
    }
    const updated = await db_1.default.ticket.update({
        where: { id: ticketId },
        data: {
            title: payload.title ?? ticket.title,
            description: payload.description ?? ticket.description,
            priority: payload.priority ?? ticket.priority,
            status: payload.status ?? ticket.status,
        },
        include: { createdBy: true, assignedTo: true },
    });
    await createNotification(ticket.createdById, ticket.id, "TicketUpdated", `Ticket '${updated.title}' was updated.`);
    return updated;
};
exports.updateTicket = updateTicket;
const deleteTicket = async (user, ticketId) => {
    const ticket = await db_1.default.ticket.findUnique({ where: { id: ticketId } });
    if (!ticket) {
        throw new apiError_1.ApiError(404, "Ticket not found.");
    }
    if (user.role !== "Admin" && ticket.createdById !== user.userId) {
        throw new apiError_1.ApiError(403, "You do not have permission to delete this ticket.");
    }
    await db_1.default.ticket.delete({ where: { id: ticketId } });
};
exports.deleteTicket = deleteTicket;
const assignTicket = async (user, ticketId, assignedToId) => {
    if (!["Admin", "SupportAgent"].includes(user.role)) {
        throw new apiError_1.ApiError(403, "Only admins and support agents can assign tickets.");
    }
    const ticket = await db_1.default.ticket.update({
        where: { id: ticketId },
        data: {
            assignedTo: { connect: { id: assignedToId } },
        },
        include: { createdBy: true, assignedTo: true },
    });
    await createNotification(assignedToId, ticket.id, "TicketAssigned", `You have been assigned to ticket '${ticket.title}'.`);
    return ticket;
};
exports.assignTicket = assignTicket;
const updateTicketStatus = async (user, ticketId, status) => {
    if (!["Admin", "SupportAgent"].includes(user.role)) {
        throw new apiError_1.ApiError(403, "Only admins and support agents can change ticket status.");
    }
    const ticket = await db_1.default.ticket.update({
        where: { id: ticketId },
        data: { status },
        include: { createdBy: true, assignedTo: true },
    });
    await createNotification(ticket.createdById, ticket.id, "StatusChanged", `Status updated to ${status} for ticket '${ticket.title}'.`);
    return ticket;
};
exports.updateTicketStatus = updateTicketStatus;
const updateTicketPriority = async (user, ticketId, priority) => {
    if (!["Admin", "SupportAgent"].includes(user.role)) {
        throw new apiError_1.ApiError(403, "Only admins and support agents can change ticket priority.");
    }
    const ticket = await db_1.default.ticket.update({
        where: { id: ticketId },
        data: { priority },
        include: { createdBy: true, assignedTo: true },
    });
    await createNotification(ticket.createdById, ticket.id, "PriorityChanged", `Priority changed to ${priority} for ticket '${ticket.title}'.`);
    return ticket;
};
exports.updateTicketPriority = updateTicketPriority;
const addComment = async (user, ticketId, content) => {
    const ticket = await checkTicketAccess(user, ticketId);
    if (!content) {
        throw new apiError_1.ApiError(400, "Comment content is required.");
    }
    const comment = await db_1.default.comment.create({
        data: {
            content,
            ticket: { connect: { id: ticketId } },
            author: { connect: { id: user.userId } },
        },
    });
    await createNotification(ticket.createdById, ticket.id, "NewReply", `New reply added to ticket '${ticket.title}'.`);
    if (ticket.assignedToId && ticket.assignedToId !== user.userId) {
        await createNotification(ticket.assignedToId, ticket.id, "NewReply", `A new reply was added to ticket '${ticket.title}'.`);
    }
    return comment;
};
exports.addComment = addComment;
const getDashboardStats = async (user) => {
    // Only admins and support agents can see dashboard stats
    if (!["Admin", "SupportAgent"].includes(user.role)) {
        throw new apiError_1.ApiError(403, "Access denied. Dashboard stats are only available to support staff.");
    }
    const [totalTickets, openTickets, resolvedToday, activeAgents] = await Promise.all([
        // Total tickets count
        db_1.default.ticket.count(),
        // Open tickets count
        db_1.default.ticket.count({
            where: { status: "Open" },
        }),
        // Resolved today count
        db_1.default.ticket.count({
            where: {
                status: "Resolved",
                updatedAt: {
                    gte: new Date(new Date().setHours(0, 0, 0, 0)), // Start of today
                },
            },
        }),
        // Active agents count (users with SupportAgent or Admin role)
        db_1.default.user.count({
            where: {
                role: {
                    in: ["SupportAgent", "Admin"],
                },
            },
        }),
    ]);
    return {
        totalTickets,
        openTickets,
        resolvedToday,
        activeAgents,
    };
};
exports.getDashboardStats = getDashboardStats;
const getTicketComments = async (user, ticketId) => {
    await checkTicketAccess(user, ticketId);
    return db_1.default.comment.findMany({
        where: { ticketId },
        include: {
            author: true,
        },
        orderBy: { createdAt: "asc" },
    });
};
exports.getTicketComments = getTicketComments;
