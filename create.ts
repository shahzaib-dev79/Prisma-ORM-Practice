import { prisma } from "./db";

async function main() {
  const user = await prisma.user.create({
    data: {
      email: "shahzaib123@gmail.com",
      name: "Shahzaib",
    },
  });
  console.log(user);
}
main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
