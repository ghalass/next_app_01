// app/api/auth/login/route.js
import { NextResponse } from 'next/server';

export async function POST() {
    try {
        const res = NextResponse.json({ message: "Logged out successfully" }, { status: 200 });
        res.cookies.delete('jwt');
        return res;

    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Erreur lors du logout" }, { status: 500 });
    }
}
