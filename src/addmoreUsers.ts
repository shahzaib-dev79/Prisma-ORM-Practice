import { prisma } from "../db";

async function main() {
  const user = await prisma.user.createMany({
    data: [
      { email: "ali.khan@example.com", name: "Ali Khan" },
      { email: "ayesha.ahmed@example.com", name: "Ayesha Ahmed" },
      { email: "bilal.raza@example.com", name: "Bilal Raza" },
      { email: "fatima.noor@example.com", name: "Fatima Noor" },
      { email: "shahzaib.dev@example.com", name: "Shahzaib Dev" },
      { email: "shahzaib.test@example.com", name: "Shahzaib Test" },
      { email: "noname@example.com" },
    ],
  });
  console.log(user);
}
main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
