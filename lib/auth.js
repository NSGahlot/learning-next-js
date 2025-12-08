// lib/auth.js
import { SignJWT, jwtVerify } from "jose";

const SECRET = process.env.JWT_SECRET || "dev_secret_change_me";
const encoder = new TextEncoder();
const secretKey = encoder.encode(SECRET);

export async function signToken(payload, expiresIn = "1h") {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(expiresIn)
    .sign(secretKey);
}

export async function verifyToken(token) {
  try {
    const { payload } = await jwtVerify(token, secretKey);
    return payload;
  } catch (e) {
    return null;
  }
}
