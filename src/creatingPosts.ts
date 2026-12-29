import { title } from "node:process";
import { prisma } from "../db";

const main = async () => {
  const user = await prisma.user.create({
    data: {
      email: "writer@example.com",
      name: "Writer",
      posts: {
        create: [
          {
            title: "my first Post",
            content: "content for first post",
            published: true,
          },
          {
            title: "my second Post",
            content: "content for second post",
            published: true,
          },
        ],
      },
    },
    include: { posts: true },
  });
  console.log(user);
};

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
