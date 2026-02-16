import express from "express";
import userRoutes from "./routes.js";

const app = express();
app.use(userRoutes);
app.listen(4000, () => {
  console.log("CORRIENDO EN PUERTO 4000");
});
