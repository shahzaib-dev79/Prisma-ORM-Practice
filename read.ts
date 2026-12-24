import { error } from "node:console";
import { prisma } from "./db";
async function main() {
  const Users = await prisma.user.findMany();
  const User = await prisma.user.findUnique({
    where: { email: "shahzaib123@gmail.com" },
  });
  console.log(User ?? "User not found");
  console.log(Users);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
