import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params

        const author = await prisma.author.findUnique({
            where: { id },
            include: {
                books: true
            }
        })

        if (!author) {
            return NextResponse.json(
                { error: 'Autor no encontrado' },
                { status: 404 }
            )
        }

        const books = author.books

        const genres = [
            ...new Set(
                books
                    .map(b => b.genre)
                    .filter(Boolean)
            )
        ]

        const pagesBooks = books.filter(
            b => b.pages !== null
        )

        const longestBook = [...pagesBooks].sort(
            (a, b) => (b.pages ?? 0) - (a.pages ?? 0)
        )[0]

        const shortestBook = [...pagesBooks].sort(
            (a, b) => (a.pages ?? 0) - (b.pages ?? 0)
        )[0]

        const booksByYear = [...books]
            .filter(b => b.publishedYear)
            .sort(
                (a, b) =>
                    (a.publishedYear ?? 0) -
                    (b.publishedYear ?? 0)
            )

        const avgPages =
            pagesBooks.length > 0
                ? Math.round(
                      pagesBooks.reduce(
                          (acc, b) =>
                              acc + (b.pages ?? 0),
                          0
                      ) / pagesBooks.length
                  )
                : 0

        return NextResponse.json({
            authorId: author.id,
            authorName: author.name,

            totalBooks: books.length,

            firstBook: booksByYear[0]
                ? {
                      title: booksByYear[0].title,
                      year:
                          booksByYear[0]
                              .publishedYear
                  }
                : null,

            latestBook:
                booksByYear.length > 0
                    ? {
                          title:
                              booksByYear[
                                  booksByYear.length - 1
                              ].title,
                          year:
                              booksByYear[
                                  booksByYear.length - 1
                              ].publishedYear
                      }
                    : null,

            averagePages: avgPages,

            genres,

            longestBook: longestBook
                ? {
                      title: longestBook.title,
                      pages: longestBook.pages
                  }
                : null,

            shortestBook: shortestBook
                ? {
                      title: shortestBook.title,
                      pages: shortestBook.pages
                  }
                : null
        })
    } catch (error) {
        return NextResponse.json(
            { error: 'Error al obtener estadísticas' },
            { status: 500 }
        )
    }
}