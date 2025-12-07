import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import multer from "multer";
import fetch from "node-fetch"; // ESM only
import pdfParse from "pdf-parse";
import Stripe from "stripe";
import { createClient } from "@supabase/supabase-js";

const app = express();
const upload = multer();

app.use(cors());
app.use(express.json());

// ENV
const PORT = process.env.PORT || 4000;
const STRIPE_KEY = process.env.STRIPE_SECRET ?? "";
const stripe = new Stripe(STRIPE_KEY);

// Supabase
const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_ANON_KEY!
);

// --- PDF Upload + Parse ---
app.post("/upload-pdf", upload.single("file"), async (req, res) => {
  try {
    const buffer = req.file.buffer;
    const parsed = await pdfParse(buffer);

    res.json({
      text: parsed.text,
      numPages: parsed.numpages
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "PDF parse failed" });
  }
});

// --- Basic health route ---
app.get("/", (req, res) => {
  res.json({ status: "backend running" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
