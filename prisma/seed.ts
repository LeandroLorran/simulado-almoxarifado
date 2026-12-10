import "dotenv/config";
import { auth } from "../src/lib/auth";
import { prisma } from "../src/lib/prisma";

const usuarios = [
  {
    name: "Dionathan",
    email: "dionathan@instituicao.edu.br",
    role: "admin",
    area: 1,
  },
  {
    name: "Henrique",
    email: "henrique@instituicao.edu.br",
    role: "admin",
    area: 1,
  },
  {
    name: "Instrutor Teste",
    email: "instrutor@instituicao.edu.br",
    role: "user",
    area: 2,
  },
];

async function main() {
  for (const u of usuarios) {
    try {
      const usuario = await auth.api.createUser({
        body: {
          email: u.email,
          password: "12345678",
          name: u.name,
          role: u.role as "admin" | "user",
        },
      });

      await prisma.user.update({
        where: { id: usuario.user.id },
        data: {
          areas: {
            connect: { id: u.area },
          },
        },
      });

      console.log("criado:", u.email);
    } catch (e) {
      console.log("erro em", u.email, e);
    }
  }
  process.exit(0);
}

main();