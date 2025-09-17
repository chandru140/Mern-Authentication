import express from "express";
import cors from "cors";
import 'dotenv/config';
import cookieParser from "cookie-parser";
import connectDB from "./config/mongodb.js";
import authRoutes from "./routes/authRoutes.js";
import userRouter from "./routes/userRoutes.js";

const app = express();
const port = process.env.PORT || 4000;

// Connect MongoDB
connectDB();

// Middleware
app.use(express.json());
app.use(cookieParser());

const allowedOrigins = ['http://localhost:5173'];
app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      console.warn("Blocked CORS request from:", origin);
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
}));

// Routes
app.get('/', (req, res) => res.send("API is working ✅"));
app.use('/api/auth', authRoutes);
app.use('/api/user', userRouter);

// Global Error Handler (Optional)
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err.message);
  res.status(500).json({ success: false, message: err.message || "Internal Server Error" });
});

// Start Server
app.listen(port, () => {
  console.log(`✅ Server Started on port: ${port}`);
  console.log(`🌐 Running in ${process.env.NODE_ENV || "development"} mode`);
});
