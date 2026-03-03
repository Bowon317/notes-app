"use server"

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export async function addNote(formData: FormData) {
  const title = formData.get("title") as string
  const content = formData.get("content") as string

  if (!title || !content) return

  await prisma.note.create({
    data: { title, content },
  })

  revalidatePath("/")
}

export async function deleteNote(id: number) {
  await prisma.note.delete({
    where: { id },
  })

  revalidatePath("/")
}

export async function updateNote(id: number, formData: FormData) {
  const title = formData.get("title") as string
  const content = formData.get("content") as string

  if (!title || !content) return

  await prisma.note.update({
    where: { id },
    data: { title, content },
  })

  revalidatePath("/")
}