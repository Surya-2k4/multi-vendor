import { PrismaClient, Role, ProductStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const hashPassword = (password: string) => bcrypt.hashSync(password, 10);

async function main() {
  await prisma.chat.deleteMany();
  await prisma.product.deleteMany();
  await prisma.user.deleteMany();
  await prisma.location.deleteMany();

  const locations = await prisma.location.createMany({
    data: [
      { name: "Mekong Highlands", region: "North East" },
      { name: "Sundarbans Delta", region: "South East" },
      { name: "Thar Heritage", region: "West" },
    ],
  });

  const [highlands, delta, thar] = await prisma.location.findMany();

  const admin = await prisma.user.create({
    data: {
      name: "Platform Admin",
      email: "admin@tribalmarket.com",
      password: hashPassword("Admin123!"),
      role: Role.ADMIN,
    },
  });

  const tribalHead = await prisma.user.create({
    data: {
      name: "Asha Devi",
      email: "asha@tribalmarket.com",
      password: hashPassword("Tribal123!"),
      role: Role.TRIBAL_HEAD,
      locationId: highlands.id,
    },
  });

  await prisma.user.create({
    data: {
      name: "Ram Kumar",
      email: "customer@tribalmarket.com",
      password: hashPassword("Customer123!"),
      role: Role.CUSTOMER,
    },
  });

  await prisma.product.createMany({
    data: [
      {
        name: "Handwoven Silk Shawl",
        description: "A delicate silk shawl handcrafted by women weavers from the Mekong Highlands.",
        story: "For generations, our community has spun silk by hand, weaving the threads of our heritage into every shawl. Each pattern reflects a local ritual and the forest that sustains us.",
        price: 48.5,
        status: ProductStatus.APPROVED,
        images: ["/products/shawl-1.jpg"],
        createdById: tribalHead.id,
        locationId: highlands.id,
      },
      {
        name: "Forest Spice Blend",
        description: "A warm spice mix harvested and blended by the Sundarbans community.",
        story: "This spice blend is built from herbs and dried fruit gathered from our forest home. It carries the scent of our village kitchens and our commitment to sustainable harvest practices.",
        price: 22.0,
        status: ProductStatus.APPROVED,
        images: ["/products/spice-1.jpg"],
        createdById: tribalHead.id,
        locationId: delta.id,
      },
    ],
  });

  console.log("Seed data created.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
