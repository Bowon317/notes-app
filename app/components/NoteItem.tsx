"use client"

import { useState } from "react"
import { deleteNote, updateNote } from "@/app/actions/note"
import { Note } from "@prisma/client"

type Props = {
  note: Note
}

export default function NoteItem({ note }: Props) {
  const [isEditing, setIsEditing] = useState(false)

  return (
    <div className="border rounded-xl p-4 shadow-sm">
      {!isEditing ? (
        <>
          <h3 className="text-xl font-semibold">
            {note.title}
          </h3>
          <p className="text-gray-600 mb-3">
            {note.content}
          </p>

          <p className="text-xs text-gray-400 mb-3">
  บันทึกเมื่อ: {new Date(note.createdAt).toLocaleString("th-TH")}
</p>

          <div className="flex gap-2">
            <button
              onClick={() => setIsEditing(true)}
              className="px-3 py-1 text-sm bg-blue-500 text-white rounded-lg hover:opacity-80"
            >
              Edit
            </button>

            <form action={deleteNote.bind(null, note.id)}>
              <button
                type="submit"
                className="px-3 py-1 text-sm bg-red-500 text-white rounded-lg hover:opacity-80"
              >
                Delete
              </button>
            </form>
          </div>
        </>
      ) : (
        <form
          action={updateNote.bind(null, note.id)}
          className="space-y-2"
        >
          <input
            name="title"
            defaultValue={note.title}
            className="w-full border rounded-lg p-2"
          />
          <textarea
            name="content"
            defaultValue={note.content}
            className="w-full border rounded-lg p-2"
          />

          <div className="flex gap-2">
            <button
              type="submit"
              className="px-3 py-1 text-sm bg-green-500 text-white rounded-lg hover:opacity-80"
            >
              Save
            </button>

            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="px-3 py-1 text-sm bg-gray-300 rounded-lg"
            >
              Cancel
            </button>
          </div>
          
        </form>
      )}
    </div>
    
  )
}