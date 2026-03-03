"use client"

import { addNote } from "@/app/actions/note"

export default function AddNoteForm() {
  async function handleSubmit(formData: FormData) {
    await addNote(formData)
    alert("บันทึกแล้ว ✔️")
  }

  return (
    <form action={handleSubmit} className="space-y-3 mb-8">
      <input
        name="title"
        placeholder="Title"
        className="w-full border rounded-lg p-2"
      />
      <textarea
        name="content"
        placeholder="Content"
        className="w-full border rounded-lg p-2"
      />
      <button
        type="submit"
        className="w-full bg-black text-white rounded-lg p-2 hover:opacity-80 transition"
      >
        Add Note
      </button>
    </form>
  )
}