import { Router } from "express";
import {
  getWeather,
  getWeatherAnalytics,
} from "../Controller/weather.controller";

const router = Router();

router.post("/weather", getWeather);

router.get("/analytics/city/:city", getWeatherAnalytics);

export default router;
