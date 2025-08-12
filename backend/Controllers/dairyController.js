const Dairy = require("../Models/dairy");

exports.RegistorDairy = async (req, res) => {
  try {
    const { dairyName, dairyAddress } = req.body;

    await Dairy.create({
      dairyName,
      dairyAddress,
    });

    return res.status(201).json({
      success: true,
      message: "Dairy Registor successfully.",
    });
  } catch (error) {
    console.error("Error creating dairy:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while registering dairy",
    });
  }
};
