import { prisma } from "../lib/prisma.js";
import { RegisterInput, LoginInput } from "../schemas/auth.schema.js";
import { hashPassword, verifyPassword } from "../utils/password.js";
import { createAccessToken } from "../utils/jwt.js";
import { AppError } from "../utils/app-error.js";

export const registerUser = async (input: RegisterInput) => {
  const existingUser = await prisma.user.findUnique({
    where: {
      email: input.email,
    },
  });

  if (existingUser) throw new AppError("Email already exists", 400);

  const passwordHash = await hashPassword(input.password);

  const user = await prisma.user.create({
    data: {
      name: input.name,
      email: input.email,
      passwordHash,
    },

    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return user;
};

export const loginUser = async (input: LoginInput) => {
  const user = await prisma.user.findUnique({
    where: {
      email: input.email
    }
  });

  if (!user) throw new AppError("Invalid email or password", 401);

  const isPassword = await verifyPassword(user.passwordHash, input.password);

  if (!isPassword) throw new AppError("Invalid email or password", 401);

  const accessToken = await createAccessToken(user.id);

  if (!accessToken) throw new AppError("Invalid access token", 500);

  return {
    accessToken,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
    }
  }
}