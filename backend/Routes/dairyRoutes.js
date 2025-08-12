const { RegistorDairy } = require("../Controllers/dairyController");
const { DairyRegistor } = require("../Middlewares/Validations/validateRules");
const {
  ValidateHandler,
} = require("../Middlewares/Validations/validationHandler");

const router = require("express").Router();

router.post("/registor", DairyRegistor, ValidateHandler, RegistorDairy);

module.exports = router;
