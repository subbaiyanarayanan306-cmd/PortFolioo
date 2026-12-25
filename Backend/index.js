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
  "https://portfolioo-lime-seven.vercel.app",
  "http://localhost:5173",
];

const corsOptions = {
  origin: allowedOrigins,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  optionsSuccessStatus: 204,
};

// CORS must be before routes and rate limiting
// app.use(cors(corsOptions));
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://portfolioo-lime-seven.vercel.app",
    ],
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json({ limit: "10kb" }));

// Health check
app.get("/", (_req, res) => {
  res.send("Portfolio API is running");
});

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

// Contact API rate limiting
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
