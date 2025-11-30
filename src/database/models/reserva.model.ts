import { DataTypes, Model, Optional, Sequelize } from "sequelize";
import { Espacio } from "../../database/models/espacio.model";

export interface ReservaAttributes {
  id: number;
  espacioId: number;
  emailCliente: string;
  fechaReserva: string;
  horaInicio: string;
  horaFin: string;
}

export interface ReservaCreationAttributes extends Optional<
  ReservaAttributes,
  "id"
> {}

export class Reserva
  extends Model<ReservaAttributes, ReservaCreationAttributes>
  implements ReservaAttributes
{
  public id!: number;
  public espacioId!: number;
  public emailCliente!: string;
  public fechaReserva!: string;
  public horaInicio!: string;
  public horaFin!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

export function initReservaModel(sequelize: Sequelize) {
  Reserva.init(
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      espacioId: { type: DataTypes.INTEGER, allowNull: false },
      emailCliente: { type: DataTypes.STRING, allowNull: false },
      fechaReserva: { type: DataTypes.DATEONLY, allowNull: false },
      horaInicio: { type: DataTypes.STRING, allowNull: false },
      horaFin: { type: DataTypes.STRING, allowNull: false },
    },
    {
      sequelize,
      tableName: "reservas",
    }
  );

  // Association con Espacio
  Reserva.belongsTo(Espacio, { foreignKey: "espacioId", as: "espacio" });
  Espacio.hasMany(Reserva, {
    foreignKey: "espacioId",
    as: "reservas",
  });

  return Reserva;
}
