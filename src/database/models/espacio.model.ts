import { DataTypes, Model, Sequelize, Optional } from "sequelize";

export interface EspacioAttributes {
  id: number;
  nombre: string;
  ubicacion: string;
  capacidad: number;
  descripcion?: string | null;
}

export interface EspacioCreationAttributes extends Optional<
  EspacioAttributes,
  "id"
> {}

export class Espacio
  extends Model<EspacioAttributes, EspacioCreationAttributes>
  implements EspacioAttributes
{
  public id!: number;
  public nombre!: string;
  public ubicacion!: string;
  public capacidad!: number;
  public descripcion!: string | null;
}

export function initEspacioModel(sequelize: Sequelize) {
  Espacio.init(
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      nombre: { type: DataTypes.STRING, allowNull: false },
      ubicacion: { type: DataTypes.STRING, allowNull: false },
      capacidad: { type: DataTypes.INTEGER, allowNull: false },
      descripcion: { type: DataTypes.STRING, allowNull: true },
    },
    { sequelize, tableName: "espacios" }
  );

  return Espacio;
}
