// lib/utils.js
import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";

export const generateToken = (userId, data = {}) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: "8h",
  });

  // Crée une réponse JSON et y attache le cookie
  const res = NextResponse.json(data, { status: 200 });
  res.cookies.set("jwt", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV !== "development",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60, // 7 jours en secondes
    path: "/",
  });

  return res;
};
