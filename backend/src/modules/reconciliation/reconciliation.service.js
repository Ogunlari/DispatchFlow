import { prisma } from "../../config/database.js";
import { AppError } from "../../utils/AppError.js";

const reconciliationInclude = {
  assignment: {
    include: {
      order: true,
      rider: { include: { user: { select: { id: true, name: true, email: true } } } },
    },
  },
};

export const listReconciliations = async () =>
  prisma.reconciliation.findMany({
    include: reconciliationInclude,
    orderBy: { createdAt: "desc" },
  });

export const getSummary = async () => {
  const [aggregate, total, unreconciled] = await Promise.all([
    prisma.reconciliation.aggregate({
      _sum: { cashCollected: true, cashRemitted: true, variance: true },
      _count: { _all: true },
    }),
    prisma.reconciliation.count(),
    prisma.assignment.count({
      where: { completedAt: { not: null }, reconciliation: { is: null } },
    }),
  ]);

  return {
    total,
    unreconciled,
    cashCollected: aggregate._sum.cashCollected || 0,
    cashRemitted: aggregate._sum.cashRemitted || 0,
    variance: aggregate._sum.variance || 0,
  };
};

export const upsertReconciliation = async ({ assignmentId, cashCollected, cashRemitted, note }) => {
  const assignment = await prisma.assignment.findUnique({ where: { id: assignmentId } });
  if (!assignment) throw new AppError("Assignment not found", 404);

  const collected = Number(cashCollected) || 0;
  const remitted = Number(cashRemitted) || 0;
  const variance = Number((collected - remitted).toFixed(2));

  return prisma.reconciliation.upsert({
    where: { assignmentId },
    create: {
      assignmentId,
      cashCollected: collected,
      cashRemitted: remitted,
      variance,
      note: note || null,
    },
    update: {
      cashCollected: collected,
      cashRemitted: remitted,
      variance,
      note: note || null,
    },
    include: reconciliationInclude,
  });
};
