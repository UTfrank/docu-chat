import { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "../utils/jwt.js";
import { prisma } from "../lib/prisma.js";
import { AppError } from "../utils/app-error.js";

export const requireAuth = async (req: Request, res: Response, next: NextFunction) => {
  const authorization = req.headers.authorization;

  if (!authorization || !authorization.startsWith("Bearer ")) {
    return next(new AppError("Authentication Required", 401))
  }

  const token = authorization.split(" ")[1];

  try {
    const payload = await verifyAccessToken(token);
    if (!payload.sub) {
      throw new Error("Missing Subject");
    }

    const userId = Number(payload.sub);
    const user = await prisma.user.findUnique({
      where: {
        id: userId
      },

      select: {
        id: true,
        email: true,
        name: true,
      }
    });

    if (!user) {
      throw new AppError("User nolonger exists", 401);
    }

    req.user = user;
    
    next();
  } catch {
    next(new AppError("Invalid or Expired Token", 401));
  }
}