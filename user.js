import express from "express";
import { PrismaClient } from "@prisma/client";
import auth from "../middleware/auth.js";

const router = express.Router();
const prisma = new PrismaClient();

router.get("/:id", auth, async (req, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.params.id } });
  res.json(user);
});

router.put("/:id", auth, async (req, res) => {
  const updated = await prisma.user.update({
    where: { id: req.params.id },
    data: req.body,
  });
  res.json(updated);
});

export default router;
