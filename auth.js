import express from "express";
import jwt from "jsonwebtoken";
import { PrismaClient } from "@prisma/client";
import crypto from "crypto";

const router = express.Router();
const prisma = new PrismaClient();
const otpStore = {};

router.post("/request-otp", async (req, res) => {
  const { phone } = req.body;
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  otpStore[phone] = otp;
  console.log(`OTP for ${phone}: ${otp}`);
  res.json({ success: true });
});

router.post("/verify-otp", async (req, res) => {
  const { phone, otp } = req.body;
  if (otpStore[phone] !== otp) {
    return res.status(401).json({ error: "Invalid OTP" });
  }
  let user = await prisma.user.findUnique({ where: { phone } });
  if (!user) {
    user = await prisma.user.create({ data: { phone } });
  }
  const accessToken = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
    expiresIn: "15m",
  });
  const refreshToken = crypto.randomBytes(40).toString("hex");
  await prisma.refreshToken.create({ data: { token: refreshToken, userId: user.id } });
  res.cookie("refreshToken", refreshToken, { httpOnly: true, secure: false });
  res.json({ accessToken });
});

export default router;
