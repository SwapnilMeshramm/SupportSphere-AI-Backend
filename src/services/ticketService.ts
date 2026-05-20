import prisma from "../config/db";
import { ApiError } from "../utils/apiError";
import {
  JwtPayload,
  TicketPriority,
  TicketStatus,
  NotificationType,
} from "../types";

interface TicketCreatePayload {
  title: string;
  description: string;
  priority?: TicketPriority;
}

interface TicketUpdatePayload {
  title?: string;
  description?: string;
  priority?: TicketPriority;
  status?: TicketStatus;
}

const checkTicketAccess = async (user: JwtPayload, ticketId: number) => {
  const ticket = await prisma.ticket.findUnique({
    where: { id: ticketId },
    include: { createdBy: true, assignedTo: true },
  });

  if (!ticket) {
    throw new ApiError(404, "Ticket not found.");
  }

  if (
    user.role !== "Admin" &&
    user.role !== "SupportAgent" &&
    ticket.createdById !== user.userId &&
    ticket.assignedToId !== user.userId
  ) {
    throw new ApiError(
      403,
      "You do not have permission to access this ticket.",
    );
  }

  return ticket;
};

const createNotification = async (
  userId: number,
  ticketId: number,
  type: NotificationType,
  message: string,
) => {
  return prisma.notification.create({
    data: {
      userId,
      ticketId,
      type,
      message,
    },
  });
};

export const createTicket = async (
  user: JwtPayload,
  payload: TicketCreatePayload,
) => {
  const { title, description, priority = "Medium" } = payload;

  if (!title || !description) {
    throw new ApiError(400, "Title and description are required.");
  }

  const ticket = await prisma.ticket.create({
    data: {
      title,
      description,
      priority,
      status: "Open",
      createdBy: { connect: { id: user.userId } },
    },
  });

  await createNotification(
    user.userId,
    ticket.id,
    "TicketCreated",
    `Ticket '${ticket.title}' created successfully.`,
  );

  return ticket;
};

export const getTickets = async (user: JwtPayload) => {
  if (user.role === "Admin" || user.role === "SupportAgent") {
    return prisma.ticket.findMany({
      include: {
        createdBy: true,
        assignedTo: true,
      },
      orderBy: { createdAt: "desc" },
    });
  }

  return prisma.ticket.findMany({
    where: { createdById: user.userId },
    include: {
      createdBy: true,
      assignedTo: true,
    },
    orderBy: { createdAt: "desc" },
  });
};

export const getTicketById = async (user: JwtPayload, ticketId: number) => {
  return checkTicketAccess(user, ticketId);
};

export const updateTicket = async (
  user: JwtPayload,
  ticketId: number,
  payload: TicketUpdatePayload,
) => {
  const ticket = await checkTicketAccess(user, ticketId);

  if (
    user.role !== "Admin" &&
    user.role !== "SupportAgent" &&
    ticket.createdById !== user.userId
  ) {
    throw new ApiError(
      403,
      "Only the ticket owner or support staff can update this ticket.",
    );
  }

  if ((payload.status || payload.priority) && user.role === "Customer") {
    throw new ApiError(
      403,
      "Customers cannot update ticket status or priority through this endpoint. Use the dedicated status or priority routes.",
    );
  }

  const updated = await prisma.ticket.update({
    where: { id: ticketId },
    data: {
      title: payload.title ?? ticket.title,
      description: payload.description ?? ticket.description,
      priority: payload.priority ?? ticket.priority,
      status: payload.status ?? ticket.status,
    },
    include: { createdBy: true, assignedTo: true },
  });

  await createNotification(
    ticket.createdById,
    ticket.id,
    "TicketUpdated",
    `Ticket '${updated.title}' was updated.`,
  );

  return updated;
};

export const deleteTicket = async (user: JwtPayload, ticketId: number) => {
  const ticket = await prisma.ticket.findUnique({ where: { id: ticketId } });

  if (!ticket) {
    throw new ApiError(404, "Ticket not found.");
  }

  if (user.role !== "Admin" && ticket.createdById !== user.userId) {
    throw new ApiError(
      403,
      "You do not have permission to delete this ticket.",
    );
  }

  await prisma.ticket.delete({ where: { id: ticketId } });
};

export const assignTicket = async (
  user: JwtPayload,
  ticketId: number,
  assignedToId: number,
) => {
  if (!["Admin", "SupportAgent"].includes(user.role)) {
    throw new ApiError(
      403,
      "Only admins and support agents can assign tickets.",
    );
  }

  const ticket = await prisma.ticket.update({
    where: { id: ticketId },
    data: {
      assignedTo: { connect: { id: assignedToId } },
    },
    include: { createdBy: true, assignedTo: true },
  });

  await createNotification(
    assignedToId,
    ticket.id,
    "TicketAssigned",
    `You have been assigned to ticket '${ticket.title}'.`,
  );

  return ticket;
};

export const updateTicketStatus = async (
  user: JwtPayload,
  ticketId: number,
  status: TicketStatus,
) => {
  if (!["Admin", "SupportAgent"].includes(user.role)) {
    throw new ApiError(
      403,
      "Only admins and support agents can change ticket status.",
    );
  }

  const ticket = await prisma.ticket.update({
    where: { id: ticketId },
    data: { status },
    include: { createdBy: true, assignedTo: true },
  });

  await createNotification(
    ticket.createdById,
    ticket.id,
    "StatusChanged",
    `Status updated to ${status} for ticket '${ticket.title}'.`,
  );

  return ticket;
};

export const updateTicketPriority = async (
  user: JwtPayload,
  ticketId: number,
  priority: TicketPriority,
) => {
  if (!["Admin", "SupportAgent"].includes(user.role)) {
    throw new ApiError(
      403,
      "Only admins and support agents can change ticket priority.",
    );
  }

  const ticket = await prisma.ticket.update({
    where: { id: ticketId },
    data: { priority },
    include: { createdBy: true, assignedTo: true },
  });

  await createNotification(
    ticket.createdById,
    ticket.id,
    "PriorityChanged",
    `Priority changed to ${priority} for ticket '${ticket.title}'.`,
  );

  return ticket;
};

export const addComment = async (
  user: JwtPayload,
  ticketId: number,
  content: string,
) => {
  const ticket = await checkTicketAccess(user, ticketId);

  if (!content) {
    throw new ApiError(400, "Comment content is required.");
  }

  const comment = await prisma.comment.create({
    data: {
      content,
      ticket: { connect: { id: ticketId } },
      author: { connect: { id: user.userId } },
    },
  });

  await createNotification(
    ticket.createdById,
    ticket.id,
    "NewReply",
    `New reply added to ticket '${ticket.title}'.`,
  );

  if (ticket.assignedToId && ticket.assignedToId !== user.userId) {
    await createNotification(
      ticket.assignedToId,
      ticket.id,
      "NewReply",
      `A new reply was added to ticket '${ticket.title}'.`,
    );
  }

  return comment;
};

export const getDashboardStats = async (user: JwtPayload) => {
  // Only admins and support agents can see dashboard stats
  if (!["Admin", "SupportAgent"].includes(user.role)) {
    throw new ApiError(
      403,
      "Access denied. Dashboard stats are only available to support staff.",
    );
  }

  const [totalTickets, openTickets, resolvedToday, activeAgents] =
    await Promise.all([
      // Total tickets count
      prisma.ticket.count(),

      // Open tickets count
      prisma.ticket.count({
        where: { status: "Open" },
      }),

      // Resolved today count
      prisma.ticket.count({
        where: {
          status: "Resolved",
          updatedAt: {
            gte: new Date(new Date().setHours(0, 0, 0, 0)), // Start of today
          },
        },
      }),

      // Active agents count (users with SupportAgent or Admin role)
      prisma.user.count({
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

export const getTicketComments = async (user: JwtPayload, ticketId: number) => {
  await checkTicketAccess(user, ticketId);

  return prisma.comment.findMany({
    where: { ticketId },
    include: {
      author: true,
    },
    orderBy: { createdAt: "asc" },
  });
};
