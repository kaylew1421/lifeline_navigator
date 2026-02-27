import express from "express";

const app = express();
app.use(express.json());

app.post("/notify", (req, res) => {
  const { phone, message } = req.body || {};
  console.log("Mock notify:", { phone, message });
  // TODO: integrate with real SMS provider for Vultr-hosted service.
  res.json({ ok: true });
});

const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`Notification service listening on port ${port}`);
});
