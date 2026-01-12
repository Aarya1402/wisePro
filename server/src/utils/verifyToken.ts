import jwt from "jsonwebtoken";


interface JwtPayload {
    userId: number;
    email?: string;
    iat?: number;
    exp?: number;
}

export async function verifyToken(token: string): Promise<JwtPayload> {
    if (!token) throw new Error("No token provided");
    token = token.split(" ")[1];



    const secret = process.env.JWT_SECRET;
    if (!secret) throw new Error("JWT secret not configured");

    // Clean token to remove leading/trailing whitespace and extra quotes
    token = token.trim().replace(/['"]+/g, '');  // Removes quotes if any

    return new Promise((resolve, reject) => {
        try {
            // Decode the token first to check if it's expired
            const decoded = jwt.decode(token) as JwtPayload | null;

            const verified = jwt.verify(token, secret, {
                algorithms: ["HS256"],
            }) as JwtPayload;
            resolve(verified);
        } catch (err: unknown) {
            if (err instanceof jwt.TokenExpiredError) {
                console.error("Token has expired");
                reject(new Error("Token has expired"));
            } else if (err instanceof Error) {
                console.error("Invalid token:", err.message);
                reject(new Error("Invalid token"));
            } else {
                console.error("Unknown token verification error:", err);
                reject(new Error("Invalid token"));
            }
        }
    });
};


export default verifyToken;