const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

// Pi API key will come from Render (not GitHub)
const PI_API_KEY = process.env.PI_API_KEY;

// Test route
app.get("/", (req, res) => {
  res.send("Pi Backend is running");
});

// Verify Pi payment
app.post("/verify-payment", async (req, res) => {
  const { paymentId } = req.body;

  try {
    const response = await axios.get(
      `https://api.minepi.com/v2/payments/${paymentId}`,
      {
        headers: {
          Authorization: `Key ${PI_API_KEY}`
        }
      }
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Render uses this port
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
