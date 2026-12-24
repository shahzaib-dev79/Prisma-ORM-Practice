import { prisma } from ".././db";

async function main() {
  const user = await prisma.user.createMany({
    data: [
      {
        email: "shahzaib1230@gmail.com",
        name: "Shahzaib",
      },
      {
        email: "shahzaibfayyaz@gmail.com",
        name: "Shahzaib Fayyaz",
      },
      {
        email: "shazy123@gmail.com",
        name: "Shazy ",
      },
      {
        email: "shahzaib1236@gmail.com",
        name: "Shahzaib",
      },
    ],
  });
  console.log(user);
}
main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
