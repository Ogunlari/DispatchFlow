import bcrypt from "bcryptjs";
import { prisma } from "../../config/database.js";
import { AppError } from "../../utils/AppError.js";

const riderUserSelect = {
  id: true,
  name: true,
  email: true,
  phone: true,
  role: true,
  isActive: true,
  createdAt: true,
};

export const riderInclude = {
  user: { select: riderUserSelect },
  assignments: {
    orderBy: { assignedAt: "desc" },
    include: { order: true, reconciliation: true },
  },
};

export const listRiders = async ({ search = "", available } = {}) => {
  const where = {
    ...(available !== undefined && { isAvailable: available === "true" || available === true }),
    ...(search && {
      OR: [
        { vehicleType: { contains: search, mode: "insensitive" } },
        { vehiclePlate: { contains: search, mode: "insensitive" } },
        { user: { name: { contains: search, mode: "insensitive" } } },
        { user: { email: { contains: search, mode: "insensitive" } } },
      ],
    }),
  };

  return prisma.rider.findMany({
    where,
    include: riderInclude,
    orderBy: { createdAt: "desc" },
  });
};

export const getRider = async (id) => {
  const rider = await prisma.rider.findUnique({ where: { id }, include: riderInclude });
  if (!rider) throw new AppError("Rider not found", 404);
  return rider;
};

export const getRiderByUserId = async (userId) => {
  const rider = await prisma.rider.findUnique({
    where: { userId },
    include: {
      user: { select: riderUserSelect },
      assignments: {
        orderBy: { assignedAt: "desc" },
        include: { order: { include: { events: { orderBy: { createdAt: "asc" } } } } },
      },
    },
  });
  if (!rider) throw new AppError("Rider profile not found", 404);
  return rider;
};

export const createRider = async (data) => {
  const existing = await prisma.user.findUnique({ where: { email: data.email } });
  if (existing) throw new AppError("An account with this email already exists", 409);

  const hashedPassword = await bcrypt.hash(data.password || "rider123", 10);

  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      password: hashedPassword,
      role: "RIDER",
      riderProfile: {
        create: {
          vehicleType: data.vehicleType || null,
          vehiclePlate: data.vehiclePlate || null,
          isAvailable: data.isAvailable ?? true,
        },
      },
    },
    include: { riderProfile: true },
  });

  return getRider(user.riderProfile.id);
};

export const updateRider = async (id, data) => {
  const rider = await getRider(id);

  return prisma.$transaction(async (tx) => {
    await tx.rider.update({
      where: { id },
      data: {
        ...(data.vehicleType !== undefined && { vehicleType: data.vehicleType || null }),
        ...(data.vehiclePlate !== undefined && { vehiclePlate: data.vehiclePlate || null }),
        ...(data.isAvailable !== undefined && { isAvailable: data.isAvailable }),
      },
    });

    await tx.user.update({
      where: { id: rider.userId },
      data: {
        ...(data.name !== undefined && { name: data.name }),
        ...(data.email !== undefined && { email: data.email }),
        ...(data.phone !== undefined && { phone: data.phone || null }),
        ...(data.isActive !== undefined && { isActive: data.isActive }),
        ...(data.password && { password: await bcrypt.hash(data.password, 10) }),
      },
    });

    return tx.rider.findUnique({ where: { id }, include: riderInclude });
  });
};

export const setAvailability = async (id, isAvailable) => {
  await getRider(id);
  return prisma.rider.update({ where: { id }, data: { isAvailable }, include: riderInclude });
};

export const updateMyLocation = async (userId, { latitude, longitude, accuracy }) => {
  const rider = await prisma.rider.findUnique({ where: { userId } });
  if (!rider) throw new AppError("Rider profile not found", 404);

  return prisma.rider.update({
    where: { id: rider.id },
    data: {
      currentLatitude: latitude,
      currentLongitude: longitude,
      locationAccuracy: accuracy ?? null,
      locationUpdatedAt: new Date(),
    },
    select: {
      id: true,
      currentLatitude: true,
      currentLongitude: true,
      locationAccuracy: true,
      locationUpdatedAt: true,
    },
  });
};

export const clearMyLocation = async (userId) => {
  const rider = await prisma.rider.findUnique({ where: { userId } });
  if (!rider) throw new AppError("Rider profile not found", 404);

  await prisma.rider.update({
    where: { id: rider.id },
    data: {
      currentLatitude: null,
      currentLongitude: null,
      locationAccuracy: null,
      locationUpdatedAt: null,
    },
  });

  return { id: rider.id };
};

export const deleteRider = async (id) => {
  const rider = await getRider(id);
  await prisma.user.delete({ where: { id: rider.userId } });
};
