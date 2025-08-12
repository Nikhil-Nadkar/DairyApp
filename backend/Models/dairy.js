const { DataTypes } = require("sequelize");
const sequelize = require("../dbconnect");
// const User = require("../Models/user");

const Dairy = sequelize.define(
  "dairy",
  {
    dairyTenant_id: {
      type: DataTypes.STRING,
      // allowNull: false,
      unique: true,
    },
    dairyName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    dairyAddress: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    timestamps: true,
    hooks: {
      beforeCreate: async (dairy, options) => {
        let orgName = dairy.dairyName.toLowerCase().replace(/\s+/g, "-");
        const { nanoid } = await import("nanoid");
        dairy.dairyTenant_id = `${orgName}_${nanoid(8)}`;
      },
    },
  }
);

// Dairy.hasMany(User, {
//   foreignKey: "tenant_id",
//   sourceKey: "dairyTenant_id",
// });
module.exports = Dairy;
