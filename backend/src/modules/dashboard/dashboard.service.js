import { prisma } from "../../config/database.js";

const ACTIVE_STATUSES = ["ASSIGNED", "PICKED_UP", "IN_TRANSIT"];

const toDayStart = (date) => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
};

const buildDeliverySeries = (orders, days) => {
  const series = [];
  for (let i = days - 1; i >= 0; i -= 1) {
    const day = toDayStart(new Date());
    day.setDate(day.getDate() - i);
    const next = new Date(day);
    next.setDate(next.getDate() + 1);
    const bucket = orders.filter((order) => {
      const date = new Date(order.updatedAt);
      return date >= day && date < next;
    });
    series.push({
      label: day.toLocaleDateString("en-US", days > 10 ? { month: "short", day: "numeric" } : { weekday: "short" }),
      value: bucket.length,
      revenue: bucket.reduce((sum, order) => sum + (order.amount || 0), 0),
    });
  }
  return series;
};

const avgMinutes = (assignments) => {
  const durations = assignments
    .filter((a) => a.assignedAt && a.completedAt)
    .map((a) => (new Date(a.completedAt) - new Date(a.assignedAt)) / 60000)
    .filter((m) => m >= 0 && m < 60 * 24);
  if (!durations.length) return 0;
  return Math.round(durations.reduce((s, m) => s + m, 0) / durations.length);
};

export const getDashboard = async ({ range = "7d" } = {}) => {
  const days = range === "30d" ? 30 : 7;
  const since = toDayStart(new Date());
  since.setDate(since.getDate() - (days - 1));

  const [
    totalOrders,
    pending,
    active,
    delivered,
    cancelled,
    totalRiders,
    availableRiders,
    revenueAgg,
    revenueWindowAgg,
    statusGroups,
    recentOrders,
    recentAssignments,
    deliveredRecent,
    completedAssignments,
    activeOrders,
  ] = await Promise.all([
    prisma.order.count(),
    prisma.order.count({ where: { status: "PENDING" } }),
    prisma.order.count({ where: { status: { in: ACTIVE_STATUSES } } }),
    prisma.order.count({ where: { status: "DELIVERED" } }),
    prisma.order.count({ where: { status: "CANCELLED" } }),
    prisma.rider.count(),
    prisma.rider.count({ where: { isAvailable: true } }),
    prisma.order.aggregate({ _sum: { amount: true }, where: { status: "DELIVERED" } }),
    prisma.order.aggregate({
      _sum: { amount: true },
      where: { status: "DELIVERED", updatedAt: { gte: since } },
    }),
    prisma.order.groupBy({ by: ["status"], _count: { id: true } }),
    prisma.order.findMany({
      take: 8,
      orderBy: { createdAt: "desc" },
      include: {
        business: true,
        assignment: {
          include: { rider: { include: { user: { select: { id: true, name: true } } } } },
        },
      },
    }),
    prisma.assignment.findMany({
      take: 8,
      orderBy: { assignedAt: "desc" },
      include: {
        order: { select: { id: true, reference: true, status: true, customerName: true, dropoffAddress: true } },
        rider: { include: { user: { select: { id: true, name: true, phone: true } } } },
      },
    }),
    prisma.order.findMany({
      where: { status: "DELIVERED", updatedAt: { gte: since } },
      select: { updatedAt: true, amount: true },
    }),
    prisma.assignment.findMany({
      where: { completedAt: { not: null } },
      select: { assignedAt: true, completedAt: true },
      take: 200,
      orderBy: { completedAt: "desc" },
    }),
    prisma.order.findMany({
      where: { status: { in: ACTIVE_STATUSES } },
      orderBy: { updatedAt: "desc" },
      take: 12,
      include: {
        assignment: {
          include: { rider: { include: { user: { select: { id: true, name: true, phone: true } } } } },
        },
        events: { orderBy: { createdAt: "desc" }, take: 1 },
      },
    }),
  ]);

  const completionRate = totalOrders ? Math.round((delivered / totalOrders) * 100) : 0;
  const onTimeRate = delivered + cancelled ? Math.round((delivered / (delivered + cancelled)) * 100) : 100;

  return {
    stats: {
      totalOrders,
      pending,
      active,
      delivered,
      cancelled,
      totalRiders,
      availableRiders,
      revenue: revenueAgg._sum.amount || 0,
      revenueInRange: revenueWindowAgg._sum.amount || 0,
      completionRate,
      onTimeRate,
      avgDeliveryMinutes: avgMinutes(completedAssignments),
    },
    statusBreakdown: statusGroups.map((group) => ({
      status: group.status,
      count: group._count.id,
    })),
    recentOrders,
    riderActivity: recentAssignments,
    deliverySeries: buildDeliverySeries(deliveredRecent, days),
    activeDeliveries: activeOrders.map((order) => {
      const rider = order.assignment?.rider;
      return {
        id: order.id,
        reference: order.reference,
        externalReference: order.externalReference,
        externalSource: order.externalSource,
        status: order.status,
        customerName: order.customerName,
        pickupAddress: order.pickupAddress,
        dropoffAddress: order.dropoffAddress,
        amount: order.amount,
        riderName: rider?.user?.name || "Unassigned",
        riderPhone: rider?.user?.phone || null,
        riderLat: rider?.currentLatitude ?? null,
        riderLng: rider?.currentLongitude ?? null,
        locationAccuracy: rider?.locationAccuracy ?? null,
        locationUpdatedAt: rider?.locationUpdatedAt ?? null,
        updatedAt: order.updatedAt,
        lastEvent: order.events?.[0]?.note || null,
      };
    }),
    range: { days, since },
  };
};
