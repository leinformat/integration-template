import express from "express";
import cors from "cors";
import morgan from "morgan";
import { config } from "./config/env.config.js";
import objectRoutes from "./routes/object.routes.js";
import HubSpotService from "./services/hubspot/hubspot.service.js";

const app = express();

app.use(morgan("dev"));
app.use(cors());
app.use(express.json());

async function start() {
  try {
    // Dependencies
    const dependencies = {
      HubSpotService
    };

    // Health Check Route
    app.get("/api/v1", (req, res) => {
      res.status(200).json({
        success: true,
        message: "🚀 HTTPS server is running correctly!",
        timestamp: new Date().toISOString(),
      });
    });

    // Routes injected with dependencies
    app.use("/api/v1/:objectType", objectRoutes(dependencies));

    app.listen(config.PORT, () =>
      console.log(`🚀 Server running on http://localhost:${config.PORT}`)
    );
  } catch (err) {
    console.error("❌ Error starting server:", err);
    process.exit(1);
  }
}

start();