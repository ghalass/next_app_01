// app/api/auth/login/route.js

import { prisma } from '@/lib/prisma';
import { generateToken } from '@/lib/utils';
import { NextResponse } from 'next/server';
import validator from 'validator';
import bcrypt from 'bcryptjs';

export async function POST(req) {
    let body = {};
    try {
        body = await req.json();
    } catch {
        return NextResponse.json(
            { error: "Requête invalide, aucun body fourni." },
            { status: 400 }
        );
    }

    try {
        const { email, password, firstname, lastname } = body || {};

        if (!email || !password || !firstname || !lastname) {
            return NextResponse.json({ error: "Veuillez remplir tous les champs!" }, { status: 400 });
        }
        if (!validator.isEmail(email)) {
            return NextResponse.json({ error: "E-mail invalide!" }, { status: 400 });
        }

        const isEmailUsed = await prisma.user.findFirst({ where: { email } });
        if (isEmailUsed) {
            return NextResponse.json({ error: "E-mail est déjà utilisé." }, { status: 400 });
        }

        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(password, salt)

        const user = await prisma.user.create({
            data: { firstname, lastname, email, password: hash }
        });

        const createdUser = {
            id: user.id,
            email: user.email,
            firstname: user.firstname,
            lastname: user.lastname,
        };

        // GÉNÈRE LE TOKEN ET RENVOIE LA RÉPONSE AVEC COOKIE
        return generateToken(user.id, { user: createdUser });

    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Erreur lors du register" }, { status: 500 });
    }
}
