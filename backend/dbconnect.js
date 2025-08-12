const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("dairy_app", "root", "", {
  host: "localhost",
  dialect: "mysql",
  timezone: "+05:30",
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
});

(async () => {
  try {
    await sequelize.authenticate();

    // Create tables if they don't exist
    await sequelize.sync();
    // await sequelize.sync({ alter: true });
    // await sequelize.sync({ force: true });
    // use { force: true } only in development to drop & recreate tables

    console.log("Connection has been established successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
})();

// exports.module = sequelize;
module.exports = sequelize;
