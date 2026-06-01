'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function Home() {
  const [authors, setAuthors] = useState<any[]>([])

  useEffect(() => {
    loadAuthors()
  }, [])

  async function loadAuthors() {
    const res = await fetch('/api/authors')
    const data = await res.json()
    setAuthors(data)
  }

  async function deleteAuthor(id: string) {
    await fetch(`/api/authors/${id}`, {
      method: 'DELETE'
    })

    loadAuthors()
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">
        Dashboard Biblioteca
      </h1>

      <Link
        href="/books"
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Gestionar Libros
      </Link>

      <div className="mt-8">
        <h2 className="text-xl font-bold mb-4">
          Autores
        </h2>

        <table className="w-full border">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Email</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {authors.map(author => (
              <tr key={author.id}>
                <td>{author.name}</td>
                <td>{author.email}</td>

                <td className="space-x-2">
                  <Link
                    href={`/authors/${author.id}`}
                    className="bg-green-500 text-white px-2 py-1 rounded"
                  >
                    Ver
                  </Link>

                  <button
                    onClick={() =>
                      deleteAuthor(author.id)
                    }
                    className="bg-red-500 text-white px-2 py-1 rounded"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}