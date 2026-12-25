import { prisma } from "../db";
const pageSize = 2;
const getPage = async (page: number) => {
  return await prisma.user.findMany({
    skip: (page - 1) * pageSize,
    take: pageSize,
    orderBy: { id: "desc" },
  });
};

const main = async () => {
  const total = await prisma.user.count();
  const totalPage = Math.ceil(total / pageSize);
  console.log(`total users are ${total} and total pages ${totalPage}`);
  for (let i = 1; i <= totalPage; i++) {
    console.log(`Page ${i}`);
    console.log(await getPage(i));
  }
};
main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
