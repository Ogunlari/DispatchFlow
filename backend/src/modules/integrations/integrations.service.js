import { prisma } from "../../config/database.js";
import { AppError } from "../../utils/AppError.js";
import { generateReference, orderInclude } from "../orders/orders.service.js";

export const findExternalOrder = async (externalReference) => {
  const normalized = String(externalReference).trim().replace(/^[\\/]+/, "");
  const order = await prisma.order.findUnique({
    where: { externalReference: normalized },
    include: orderInclude,
  });
  if (!order) throw new AppError("No imported order found for this reference", 404);
  return order;
};

export const importExternalOrder = async (data) => {
  const source = data.source.trim().toUpperCase();
  const externalReference = data.externalReference.trim().replace(/^[\\/]+/, "");

  const existing = await prisma.order.findUnique({
    where: { externalReference },
    include: orderInclude,
  });

  if (existing) {
    return { order: existing, created: false };
  }

  try {
    const order = await prisma.order.create({
      data: {
        reference: generateReference(),
        externalReference,
        externalSource: source,
        customerName: data.customerName,
        customerPhone: data.customerPhone,
        pickupAddress: data.pickupAddress,
        dropoffAddress: data.dropoffAddress,
        amount: data.amount ?? 0,
        paymentMethod: data.paymentMethod || "CASH",
        notes: data.notes || null,
        events: {
          create: {
            status: "PENDING",
            note: `Imported from ${source} (${externalReference})`,
          },
        },
      },
      include: orderInclude,
    });

    return { order, created: true };
  } catch (error) {
    if (error.code === "P2002") {
      const order = await prisma.order.findUnique({
        where: { externalReference },
        include: orderInclude,
      });
      return { order, created: false };
    }
    throw error;
  }
};
