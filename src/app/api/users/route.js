// app/api/users/route.js
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET - Récupérer tous les utilisateurs
export async function GET() {
    try {
        const users = await prisma.user.findMany({
            orderBy: {
                createdAt: 'desc'
            }
        })
        return NextResponse.json(users)
    } catch (error) {
        return NextResponse.json(
            { error: 'Erreur lors de la récupération des utilisateurs' },
            { status: 500 }
        )
    }
}

// POST - Créer un nouvel utilisateur
export async function POST(request) {
    try {
        const body = await request.json()
        const { name, email, age } = body

        // Validation basique
        if (!name || !email) {
            return NextResponse.json(
                { error: 'Le nom et l\'email sont requis' },
                { status: 400 }
            )
        }

        const user = await prisma.user.create({
            data: {
                name,
                email,
                age: age ? parseInt(age) : null
            }
        })

        return NextResponse.json(user, { status: 201 })
    } catch (error) {
        if (error.code === 'P2002') {
            return NextResponse.json(
                { error: 'Cet email existe déjà' },
                { status: 400 }
            )
        }
        return NextResponse.json(
            { error: 'Erreur lors de la création de l\'utilisateur' },
            { status: 500 }
        )
    }
}