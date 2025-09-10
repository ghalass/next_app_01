// app/api/auth/login/route.js
import { prisma } from '@/lib/prisma';
import { generateToken } from '@/lib/utils';
import { NextResponse } from 'next/server';
import validator from 'validator';
import bcrypt from 'bcryptjs';

export async function POST(req) {
    try {
        let body = {};
        try {
            body = await req.json();
        } catch {
            return NextResponse.json({ error: "Requête invalide, aucun body fourni." }, { status: 400 });
        }

        const { email, password } = body || {};

        if (!email || !password) {
            return NextResponse.json({ error: "Veuillez remplir tous les champs!" }, { status: 400 });
        }

        if (!validator.isEmail(email)) {
            return NextResponse.json({ error: "E-mail invalide!" }, { status: 400 });
        }

        const user = await prisma.user.findFirst({ where: { email } });
        if (!user) {
            return NextResponse.json({ error: "E-mail ou mot de passe incorrect." }, { status: 400 });
        }

        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return NextResponse.json({ error: "E-mail ou mot de passe incorrect." }, { status: 400 });
        }

        const loggedUser = {
            id: user.id,
            email: user.email,
            firstname: user.firstname,
            lastname: user.lastname,
        };

        // GÉNÈRE LE TOKEN ET RENVOIE LA RÉPONSE AVEC COOKIE
        return generateToken(user.id, { user: loggedUser });

    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Erreur lors du login" }, { status: 500 });
    }
}
