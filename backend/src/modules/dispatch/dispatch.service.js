import { prisma } from "../../config/database.js";
import { AppError } from "../../utils/AppError.js";

export const assignmentInclude = {
  order: { include: { business: true, events: { orderBy: { createdAt: "asc" } } } },
  rider: {
    include: {
      user: { select: { id: true, name: true, email: true, phone: true } },
    },
  },
  reconciliation: true,
};

export const listAssignments = async ({ active } = {}) => {
  const where =
    active === "true" ? { completedAt: null } : active === "false" ? { completedAt: { not: null } } : {};

  return prisma.assignment.findMany({
    where,
    include: assignmentInclude,
    orderBy: { assignedAt: "desc" },
  });
};

export const getAssignment = async (id) => {
  const assignment = await prisma.assignment.findUnique({
    where: { id },
    include: assignmentInclude,
  });
  if (!assignment) throw new AppError("Assignment not found", 404);
  return assignment;
};

export const assignOrder = async ({ orderId, riderId }) => {
  return prisma.$transaction(async (tx) => {
    const order = await tx.order.findUnique({
      where: { id: orderId },
      include: { assignment: true },
    });

    if (!order) throw new AppError("Order not found", 404);
    if (order.assignment) throw new AppError("Order is already assigned", 409);
    if (["DELIVERED", "CANCELLED"].includes(order.status)) {
      throw new AppError("This order can no longer be assigned", 400);
    }

    const rider = await tx.rider.findUnique({
      where: { id: riderId },
      include: { user: true },
    });

    if (!rider) throw new AppError("Rider not found", 404);
    if (!rider.user.isActive) throw new AppError("This rider is deactivated", 400);

    const assignment = await tx.assignment.create({
      data: { orderId, riderId },
      include: assignmentInclude,
    });

    await tx.order.update({ where: { id: orderId }, data: { status: "ASSIGNED" } });
    await tx.rider.update({ where: { id: riderId }, data: { isAvailable: false } });
    await tx.trackingEvent.create({
      data: {
        orderId,
        status: "ASSIGNED",
        note: `Assigned to rider ${rider.user.name}`,
      },
    });
    await tx.notification.create({
      data: {
        userId: rider.userId,
        title: "New delivery assigned",
        message: `Order ${order.reference} has been assigned to you.`,
      },
    });

    return assignment;
  });
};

export const unassignOrder = async (id) => {
  return prisma.$transaction(async (tx) => {
    const assignment = await tx.assignment.findUnique({
      where: { id },
      include: { order: true, rider: true },
    });

    if (!assignment) throw new AppError("Assignment not found", 404);

    await tx.assignment.delete({ where: { id } });
    await tx.order.update({
      where: { id: assignment.orderId },
      data: { status: "PENDING" },
    });
    await tx.rider.update({
      where: { id: assignment.riderId },
      data: { isAvailable: true },
    });
    await tx.trackingEvent.create({
      data: {
        orderId: assignment.orderId,
        status: "PENDING",
        note: "Assignment removed, order returned to pending",
      },
    });
    await tx.notification.create({
      data: {
        userId: assignment.rider.userId,
        title: "Delivery unassigned",
        message: `Order ${assignment.order.reference} has been removed from your queue.`,
      },
    });

    return { id };
  });
};

export const completeAssignment = async (id) => {
  return prisma.$transaction(async (tx) => {
    const assignment = await tx.assignment.findUnique({
      where: { id },
      include: { order: true, rider: true },
    });

    if (!assignment) throw new AppError("Assignment not found", 404);
    if (assignment.completedAt) throw new AppError("Assignment is already completed", 400);

    const updated = await tx.assignment.update({
      where: { id },
      data: { completedAt: new Date() },
      include: assignmentInclude,
    });

    await tx.order.update({
      where: { id: assignment.orderId },
      data: { status: "DELIVERED" },
    });
    await tx.rider.update({
      where: { id: assignment.riderId },
      data: { isAvailable: true },
    });
    await tx.trackingEvent.create({
      data: {
        orderId: assignment.orderId,
        status: "DELIVERED",
        note: "Delivery completed",
      },
    });

    return updated;
  });
};
