import { NextFunction, Request, Response } from "express";
import * as ticketService from "../services/ticketService";
import { sendSuccess } from "../utils/responseHandler";
import { RequestWithUser } from "../types";

export const createTicket = async (
  req: RequestWithUser,
  res: Response,
  next: NextFunction,
) => {
  try {
    const ticket = await ticketService.createTicket(req.user!, req.body);
    sendSuccess(res, 201, "Ticket created successfully", { ticket });
  } catch (error) {
    next(error);
  }
};

export const getTickets = async (
  req: RequestWithUser,
  res: Response,
  next: NextFunction,
) => {
  try {
    const tickets = await ticketService.getTickets(req.user!);
    sendSuccess(res, 200, "Tickets retrieved successfully", { tickets });
  } catch (error) {
    next(error);
  }
};

export const getTicketById = async (
  req: RequestWithUser,
  res: Response,
  next: NextFunction,
) => {
  try {
    const ticket = await ticketService.getTicketById(
      req.user!,
      Number(req.params.id),
    );
    sendSuccess(res, 200, "Ticket retrieved successfully", { ticket });
  } catch (error) {
    next(error);
  }
};

export const updateTicket = async (
  req: RequestWithUser,
  res: Response,
  next: NextFunction,
) => {
  try {
    const ticket = await ticketService.updateTicket(
      req.user!,
      Number(req.params.id),
      req.body,
    );
    sendSuccess(res, 200, "Ticket updated successfully", { ticket });
  } catch (error) {
    next(error);
  }
};

export const deleteTicket = async (
  req: RequestWithUser,
  res: Response,
  next: NextFunction,
) => {
  try {
    await ticketService.deleteTicket(req.user!, Number(req.params.id));
    sendSuccess(res, 200, "Ticket deleted successfully");
  } catch (error) {
    next(error);
  }
};

export const addComment = async (
  req: RequestWithUser,
  res: Response,
  next: NextFunction,
) => {
  try {
    const comment = await ticketService.addComment(
      req.user!,
      Number(req.params.id),
      req.body.content,
    );
    sendSuccess(res, 201, "Comment added successfully", { comment });
  } catch (error) {
    next(error);
  }
};

export const getTicketComments = async (
  req: RequestWithUser,
  res: Response,
  next: NextFunction,
) => {
  try {
    const comments = await ticketService.getTicketComments(
      req.user!,
      Number(req.params.id),
    );
    sendSuccess(res, 200, "Comments retrieved successfully", { comments });
  } catch (error) {
    next(error);
  }
};

export const assignTicket = async (
  req: RequestWithUser,
  res: Response,
  next: NextFunction,
) => {
  try {
    const ticket = await ticketService.assignTicket(
      req.user!,
      Number(req.params.id),
      req.body.assignedToId,
    );
    sendSuccess(res, 200, "Ticket assignment updated", { ticket });
  } catch (error) {
    next(error);
  }
};

export const updateTicketStatus = async (
  req: RequestWithUser,
  res: Response,
  next: NextFunction,
) => {
  try {
    const ticket = await ticketService.updateTicketStatus(
      req.user!,
      Number(req.params.id),
      req.body.status,
    );
    sendSuccess(res, 200, "Ticket status updated", { ticket });
  } catch (error) {
    next(error);
  }
};

export const updateTicketPriority = async (
  req: RequestWithUser,
  res: Response,
  next: NextFunction,
) => {
  try {
    const ticket = await ticketService.updateTicketPriority(
      req.user!,
      Number(req.params.id),
      req.body.priority,
    );
    sendSuccess(res, 200, "Ticket priority updated", { ticket });
  } catch (error) {
    next(error);
  }
};

export const getDashboardStats = async (
  req: RequestWithUser,
  res: Response,
  next: NextFunction,
) => {
  try {
    const stats = await ticketService.getDashboardStats(req.user!);
    sendSuccess(res, 200, "Dashboard stats retrieved successfully", { stats });
  } catch (error) {
    next(error);
  }
};
