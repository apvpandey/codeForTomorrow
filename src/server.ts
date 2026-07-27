import express from "express";
import weatherRoutes from "./routes/weather.routes.js";

const app = express();

app.use(express.json());

app.use("/api/v1/", weatherRoute);

const PORT = 5000;

app.listen(PORT, () => {
  console.log("Server is connected");
});
