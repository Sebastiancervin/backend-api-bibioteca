import express from "express";
import cors from "cors";
import hbs from "hbs";

import librosRoutes from "./routes/libro.routes.js";
import autoresRoutes from "./routes/autores.routes.js";
import categoriasRoutes from "./routes/categorias.routes.js";
import usuariosRoutes from "./routes/usuarios.routes.js";
import prestamosRoutes from "./routes/prestamos.routes.js";
import { errorHandler } from "./middlewares/error.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());

app.set("view engine", "hbs");

app.use("/api/libros", librosRoutes);
app.use("/api/autores", autoresRoutes);
app.use("/api/categorias", categoriasRoutes);
app.use("/api/usuarios", usuariosRoutes);
app.use("/api/prestamos", prestamosRoutes);
app.use(errorHandler);

app.get("/", (req, res) => {
  res.render("docs");
});



export default app;