import { SignJWT, jwtVerify } from "jose";
import { env } from "../config/env.js";

const secret = new TextEncoder().encode(env.jwtSecret);
const issuer = "docu-chat";
const audience = "docu-chat-api";

export const createAccessToken = async (userId: number): Promise<string> => {
  return new SignJWT({})
  .setProtectedHeader({ alg: "HS256" })
  .setSubject(String(userId))
  .setIssuer(issuer)
  .setAudience(audience)
  .setIssuedAt()
  .setExpirationTime("1h")
  .sign(secret);
};

export const verifyAccessToken = async (token: string) => {
  const { payload } = await jwtVerify(token, secret, {
    algorithms: ["HS256"],
    issuer,
    audience
  });
  return payload;
};