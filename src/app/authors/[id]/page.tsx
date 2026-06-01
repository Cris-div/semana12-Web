'use client'

import { useEffect, useState } from 'react'

export default function AuthorPage({
  params
}: {
  params: Promise<{ id: string }>
}) {

  const [author, setAuthor] = useState<any>(null)
  const [stats, setStats] = useState<any>(null)

  useEffect(() => {

    async function loadData() {

      const { id } = await params

      const authorRes = await fetch(
        `/api/authors/${id}`
      )

      const authorData =
        await authorRes.json()

      setAuthor(authorData)

      const statsRes = await fetch(
        `/api/authors/${id}/stats`
      )

      const statsData =
        await statsRes.json()

      setStats(statsData)
    }

    loadData()

  }, [params])

  if (!author || !stats) {
    return <p>Cargando...</p>
  }

  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold">
        {author.name}
      </h1>

      <p>{author.email}</p>

      <p>{author.nationality}</p>

      <hr className="my-6" />

      <h2 className="text-xl font-bold">
        Estadísticas
      </h2>

      <p>
        Total libros:
        {stats.totalBooks}
      </p>

      <p>
        Promedio páginas:
        {stats.averagePages}
      </p>

      <p>
        Géneros:
        {stats.genres.join(', ')}
      </p>

      <hr className="my-6" />

      <h2 className="text-xl font-bold">
        Libros
      </h2>

      {author.books?.map((book: any) => (
        <div
          key={book.id}
          className="border p-3 my-2"
        >
          {book.title}
        </div>
      ))}

    </div>
  )
}