import { Router } from "express";
import { pool } from "./db.js";

const router = Router();

router.get("/usuarios", (req, res) => {
  res.send("estoy en usuarios🧔");
});
router.get("/usuarios/:id", (req, res) => {
  const { id } = req.params;
  res.send(`estoy en el usuario ${id} 🧔`);
});
router.post("/usuarios", (req, res) => {
  res.send("CREANDO usuario🧔");
});
router.delete("/usuarios/:id", (req, res) => {
  res.send("eliminando usuario🧔 ${id}");
});
router.put("/usuarios/:id", (req, res) => {
  res.send("UPDATE🧔");
});
export default router;
