// backend/src/server.ts

import "dotenv/config";
import { createApp } from "./app.js";

const DEFAULT_PORT = 5174;


const port = Number(process.env.PORT || DEFAULT_PORT);

const app = createApp();

app.listen(port, () => {
  console.log(`✅ API running on http://localhost:${port}`);
});
