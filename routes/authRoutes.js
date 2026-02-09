const express = require("express");
const { OAuth2Client } = require("google-auth-library");
const User = require("../models/User");

const router = express.Router();
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// Google Login
router.post("/google-login", async (req, res) => {
  try {
    const { token } = req.body;
    console.log("Received token:", token); // Debug log

    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID
    });

    const payload = ticket.getPayload();
    const { email, name } = payload;

    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({ name, email });
    }

    // create session
    req.session.userId = user._id;

    res.json({ message: "Login successful" });
  } catch (error) {
    res.status(401).json({ message: "Google authentication failed" });
  }
});


// after logout go to home page
router.get("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ message: "Logout failed" });
    }

    res.clearCookie("connect.sid");
    res.redirect("/HomePage");
  });
});

module.exports = router;


