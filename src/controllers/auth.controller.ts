import { Request, Response } from "express";
import { registerUser, loginUser } from "../services/auth.service.js"

export const register = async (req: Request, res: Response) => {
  const user = await registerUser(req.body);

  res.status(201).json({
    message: "User registered successfully",
    user,
  })
}

export const login = async (req: Request, res: Response) => {
  const user = await loginUser(req.body);

  res.status(200).json({
    message: "User logged in successfully",
    ...user,
  });
};

export const getMe = async (req: Request, res: Response) => {
  res.json({
    user: req.user
  })
}