import express from "express";
import cors from "cors";
import routes from "./modules/routes";
import { requireApiKey } from "./middleware/apiKey.middleware";
import { errorMiddleware } from "./middleware/error.middleware";

const app = express();

app.use(cors());
app.use(express.json());

// Autenticación básica por API KEY
app.use(requireApiKey);

app.get("/", (req, res) => {
  res.json({ message: "API funcionando 🚀" });
});

// Rutas de la aplicación
app.use("/api", routes);

// Manejo global de errores
app.use(errorMiddleware);

export default app;
