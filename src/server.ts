import app from "./app";
import { env } from "./config/env";
import { sequelize } from "./config/db";

const PORT = env.PORT || 3000;

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log("✔ Base de datos conectada");

    await sequelize.sync();
    console.log("✔ Modelos sincronizados");

    app.listen(PORT, () => {
      console.log(`🚀 Servidor escuchando en http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("❌ Error al iniciar el servidor", err);
    process.exit(1);
  }
}

startServer();
