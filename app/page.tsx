import { prisma } from "@/lib/prisma"
import AddNoteForm from "@/app/components/AddNoteForm"
import NoteItem from "@/app/components/NoteItem"

export default async function Home() {
  const notes = await prisma.note.findMany({
    orderBy: { createdAt: "desc" },
  })

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-10">
      <div className="w-full max-w-2xl bg-white shadow-xl rounded-2xl p-8">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Notes App
        </h1>

       <AddNoteForm />

        <div className="space-y-4">
          {notes.map((note) => (
            <NoteItem key={note.id} note={note} />
          ))}
        </div>
      </div>
    </div>
  )
}