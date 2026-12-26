require("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./config/db");
const cookieParser = require("cookie-parser");
const authRouter = require("./routes/auth.routes");
const { errorHandler } = require("./middlewares/error.middleware");
const { notFoundHandler } = require("./middlewares/notFound.middleware");
const driverRouter = require("./routes/driver.routes");
const uploadRoutes = require("./routes/upload.routes");

const app = express();
const PORT = process.env.PORT || 8000;

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.get("/", (_req, res) => {
  res.status(200).json({
    status: "OK",
  });
});

app.get("/health", async (_req, res) => {
  try {
    const result = await db.query("SELECT NOW() AS current_time");
    res.status(200).json({
      status: "OK",
      dbTime: result.rows[0].current_time,
    });
  } catch (error) {
    console.error("Database health check failed:", error.message);
    res.status(500).json({
      status: "ERROR",
      message: error.message,
    });
  }
});

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/drivers", driverRouter);
app.use("/api/v1/uploads", uploadRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => console.log(`Server started at port: ${PORT}`));
