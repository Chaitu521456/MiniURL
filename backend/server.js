const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./db");
const urlRoutes = require("./urlRoutes");
const cron = require("node-cron");
const Url = require("./Url");

dotenv.config();
connectDB();

const app = express();

app.use(cors({
  origin: "*"
}));
app.use(express.json());

app.use("/", urlRoutes);

cron.schedule("0 0 1 * *", async () => {
  console.log("Running monthly cleanup...");

  try {
    const result = await Url.deleteMany({
      expiryDate: { $lt: new Date() }
    });

    console.log(`Deleted ${result.deletedCount} expired URLs`);
  } catch (err) {
    console.error("Cleanup error:", err);
  }
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
