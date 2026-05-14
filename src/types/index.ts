import { Request } from "express";

export type Role = "Admin" | "SupportAgent" | "Customer";
export type TicketStatus = "Open" | "InProgress" | "Resolved" | "Closed";
export type TicketPriority = "Low" | "Medium" | "High" | "Urgent";
export type NotificationType = "TicketCreated" | "TicketAssigned" | "StatusChanged" | "NewReply" | "TicketUpdated" | "PriorityChanged";

export interface JwtPayload {
  userId: number;
  email: string;
  role: Role;
}

export interface RequestWithUser extends Request {
  user?: JwtPayload;
}
