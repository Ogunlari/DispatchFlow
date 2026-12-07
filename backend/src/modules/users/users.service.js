import bcrypt from "bcryptjs";
import { prisma } from "../../config/database.js";
import { AppError } from "../../utils/AppError.js";
import { publicUserSelect } from "../auth/auth.service.js";

export const listUsers = async ({ page = 1, limit = 10, search = "", role } = {}) => {
  const take = Math.min(Number(limit) || 10, 100);
  const skip = (Math.max(Number(page) || 1, 1) - 1) * take;

  const where = {
    ...(role && { role }),
    ...(search && {
      OR: [
        { name: { contains: search, mode: "insensitive" } },
        { email: { contains: search, mode: "insensitive" } },
        { phone: { contains: search, mode: "insensitive" } },
      ],
    }),
  };

  const [items, total] = await Promise.all([
    prisma.user.findMany({
      where,
      select: publicUserSelect,
      orderBy: { createdAt: "desc" },
      skip,
      take,
    }),
    prisma.user.count({ where }),
  ]);

  return {
    items,
    meta: { total, page: Number(page) || 1, limit: take, totalPages: Math.ceil(total / take) || 1 },
  };
};

export const getUser = async (id) => {
  const user = await prisma.user.findUnique({
    where: { id },
    select: { ...publicUserSelect, riderProfile: true },
  });
  if (!user) throw new AppError("User not found", 404);
  return user;
};

export const updateUser = async (id, data) => {
  await getUser(id);

  const payload = {
    ...(data.name !== undefined && { name: data.name }),
    ...(data.email !== undefined && { email: data.email }),
    ...(data.phone !== undefined && { phone: data.phone }),
    ...(data.role !== undefined && { role: data.role }),
    ...(data.isActive !== undefined && { isActive: data.isActive }),
  };

  if (data.password) {
    payload.password = await bcrypt.hash(data.password, 10);
  }

  return prisma.user.update({
    where: { id },
    data: payload,
    select: publicUserSelect,
  });
};

export const deleteUser = async (id) => {
  await getUser(id);
  await prisma.user.delete({ where: { id } });
};
