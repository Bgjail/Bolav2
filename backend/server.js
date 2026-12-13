
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    app: "BOLAV2",
    status: "online",
    message: "Football analysis API is running"
  });
});

app.get("/api/competitions", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.football-data.org/v4/competitions",
      {
        headers: {
          "X-Auth-Token": process.env.FOOTBALL_DATA_TOKEN
        }
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json(data);
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Gagal mengambil data sepak bola" });
  }
});

app.listen(PORT, () => {
  console.log(`BOLAV2 berjalan di port ${PORT}`);
});
