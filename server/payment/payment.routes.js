const router = require("express").Router();
const controller = require("./payment.controller");

router.post("/create", controller.createPayment);

module.exports = router;