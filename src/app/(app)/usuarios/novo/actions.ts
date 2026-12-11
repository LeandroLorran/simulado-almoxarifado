"use server";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { exigirAdmin } from "@/lib/admin";

export async function criarUsuario(formData: FormData) {
  await exigirAdmin();

  const name = String(formData.get("nome"));
  const email = String(formData.get("email"));
  const password = String(formData.get("senha"));
  const role = formData.get("perfil") === "admin" ? "admin" : "user";
  const areas = formData.getAll("areas").map(Number);

  const criado = await auth.api.createUser({
    body: { name, email, password, role },
  });

  if (areas.length > 0) {
    await prisma.user.update({
      where: { id: criado.user.id },
      data: { areas: { connect: areas.map((id) => ({ areasId: id })) } },
    });
  }

  redirect("/usuarios");
}