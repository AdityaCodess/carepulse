const Service = require("../models/Service");

exports.getServices = async (req, res, next) => {
  try {
    const services = await Service.find().sort({ title: 1 });
    res.json(services);
  } catch (err) {
    next(err);
  }
};