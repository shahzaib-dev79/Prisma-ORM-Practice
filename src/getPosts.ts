import { prisma } from "../db";

const main = async () => {
  const user = await prisma.user.findMany({
    include: { posts: { where: { published: true } } },
  });
  console.log(user);
};

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
