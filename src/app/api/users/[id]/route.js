// app/api/users/[id]/route.js
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET - Récupérer un utilisateur par ID
export async function GET(request, { params }) {
    try {
        const id = parseInt(params.id)
        const user = await prisma.user.findUnique({
            where: { id }
        })

        if (!user) {
            return NextResponse.json(
                { error: 'Utilisateur non trouvé' },
                { status: 404 }
            )
        }

        return NextResponse.json(user)
    } catch (error) {
        return NextResponse.json(
            { error: 'Erreur lors de la récupération de l\'utilisateur' },
            { status: 500 }
        )
    }
}

// PUT - Mettre à jour un utilisateur
export async function PUT(request, { params }) {
    try {
        const id = parseInt(params.id)
        const body = await request.json()
        const { name, email, age } = body

        const user = await prisma.user.update({
            where: { id },
            data: {
                name,
                email,
                age: age ? parseInt(age) : null
            }
        })

        return NextResponse.json(user)
    } catch (error) {
        if (error.code === 'P2025') {
            return NextResponse.json(
                { error: 'Utilisateur non trouvé' },
                { status: 404 }
            )
        }
        if (error.code === 'P2002') {
            return NextResponse.json(
                { error: 'Cet email existe déjà' },
                { status: 400 }
            )
        }
        return NextResponse.json(
            { error: 'Erreur lors de la mise à jour de l\'utilisateur' },
            { status: 500 }
        )
    }
}

// DELETE - Supprimer un utilisateur
export async function DELETE(request, { params }) {
    try {
        const id = parseInt(params.id)

        await prisma.user.delete({
            where: { id }
        })

        return NextResponse.json({ message: 'Utilisateur supprimé avec succès' })
    } catch (error) {
        if (error.code === 'P2025') {
            return NextResponse.json(
                { error: 'Utilisateur non trouvé' },
                { status: 404 }
            )
        }
        return NextResponse.json(
            { error: 'Erreur lors de la suppression de l\'utilisateur' },
            { status: 500 }
        )
    }
}