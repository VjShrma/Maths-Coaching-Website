const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const { ADMIN_EMAIL, ADMIN_PASSWORD, JWT_SECRET } = process.env;

if (!ADMIN_EMAIL || !ADMIN_PASSWORD || !JWT_SECRET) {
  console.error("Missing ADMIN_EMAIL, ADMIN_PASSWORD or JWT_SECRET in the environment.");
}

// The password is hashed in memory when the server starts.
// It is never written in the code.
const ADMIN_PASSWORD_HASH = ADMIN_PASSWORD ? bcrypt.hashSync(ADMIN_PASSWORD, 10) : null;

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Email and password required" });
    }

    if (!ADMIN_EMAIL || !ADMIN_PASSWORD_HASH || !JWT_SECRET) {
      return res.status(500).json({ success: false, message: "Server is not configured" });
    }

    const emailOk = String(email).trim().toLowerCase() === ADMIN_EMAIL.trim().toLowerCase();
    const passwordOk = await bcrypt.compare(String(password), ADMIN_PASSWORD_HASH);

    if (!emailOk || !passwordOk) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    const token = jwt.sign({ email: ADMIN_EMAIL, role: "admin" }, JWT_SECRET, { expiresIn: "24h" });

    res.json({ success: true, message: "Login successful", token });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;