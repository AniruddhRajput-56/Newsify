
import axios from "axios";

const apiClient = axios.create({
  baseURL: "/api",
  timeout: 10000,
});

export const fetchNews = async ({
  type = "latest",
  category = "general",
  query = "",
  language = "en",
}) => {
  try {
    const { data } = await apiClient.get("/news", {
      params: {
        type,
        category,
        query,
        language,
      },
    });

    return data;
  } catch (error) {
    if (error.response) {
      switch (error.response.status) {
        case 400:
          throw new Error("Bad Request");
        case 401:
          throw new Error("Invalid API Key");
        case 403:
          throw new Error("Daily API Limit Reached");
        case 429:
          throw new Error("Too Many Requests");
        case 500:
          throw new Error("Server Error");
        default:
          throw new Error("API Error");
      }
    }

    throw new Error("Network Error");
  }
};

export const NEWS_CATEGORIES = [
  "general",
  "world",
  "nation",
  "business",
  "technology",
  "entertainment",
  "sports",
  "science",
  "health",
];

export const SUPPORTED_LANGUAGES = [
  { code: "en", name: "English" },
  { code: "hi", name: "हिंदी" },
  { code: "gu", name: "Gujarati" },
];