import jwt from "jsonwebtoken";
import { env } from "../config/env";

interface JwtPayload {
    userId: number;
    email?: string;
    iat?: number;
    exp?: number;
}

export async function verifyToken(token: string): Promise<JwtPayload> {
    if (!token) throw new Error("No token provided");
    token = token.split(" ")[1];
    console.log("Token without 'Bearer' prefix:", token);



    const secret = env.JWT_SECRET || process.env.JWT_SECRET;
    if (!secret) throw new Error("JWT secret not configured");

    console.log("Verifying token:", token);
    console.log("Using secret:", secret);
    // Clean token to remove leading/trailing whitespace and extra quotes
    token = token.trim().replace(/['"]+/g, '');  // Removes quotes if any
    console.log("Cleaned token:", token);

    return new Promise((resolve, reject) => {
        try {
            // Decode the token first to check if it's expired
            const decoded = jwt.decode(token) as JwtPayload;
            console.log("Decoded token:", decoded);

            const verified = jwt.verify(token, secret, { algorithms: ['HS256'] }) as JwtPayload;
            console.log("Verified token payload:", verified);
            resolve(verified);
        } catch (err: any) {
            if (err.name === 'TokenExpiredError') {
                console.error('Token has expired');
                reject(new Error('Token has expired'));
            } else {
                console.error('Invalid token:', err.message);
                reject(new Error('Invalid token'));
            }
        }
    });
};


export default verifyToken;