import { prisma } from "../../config/database.js";
import { AppError } from "../../utils/AppError.js";

export const listBusinesses = async ({ search = "" } = {}) => {
  const where = search
    ? {
        OR: [
          { name: { contains: search, mode: "insensitive" } },
          { email: { contains: search, mode: "insensitive" } },
          { phone: { contains: search, mode: "insensitive" } },
        ],
      }
    : {};

  return prisma.business.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { orders: true } } },
  });
};

export const getBusiness = async (id) => {
  const business = await prisma.business.findUnique({
    where: { id },
    include: {
      orders: { orderBy: { createdAt: "desc" }, take: 10 },
      _count: { select: { orders: true } },
    },
  });
  if (!business) throw new AppError("Business not found", 404);
  return business;
};

export const createBusiness = async (data) =>
  prisma.business.create({
    data: {
      name: data.name,
      email: data.email || null,
      phone: data.phone || null,
      address: data.address || null,
    },
  });

export const updateBusiness = async (id, data) => {
  await getBusiness(id);
  return prisma.business.update({
    where: { id },
    data: {
      ...(data.name !== undefined && { name: data.name }),
      ...(data.email !== undefined && { email: data.email || null }),
      ...(data.phone !== undefined && { phone: data.phone || null }),
      ...(data.address !== undefined && { address: data.address || null }),
    },
  });
};

export const deleteBusiness = async (id) => {
  await getBusiness(id);
  await prisma.business.delete({ where: { id } });
};
