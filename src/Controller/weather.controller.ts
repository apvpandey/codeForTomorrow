import { Request, Response } from "express";

const API_KEY = "c7c8e58a55a2e46c48c2db63272e2454";
const BASE_URL = "https://api.weatherapi.com/v1";

export const getWeather = async (req: Request, res: Response) => {
  try {
    const { city } = req.body;

    if (!city) {
      return res.status(400).json({
        success: false,
        message: "City is required",
      });
    }

    const url = `${BASE_URL}/current.json?key=${API_KEY}&q=${city}&aqi=no`;

    const response = await fetch(url);

    if (!response.ok) {
      return res.status(response.status).json({
        success: false,
        message: "error in  fetch data",
      });
    }

    const data = await response.json();

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getWeatherAnalytics = async (req: Request, res: Response) => {
  try {
    const { city } = req.params;

    const url = `${BASE_URL}/forecast.json?key=${API_KEY}&q=${city}&days=5&aqi=no&alerts=no`;

    const response = await fetch(url);

    if (!response.ok) {
      return res.status(response.status).json({
        success: false,
        message: "error in  fetch data",
      });
    }

    const data = await response.json();

    const forecastDays = data.forecast.forecastday;

    const temperatures = forecastDays.map((day: any) => day.day.avgtemp_c);

    const minTemp = Math.min(...temperatures);
    const maxTemp = Math.max(...temperatures);

    const warning =
      data.current.temp_c > 35 ? "Temperature exceeds 35°C" : "No Warning";

    return res.status(200).json({
      city: data.location.name,
      currentTemperature: data.current.temp_c,
      minForecastTemperature: minTemp,
      maxForecastTemperature: maxTemp,
      warning,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
