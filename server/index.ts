import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";
import { subscribeToEmails } from "./email.js";
import { initializeEmailScheduler } from "./scheduler.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const server = createServer(app);

  // Middleware
  app.use(express.json());

  // Serve static files from dist/public in production
  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");

  app.use(express.static(staticPath));

  // API Routes
  app.post("/api/subscribe-emails", async (req, res) => {
    try {
      const { email1, email2, notificationTime, timezone } = req.body;

      const result = await subscribeToEmails({
        email1,
        email2,
        notificationTime,
        timezone,
      });

      res.json(result);
    } catch (error) {
      console.error("Error in subscribe-emails endpoint:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  });

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Handle client-side routing - serve index.html for all routes
  app.get("*", (_req, res) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });

  const port = process.env.PORT || 3000;

  server.listen(port, () => {
    console.log(`🎄 Server running on http://localhost:${port}/`);

    // Initialize email scheduler
    initializeEmailScheduler();
  });
}

startServer().catch(console.error);
