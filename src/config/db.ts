import { Sequelize } from "sequelize";
import { env } from "./env";
import { initEspacioModel } from "../database/models/espacio.model";
import { initReservaModel } from "../database/models/reserva.model";

export const sequelize = new Sequelize(env.DB_NAME, env.DB_USER, env.DB_PASS, {
  host: env.DB_HOST,
  dialect: "mariadb",
  port: env.DB_PORT,
  logging: false,
});

// Inicializar modelos
export const Espacio = initEspacioModel(sequelize);
export const Reserva = initReservaModel(sequelize);

// Relaciones
Espacio.hasMany(Reserva, { foreignKey: "espacioId", onDelete: "CASCADE" });
Reserva.belongsTo(Espacio, { foreignKey: "espacioId" });
