const express = require("express");

const app = express();
const port = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("node-pnpm-basic (Node.js + Express, pnpm ile kuruldu)");
});

app.listen(port, () => {
  console.log(`node-pnpm-basic listening on port ${port}`);
});
