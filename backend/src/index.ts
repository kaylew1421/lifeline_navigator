import express from "express";

const app = express();
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ status: "ok", service: "lifeline-backend" });
});

// TODO: add routes for /contacts, /sessions, /triggers etc.

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Backend listening on port ${port}`);
});
