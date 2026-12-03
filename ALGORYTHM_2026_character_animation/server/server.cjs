
const express = require("express");
const cors = require("cors");
const path = require("path");
const crypto = require("crypto");
const { google } = require("googleapis");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  ...(process.env.FRONTEND_URL
    ? process.env.FRONTEND_URL.split(",").map(url => url.trim())
    : [])
];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  }
}));

app.use(express.json());

const PORT = process.env.PORT || 5000;
const SPREADSHEET_ID = process.env.GOOGLE_SHEET_ID;

// Each event ID is connected to its own Google Sheets tab.
const eventSheets = {
  prompt: { sheet: "PE", title: "Prompt Engineering" },
  debugging: { sheet: "LOD", title: "Light Out - Decode the Msg" },
  chess: { sheet: "Chess", title: "Chess" },
  hunt: { sheet: "Hunt", title: "Digital Treasure Hunt" },
  housie: { sheet: "Housie", title: "Tech Housie" },
  "guess-object": { sheet: "Imposter", title: "Guess the Imposter" },
  memory: { sheet: "Memory", title: "Memory Experiment" },
  color: { sheet: "Colortrap", title: "Vecna's Color Trap" },
  freefire: { sheet: "Freefire", title: "E-Sports: Free Fire" },
  bgmi: { sheet: "BGMI", title: "E-Sports: BGMI" }
};

const credentials = process.env.GOOGLE_SERVICE_ACCOUNT_JSON
  ? JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_JSON)
  : null;

const auth = new google.auth.GoogleAuth({
  ...(credentials
    ? { credentials }
    : { keyFile: path.join(__dirname, "service-account.json") }),
  scopes: ["https://www.googleapis.com/auth/spreadsheets"]
});

const sheets = google.sheets({ version: "v4", auth });

// Test whether the backend is running.
app.get("/", (req, res) => {
  res.send("ALGORHYTHM 2026 backend is running!");
});

// Receive registration and save it to the correct sheet.
app.post("/api/register", async (req, res) => {
  try {
    const {
      eventId,
      name,
      email,
      phone,
      classdept,
      team,
      payment,
      transaction
    } = req.body;

    if (!eventId || !eventSheets[eventId]) {
      return res.status(400).json({
        success: false,
        message: "Invalid event selected."
      });
    }

    if (
      !name?.trim() ||
      !email?.trim() ||
      !phone?.trim() ||
      !classdept?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields."
      });
    }

    if (!["cash", "online"].includes(payment)) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment method."
      });
    }

    if (payment === "online" && !transaction?.trim()) {
      return res.status(400).json({
        success: false,
        message: "UPI transaction reference is required."
      });
    }

    const selectedEvent = eventSheets[eventId];
    const registrationId =
      `ALGO26-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;

    const paymentStatus =
      payment === "cash"
        ? "Pay at venue"
        : "Reference submitted, verification pending";

    const registrationDate = new Date().toISOString();

    const row = [
      registrationId,
      name.trim(),
      email.trim(),
      phone.trim(),
      classdept.trim(),
      selectedEvent.title,
      team?.trim() || "",
      payment === "cash" ? "Cash at venue" : "Online UPI",
      payment === "online" ? transaction.trim() : "",
      paymentStatus,
      registrationDate
    ];

    await sheets.spreadsheets.values.append({
      spreadsheetId: SPREADSHEET_ID,
      range: `'${selectedEvent.sheet}'!A:K`,
      valueInputOption: "RAW",
      insertDataOption: "INSERT_ROWS",
      requestBody: {
        values: [row]
      }
    });

    return res.status(201).json({
      success: true,
      message: "Registration saved successfully!",
      registrationId,
      event: selectedEvent.title
    });

  } catch (error) {
    console.error("Registration error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Registration could not be saved. Please try again."
    });
  }
});

if (!SPREADSHEET_ID) {
  throw new Error("GOOGLE_SHEET_ID is missing from server/.env");
}

app.listen(PORT, () => {
  console.log(`ALGORHYTHM backend running at http://localhost:${PORT}`);
});
