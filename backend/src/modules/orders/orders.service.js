import { prisma } from "../../config/database.js";
import { AppError } from "../../utils/AppError.js";

export const orderInclude = {
  business: true,
  events: { orderBy: { createdAt: "asc" } },
  assignment: {
    include: {
      rider: {
        include: {
          user: { select: { id: true, name: true, email: true, phone: true } },
        },
      },
      reconciliation: true,
    },
  },
};

export const generateReference = () =>
  `DF-${Date.now().toString(36).toUpperCase()}-${Math.random()
    .toString(36)
    .slice(2, 5)
    .toUpperCase()}`;

export const listOrders = async ({ page = 1, limit = 10, status, search = "" } = {}) => {
  const take = Math.min(Number(limit) || 10, 100);
  const skip = (Math.max(Number(page) || 1, 1) - 1) * take;

  const where = {
    ...(status && { status }),
    ...(search && {
      OR: [
        { reference: { contains: search, mode: "insensitive" } },
        { externalReference: { contains: search, mode: "insensitive" } },
        { customerName: { contains: search, mode: "insensitive" } },
        { customerPhone: { contains: search, mode: "insensitive" } },
        { pickupAddress: { contains: search, mode: "insensitive" } },
        { dropoffAddress: { contains: search, mode: "insensitive" } },
      ],
    }),
  };

  const [items, total] = await Promise.all([
    prisma.order.findMany({
      where,
      include: orderInclude,
      orderBy: { createdAt: "desc" },
      skip,
      take,
    }),
    prisma.order.count({ where }),
  ]);

  return {
    items,
    meta: { total, page: Number(page) || 1, limit: take, totalPages: Math.ceil(total / take) || 1 },
  };
};

export const getOrder = async (id) => {
  const order = await prisma.order.findUnique({ where: { id }, include: orderInclude });
  if (!order) throw new AppError("Order not found", 404);
  return order;
};

export const getOrderByReference = async (reference) => {
  const order = await prisma.order.findUnique({
    where: { reference },
    include: orderInclude,
  });
  if (!order) throw new AppError("Order not found", 404);
  return order;
};

export const createOrder = async (data) => {
  if (data.businessId) {
    const business = await prisma.business.findUnique({ where: { id: data.businessId } });
    if (!business) throw new AppError("Business not found", 404);
  }

  return prisma.order.create({
    data: {
      reference: generateReference(),
      businessId: data.businessId || null,
      customerName: data.customerName,
      customerPhone: data.customerPhone,
      pickupAddress: data.pickupAddress,
      dropoffAddress: data.dropoffAddress,
      amount: data.amount ?? 0,
      paymentMethod: data.paymentMethod || "CASH",
      notes: data.notes || null,
      events: { create: { status: "PENDING", note: "Order created" } },
    },
    include: orderInclude,
  });
};

export const updateOrder = async (id, data) => {
  const order = await getOrder(id);

  const payload = {
    ...(data.businessId !== undefined && { businessId: data.businessId || null }),
    ...(data.customerName !== undefined && { customerName: data.customerName }),
    ...(data.customerPhone !== undefined && { customerPhone: data.customerPhone }),
    ...(data.pickupAddress !== undefined && { pickupAddress: data.pickupAddress }),
    ...(data.dropoffAddress !== undefined && { dropoffAddress: data.dropoffAddress }),
    ...(data.amount !== undefined && { amount: data.amount }),
    ...(data.paymentMethod !== undefined && { paymentMethod: data.paymentMethod }),
    ...(data.status !== undefined && { status: data.status }),
    ...(data.notes !== undefined && { notes: data.notes || null }),
  };

  return prisma.$transaction(async (tx) => {
    const updated = await tx.order.update({
      where: { id },
      data: payload,
      include: orderInclude,
    });

    if (data.status && data.status !== order.status) {
      await tx.trackingEvent.create({
        data: {
          orderId: id,
          status: data.status,
          note: `Status changed from ${order.status} to ${data.status}`,
        },
      });
    }

    return updated;
  });
};

export const deleteOrder = async (id) => {
  await getOrder(id);
  await prisma.order.delete({ where: { id } });
};
