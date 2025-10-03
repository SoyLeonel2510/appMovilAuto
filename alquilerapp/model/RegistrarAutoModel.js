import { DataTypes } from "sequelize";
import { sequelize } from "../db/conexion.js";
import { UserModel } from "./UserModel.js";

export const RegistrarAutoModel = sequelize.define(
  "registroauto",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    image:{
        type: DataTypes.STRING,
        allowNull: true,
    },
    modelo: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    marca: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    year: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    placa: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    color: {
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

/*UserModel.hasMany(RegistrarAutoModel, { foreignKey: "users_id" });
RegistrarAutoModel.belongsTo(UserModel, { foreignKey: "users_id" });*/