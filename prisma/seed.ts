import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

async function main() {
  const user = await db.user.upsert({
    where: { username: "demo" },
    update: {},
    create: {
      username: "demo",
      displayName: "Demo Grower",
      bio: "Tomatoes, ferments and too many jars.",
      passwordHash: await bcrypt.hash("password123", 10),
    },
  });
  if ((await db.post.count({ where: { authorId: user.id } })) === 0) {
    await db.post.create({
      data: {
        body: "First ripe Brandywine of the year! Saving seeds from this one. #tomatoes #seedsaving",
        authorId: user.id,
        tags: { connectOrCreate: ["tomatoes", "seedsaving"].map((name) => ({ where: { name }, create: { name } })) },
      },
    });
  }
  console.log("Seeded demo user: demo / password123");
}

main().finally(() => db.$disconnect());
