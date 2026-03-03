import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

// GET all notes
export async function GET() {
  const notes = await prisma.note.findMany({
    orderBy: { createdAt: "desc" }
  })

  return NextResponse.json(notes)
}

// POST new note
export async function POST(request: Request) {
  const body = await request.json()

  const note = await prisma.note.create({
    data: {
      title: body.title,
      content: body.content
    }
  })

  return NextResponse.json(note)
}

export async function DELETE(request: Request) {
  const { id } = await request.json()

  const deleted = await prisma.note.delete({
    where: { id: Number(id) },
  })

  return NextResponse.json(deleted)
}

export async function PUT(req: Request) {
  const body = await req.json()
  const { id, title, content } = body

  const updatedNote = await prisma.note.update({
    where: { id },
    data: { title, content },
  })

  return Response.json(updatedNote)
}