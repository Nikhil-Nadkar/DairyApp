const { DataTypes } = require("sequelize");
const sequelize = require("../dbconnect");
const Dairy = require("../Models/dairy");

const User = sequelize.define(
  "user",
  {
    tenant_id: {
      type: DataTypes.STRING,
      references: {
        model: Dairy,
        key: "dairyTenant_id",
      },
    },
    userName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    userPassword: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    userRole: {
      type: DataTypes.ENUM("user", "admin"),
      allowNull: false,
      defaultValue: "user",
    },
  },
  {
    timestamps: true,
  }
);

User.belongsTo(Dairy, {
  foreignKey: "tenant_id",
  targetKey: "dairyTenant_id",
});

module.exports = User;
