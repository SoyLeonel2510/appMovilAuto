import { DataTypes } from "sequelize";
import { sequelize } from "../db/conexion.js";

export const ReservaModel = sequelize.define(
  "reserva",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    dias:{
        type: DataTypes.STRING,
        allowNull: true,
    },
    fechainicio: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    fechafin: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    auto: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    totalapagar: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    metodopago: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    state: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    timestamps: false,
  }
);
