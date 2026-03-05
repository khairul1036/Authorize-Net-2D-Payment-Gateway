require("dotenv").config();
const express = require("express");
const cors = require("cors");

const paymentRoutes = require("./payment/payment.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/payment", paymentRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});