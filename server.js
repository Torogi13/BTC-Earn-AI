const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/market", async (req, res) => {
  try {
    // Binance's public market-data host (no API key needed)
    const response = await fetch(
      "https://data-api.binance.vision/api/v3/ticker/price?symbol=BTCUSDT",
      { signal: AbortSignal.timeout(8000) }
    );

    if (!response.ok) {
      throw new Error("Binance returned HTTP " + response.status);
    }

    const data = await response.json();

    res.json({
      pair: "BTC/USDT",
      price: Number(data.price),
      mode: "PAPER",
      liveTrading: false
    });
  } catch (error) {
    console.error("Market fetch failed:", error.message);
    res.status(503).json({ error: "Market data unavailable" });
  }
});

app.listen(PORT, () => {
  console.log("BTC AI Trader running on port " + PORT);
});
