import { prisma } from "../../config/database.js";
import { AppError } from "../../utils/AppError.js";
import { orderInclude } from "../orders/orders.service.js";

export const trackByReference = async (reference) => {
  const normalized = String(reference).trim().replace(/^[\\/]+/, "");
  const order = await prisma.order.findFirst({
    where: {
      OR: [{ reference: normalized }, { externalReference: normalized }],
    },
    include: orderInclude,
  });
  if (!order) throw new AppError("No delivery found for this reference", 404);
  return order;
};

export const getOrderEvents = async (orderId) => {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: orderInclude,
  });
  if (!order) throw new AppError("Order not found", 404);
  return order;
};

export const addEvent = async (orderId, { status, note }) => {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { assignment: { include: { rider: true } } },
  });
  if (!order) throw new AppError("Order not found", 404);

  return prisma.$transaction(async (tx) => {
    const event = await tx.trackingEvent.create({
      data: { orderId, status, note: note || null },
    });

    await tx.order.update({ where: { id: orderId }, data: { status } });

    if (status === "DELIVERED" && order.assignment) {
      await tx.assignment.update({
        where: { id: order.assignment.id },
        data: { completedAt: new Date() },
      });
      await tx.rider.update({
        where: { id: order.assignment.riderId },
        data: { isAvailable: true },
      });
    }

    return event;
  });
};

export const getAssignedOrderForRider = async (orderId, userId) => {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: orderInclude,
  });
  if (!order) throw new AppError("Order not found", 404);
  if (!order.assignment || order.assignment.rider.user.id !== userId) {
    throw new AppError("This delivery is not assigned to you", 403);
  }
  return order;
};
