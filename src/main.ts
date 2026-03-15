import express from "express";
import path from "path";

const app = express();

app.get("/", (_, res) => {
  res.send("Hello, World!");
});

app.post("/post-endpoint", (_, res) => {
  res.send("POST request received!");
});

// safely calculate the absolute path to the 'public' directory
const publicDirPath = path.join(process.cwd(), "public");

app.use("/public", express.static(publicDirPath));

const PORT = process.env.PORT ?? 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});
