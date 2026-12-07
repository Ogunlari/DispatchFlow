import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const hash = (password) => bcrypt.hash(password, 10);

const upsertUser = async ({ name, email, password, phone, role }) => {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return prisma.user.update({
      where: { email },
      data: { name, phone, role, isActive: true },
    });
  }
  return prisma.user.create({
    data: { name, email, phone, role, password: await hash(password) },
  });
};

const ensureBusiness = async (data) => {
  const existing = await prisma.business.findFirst({ where: { name: data.name } });
  return existing || prisma.business.create({ data });
};

async function main() {
  console.log("Seeding DispatchFlow...");

  await upsertUser({
    name: "System Admin",
    email: "admin@dispatchflow.com",
    password: "admin123",
    phone: "+10000000001",
    role: "ADMIN",
  });

  await upsertUser({
    name: "Dana Dispatcher",
    email: "dispatcher@dispatchflow.com",
    password: "dispatcher123",
    phone: "+10000000002",
    role: "DISPATCHER",
  });

  const riderSeeds = [
    {
      name: "Rita Rider",
      email: "rider1@dispatchflow.com",
      phone: "+10000000011",
      vehicleType: "Motorbike",
      vehiclePlate: "KDA-101A",
    },
    {
      name: "Sam Speed",
      email: "rider2@dispatchflow.com",
      phone: "+10000000012",
      vehicleType: "Bicycle",
      vehiclePlate: "B-220",
    },
    {
      name: "Leo Logistics",
      email: "rider3@dispatchflow.com",
      phone: "+10000000013",
      vehicleType: "Van",
      vehiclePlate: "VAN-330",
    },
  ];

  const riders = [];
  for (const seed of riderSeeds) {
    const user = await upsertUser({
      name: seed.name,
      email: seed.email,
      password: "rider123",
      phone: seed.phone,
      role: "RIDER",
    });
    const rider = await prisma.rider.upsert({
      where: { userId: user.id },
      update: { vehicleType: seed.vehicleType, vehiclePlate: seed.vehiclePlate },
      create: {
        userId: user.id,
        vehicleType: seed.vehicleType,
        vehiclePlate: seed.vehiclePlate,
        isAvailable: true,
      },
    });
    riders.push({ ...rider, user });
  }

  await ensureBusiness({
    name: "Fresh Basket Grocers",
    email: "orders@freshbasket.test",
    phone: "+10000000101",
    address: "12 Market Street",
  });
  await ensureBusiness({
    name: "Urban Pharmacy",
    email: "dispatch@urbanpharmacy.test",
    phone: "+10000000102",
    address: "88 Health Avenue",
  });

  if ((await prisma.order.count()) === 0) {
    const samples = [
      {
        customerName: "Ama Mensah",
        customerPhone: "+233555000111",
        pickupAddress: "12 Market Street",
        dropoffAddress: "45 Independence Ave",
        amount: 32.5,
        paymentMethod: "CASH",
        status: "PENDING",
        notes: "Call on arrival",
      },
      {
        customerName: "Kofi Boateng",
        customerPhone: "+233555000112",
        pickupAddress: "88 Health Avenue",
        dropoffAddress: "7 Ring Road",
        amount: 18,
        paymentMethod: "CARD",
        status: "PENDING",
      },
      {
        customerName: "Efua Owusu",
        customerPhone: "+233555000113",
        pickupAddress: "12 Market Street",
        dropoffAddress: "22 Airport Res. Area",
        amount: 45,
        paymentMethod: "TRANSFER",
        status: "ASSIGNED",
      },
      {
        customerName: "Yaw Darko",
        customerPhone: "+233555000114",
        pickupAddress: "88 Health Avenue",
        dropoffAddress: "3 Spintex Road",
        amount: 27.75,
        paymentMethod: "CASH",
        status: "IN_TRANSIT",
      },
      {
        customerName: "Adjoa Sarpong",
        customerPhone: "+233555000115",
        pickupAddress: "12 Market Street",
        dropoffAddress: "90 Liberation Road",
        amount: 60,
        paymentMethod: "CASH",
        status: "DELIVERED",
      },
    ];

    for (const sample of samples) {
      const order = await prisma.order.create({
        data: {
          reference: `DF-${Date.now().toString(36).toUpperCase()}-${Math.random()
            .toString(36)
            .slice(2, 5)
            .toUpperCase()}`,
          customerName: sample.customerName,
          customerPhone: sample.customerPhone,
          pickupAddress: sample.pickupAddress,
          dropoffAddress: sample.dropoffAddress,
          amount: sample.amount,
          paymentMethod: sample.paymentMethod,
          status: sample.status,
          notes: sample.notes || null,
          events: { create: { status: "PENDING", note: "Order created" } },
        },
      });

      if (sample.status !== "PENDING") {
        const rider = riders[Math.floor(Math.random() * riders.length)];
        await prisma.assignment.create({
          data: {
            orderId: order.id,
            riderId: rider.id,
            ...(sample.status === "DELIVERED" && { completedAt: new Date() }),
          },
        });
        await prisma.order.update({ where: { id: order.id }, data: { status: sample.status } });
        await prisma.trackingEvent.create({
          data: {
            orderId: order.id,
            status: sample.status,
            note: `Delivery ${sample.status.toLowerCase().replace("_", " ")}`,
          },
        });
        await prisma.rider.update({
          where: { id: rider.id },
          data: { isAvailable: sample.status === "DELIVERED" },
        });
        await prisma.notification.create({
          data: {
            userId: rider.user.id,
            title: "Delivery assigned",
            message: `Order ${order.reference} is in your queue.`,
          },
        });
      }
    }
  }

  console.log("Seed complete.");
  console.log("Admin: admin@dispatchflow.com / admin123");
  console.log("Dispatcher: dispatcher@dispatchflow.com / dispatcher123");
  console.log("Rider: rider1@dispatchflow.com / rider123");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
