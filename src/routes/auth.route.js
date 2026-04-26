// src/routes/auth.routes.js
const express = require("express");
const {
  login,
  refresh,
  createUser,
} = require("../service/keycloak.service.js");

const router = express.Router();

// 🔹 1. SIGNUP
router.post("/signup", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const data = await createUser({ username, email, password });

    res.json(data);
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(400).json({ error: "Signup failed" });
  }
});

// 🔹 2. LOGIN
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const data = await login(username, password);

    res.json({
      accessToken: data.access_token,
      refreshToken: data.refresh_token,
      expiresIn: data.expires_in,
    });
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(401).json({ error: "Invalid credentials" });
  }
});

// 🔹 3. REFRESH TOKEN
router.post("/refresh", async (req, res) => {
  try {
    const { refreshToken } = req.body;

    const data = await refresh(refreshToken);

    res.json({
      accessToken: data.access_token,
      refreshToken: data.refresh_token,
    });
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(401).json({ error: "Invalid refresh token" });
  }
});

module.exports = router;