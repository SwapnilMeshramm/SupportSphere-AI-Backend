import bcrypt from "bcrypt";
import dotenv from "dotenv";
import readline from "readline";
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

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const question = (prompt: string): Promise<string> => {
  return new Promise((resolve) => {
    rl.question(prompt, (answer) => {
      resolve(answer);
    });
  });
};

async function main() {
  console.log("\n🔐 SupportSphere AI - Admin Creator\n");
  console.log("═".repeat(50));

  try {
    const name = await question("👤 Admin Name: ");
    const email = await question("📧 Admin Email: ");
    const password = await question("🔑 Admin Password: ");
    const confirmPassword = await question("🔑 Confirm Password: ");

    if (password !== confirmPassword) {
      console.log("\n❌ Passwords do not match!\n");
      process.exit(1);
    }

    if (!name || !email || !password) {
      console.log("\n❌ All fields are required!\n");
      process.exit(1);
    }

    // Check if email already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      console.log(`\n❌ User with email ${email} already exists!\n`);
      process.exit(1);
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const admin = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: "Admin",
      },
    });

    console.log("\n" + "═".repeat(50));
    console.log("✅ Admin account created successfully!\n");
    console.log("Admin Details:");
    console.log(`  Name: ${admin.name}`);
    console.log(`  Email: ${admin.email}`);
    console.log(`  Role: ${admin.role}`);
    console.log(`  ID: ${admin.id}`);
    console.log("═".repeat(50) + "\n");
  } catch (error) {
    console.error("\n❌ Error creating admin:", error);
    process.exit(1);
  } finally {
    rl.close();
    await prisma.$disconnect();
  }
}

main();
