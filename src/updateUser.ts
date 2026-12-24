import { prisma } from "../db";

const main = async () => {
  const user = await prisma.user.update({
    where: { email: "shazy123@gmail.com" },
    data: { email: "shahzaib123@gmail.com" },
  });
  console.log(user ?? "User not found");
};
main()
  .then(() => console.log("user Updated successfully"))
  .catch(console.error)
  .finally(() => prisma.$disconnect());
