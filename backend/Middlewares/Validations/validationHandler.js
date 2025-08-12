const { validationResult } = require("express-validator");

exports.ValidateHandler = (req, res, next) => {
  const errors = validationResult(req);
  //   console.log(errors);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      error: errors.array(),
    });
  }
  next();
};
