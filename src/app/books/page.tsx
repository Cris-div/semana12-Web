'use client'

import { useEffect, useState } from 'react'

export default function BooksPage() {
  const [books, setBooks] = useState<any[]>([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    loadBooks()
  }, [search])

  async function loadBooks() {
    const res = await fetch(
      `/api/books/search?search=${search}`
    )

    const data = await res.json()

    setBooks(data.data)
  }

  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold mb-6">
        Libros
      </h1>

      <input
        type="text"
        placeholder="Buscar libro..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        className="border p-2 mb-4 w-full"
      />

      <table className="w-full border">
        <thead>
          <tr>
            <th>Título</th>
            <th>Género</th>
            <th>Autor</th>
          </tr>
        </thead>

        <tbody>
          {books.map(book => (
            <tr key={book.id}>
              <td>{book.title}</td>
              <td>{book.genre}</td>
              <td>{book.author?.name}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  )
}