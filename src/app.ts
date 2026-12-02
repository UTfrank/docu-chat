import express, { Request, Response } from "express";
import productRoutes from "./routes/product.route.js";
import userRoutes from "./routes/user.route.js";
import authRoutes from "./routes/auth.routes.js";
import { errorHandler } from "./middleware/error.middleware.js";

const app = express();
app.use(express.json());

app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);

app.get("/", (req: Request, res: Response) => {
  res.json({
    message: "Hello World!",
  });
});

app.use(errorHandler);

export default app;