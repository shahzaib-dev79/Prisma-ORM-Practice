import { prisma } from "../db";

const main = async () => {
  const user = await prisma.user.delete({
    where: { email: "shahzaib123@gmail.com" },
  });
  console.log(user ?? `User not found`);
};
main()
  .then(() => console.log("user deleted successfully"))
  .catch(console.error)
  .finally(() => prisma.$disconnect());
