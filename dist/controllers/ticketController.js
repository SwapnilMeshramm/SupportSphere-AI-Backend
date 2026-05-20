"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDashboardStats = exports.updateTicketPriority = exports.updateTicketStatus = exports.assignTicket = exports.getTicketComments = exports.addComment = exports.deleteTicket = exports.updateTicket = exports.getTicketById = exports.getTickets = exports.createTicket = void 0;
const ticketService = __importStar(require("../services/ticketService"));
const responseHandler_1 = require("../utils/responseHandler");
const createTicket = async (req, res, next) => {
    try {
        const ticket = await ticketService.createTicket(req.user, req.body);
        (0, responseHandler_1.sendSuccess)(res, 201, "Ticket created successfully", { ticket });
    }
    catch (error) {
        next(error);
    }
};
exports.createTicket = createTicket;
const getTickets = async (req, res, next) => {
    try {
        const tickets = await ticketService.getTickets(req.user);
        (0, responseHandler_1.sendSuccess)(res, 200, "Tickets retrieved successfully", { tickets });
    }
    catch (error) {
        next(error);
    }
};
exports.getTickets = getTickets;
const getTicketById = async (req, res, next) => {
    try {
        const ticket = await ticketService.getTicketById(req.user, Number(req.params.id));
        (0, responseHandler_1.sendSuccess)(res, 200, "Ticket retrieved successfully", { ticket });
    }
    catch (error) {
        next(error);
    }
};
exports.getTicketById = getTicketById;
const updateTicket = async (req, res, next) => {
    try {
        const ticket = await ticketService.updateTicket(req.user, Number(req.params.id), req.body);
        (0, responseHandler_1.sendSuccess)(res, 200, "Ticket updated successfully", { ticket });
    }
    catch (error) {
        next(error);
    }
};
exports.updateTicket = updateTicket;
const deleteTicket = async (req, res, next) => {
    try {
        await ticketService.deleteTicket(req.user, Number(req.params.id));
        (0, responseHandler_1.sendSuccess)(res, 200, "Ticket deleted successfully");
    }
    catch (error) {
        next(error);
    }
};
exports.deleteTicket = deleteTicket;
const addComment = async (req, res, next) => {
    try {
        const comment = await ticketService.addComment(req.user, Number(req.params.id), req.body.content);
        (0, responseHandler_1.sendSuccess)(res, 201, "Comment added successfully", { comment });
    }
    catch (error) {
        next(error);
    }
};
exports.addComment = addComment;
const getTicketComments = async (req, res, next) => {
    try {
        const comments = await ticketService.getTicketComments(req.user, Number(req.params.id));
        (0, responseHandler_1.sendSuccess)(res, 200, "Comments retrieved successfully", { comments });
    }
    catch (error) {
        next(error);
    }
};
exports.getTicketComments = getTicketComments;
const assignTicket = async (req, res, next) => {
    try {
        const ticket = await ticketService.assignTicket(req.user, Number(req.params.id), req.body.assignedToId);
        (0, responseHandler_1.sendSuccess)(res, 200, "Ticket assignment updated", { ticket });
    }
    catch (error) {
        next(error);
    }
};
exports.assignTicket = assignTicket;
const updateTicketStatus = async (req, res, next) => {
    try {
        const ticket = await ticketService.updateTicketStatus(req.user, Number(req.params.id), req.body.status);
        (0, responseHandler_1.sendSuccess)(res, 200, "Ticket status updated", { ticket });
    }
    catch (error) {
        next(error);
    }
};
exports.updateTicketStatus = updateTicketStatus;
const updateTicketPriority = async (req, res, next) => {
    try {
        const ticket = await ticketService.updateTicketPriority(req.user, Number(req.params.id), req.body.priority);
        (0, responseHandler_1.sendSuccess)(res, 200, "Ticket priority updated", { ticket });
    }
    catch (error) {
        next(error);
    }
};
exports.updateTicketPriority = updateTicketPriority;
const getDashboardStats = async (req, res, next) => {
    try {
        const stats = await ticketService.getDashboardStats(req.user);
        (0, responseHandler_1.sendSuccess)(res, 200, "Dashboard stats retrieved successfully", { stats });
    }
    catch (error) {
        next(error);
    }
};
exports.getDashboardStats = getDashboardStats;
