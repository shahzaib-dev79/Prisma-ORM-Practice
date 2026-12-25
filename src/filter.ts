import { prisma } from "../db";

const main = async () => {
  const users = await prisma.user.findMany({
    where: { email: { contains: "shahzaib" } },
    orderBy: { createAt: "desc" },
    select: { name: true, email: true },
  });
  console.log(users);
};
main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
