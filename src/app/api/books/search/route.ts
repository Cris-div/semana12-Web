import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url)

        const search = searchParams.get('search') || ''
        const genre = searchParams.get('genre') || ''
        const authorName = searchParams.get('authorName') || ''

        const page = Number(searchParams.get('page') || 1)
        const limit = Math.min(
            Number(searchParams.get('limit') || 10),
            50
        )

        const sortBy =
            searchParams.get('sortBy') || 'createdAt'

        const order =
            searchParams.get('order') === 'asc'
                ? 'asc'
                : 'desc'

        const where: any = {}

        if (search) {
            where.title = {
                contains: search,
                mode: 'insensitive'
            }
        }

        if (genre) {
            where.genre = genre
        }

        if (authorName) {
            where.author = {
                name: {
                    contains: authorName,
                    mode: 'insensitive'
                }
            }
        }

        const total = await prisma.book.count({
            where
        })

        const books = await prisma.book.findMany({
            where,
            include: {
                author: true
            },
            skip: (page - 1) * limit,
            take: limit,
            orderBy: {
                [sortBy]: order
            }
        })

        return NextResponse.json({
            data: books,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
                hasNext:
                    page < Math.ceil(total / limit),
                hasPrev: page > 1
            }
        })
    } catch (error) {
        return NextResponse.json(
            { error: 'Error en búsqueda' },
            { status: 500 }
        )
    }
}