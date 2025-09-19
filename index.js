import express from "express";
import cors from "cors";
const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/zones", (req,res) => {
  res.json({
    zones: [
      { id: 'zone-1', name: 'North Field', geojson: { type:'Polygon', coordinates: [] } }
    ]
  });
});

app.post("/api/ai/irrigation", (req,res) => {
  const { lat, lon } = req.body;
  // simple rule-based suggestion
  const suggestion = { action: 'irrigate', amount_mm: 10, reason: 'soil moisture low' };
  res.json({ suggestion });
});

const PORT = process.env.PORT || 4200;
app.listen(PORT, ()=> console.log(`ZoneMap-AI backend running on ${PORT}`));
