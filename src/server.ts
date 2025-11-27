import { app } from "./app.js";
import { connectToMongoDB } from "./config/mongo.js";
import type { HttpError } from "./types/express.type.js";

const port = process.env.PORT || 3000;
(async () => {
  try {
    await connectToMongoDB();
    app.listen(port, () => {
      console.log(`Server running on port ${port} ✅`);
    });
  } catch (err) {
    console.error("‼️ Startup error:", err);
    process.exit(1);
  }
})();

// Handle Unhandled Promise Rejections
process.on("unhandledRejection", (err: HttpError) => {
  console.error("💥 Unhandled Rejection:", err.message);
  process.exit(1);
});
