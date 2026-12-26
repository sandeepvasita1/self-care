
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/connection");
const patientRoutes = require("./routes/PatientRoutes");
const doctorRoutes= require("./routes/DoctorRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/patient", patientRoutes);
app.use("/doctor", doctorRoutes);

app.get("/", (req, res) => {
  res.send("Self-Care Backend Running");
});

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
