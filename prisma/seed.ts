// scripts/seed.ts
import "dotenv/config";
import { auth } from "../src/lib/auth";
import { prisma } from "../src/lib/prisma";

const usuarios = [
  { name: "Dionathan", email: "dionathan@instituicao.edu.br", role: "admin", area: 1 },
  { name: "Henrique", email: "henrique@instituicao.edu.br", role: "admin", area: 1 },
  { name: "Instrutor Teste", email: "instrutor@instituicao.edu.br", role: "user", area: 2 },
] as const;

const SENHA_PADRAO = "12345678";

async function main() {
  for (const u of usuarios) {
    try {
     
      let usuario = await prisma.user.findUnique({ where: { email: u.email } });

      if (!usuario) {
        const criado = await auth.api.createUser({
          body: {
            email: u.email,
            password: SENHA_PADRAO,
            name: u.name,
            role: u.role,
          },
        });
        usuario = await prisma.user.findUniqueOrThrow({ where: { id: criado.user.id } });
        console.log("criado:", u.email);
      } else {
        console.log("já existe:", u.email);
      }

     
      await prisma.user.update({
        where: { id: usuario.id },
        data: { areas: { connect: { areasId: u.area } } },
      });
    } catch (e) {
      console.log("erro em", u.email, e);
    }
  }

  await prisma.$disconnect();
  process.exit(0);
}

main();