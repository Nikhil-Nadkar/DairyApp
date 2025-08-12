const { body } = require("express-validator");

exports.DairyRegistor = [
  body("dairyName").notEmpty().withMessage("Name is Requried"),
  body("dairyAddress")
    .isLength({ min: 5 })
    .withMessage("Address must be at least 6 characters"),
];
