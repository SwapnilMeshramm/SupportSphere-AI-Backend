import bcrypt from "bcrypt";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";

dotenv.config();

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({
  adapter,
  log: ["error"],
});

async function main() {
  console.log("🌱 Database seed started...\n");
  console.log(
    "ℹ️  No default users seeded. Use one of these methods to create an admin:\n",
  );
  console.log("1️⃣  Terminal: npm run create-admin");
  console.log("2️⃣  Dashboard: http://localhost:3000/create-admin");
  console.log("3️⃣  API: POST /api/auth/create-admin\n");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
