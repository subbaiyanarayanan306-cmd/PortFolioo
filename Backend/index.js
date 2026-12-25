
import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import rateLimit from "express-rate-limit";
import contactRoutes from "./routes/contact.js";

const app = express();

app.set("trust proxy", 1);

// Allowed frontend domains
const allowedOrigins = [
  "http://localhost:5173",
  "https://portfolioo-lime-seven.vercel.app",
  "https://portfolioo-alu9xo95y-subbaiyanarayanan306-cmds-projects.vercel.app",
  "https://portfolioo-9k38weie8-subbaiyanarayanan306-cmds-projects.vercel.app"
];

// CORS configuration
// CORS configuration
const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: false,
};

app.use(cors(corsOptions));

// Handle preflight requests
app.options(/.*/, cors(corsOptions));

// Handle preflight requests
app.options(/.*/, cors());

// Parse JSON
app.use(express.json({ limit: "10kb" }));

// Health check routes
app.get("/", (_req, res) => {
  res.send("Portfolio API is running");
});

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

// Contact API rate limiter
app.use(
  "/api/contact",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      error: "Too many messages. Please try again later.",
    },
  })
);

// Contact routes
app.use("/api/contact", contactRoutes);

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ error: "Not found" });
});

// Server port
const PORT = process.env.PORT || 5000;

// MongoDB connection
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected");

    app.listen(PORT, () => {
      console.log(`API running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  });
