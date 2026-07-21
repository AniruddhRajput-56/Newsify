import axios from "axios";

const API_KEY = process.env.GNEWS_API_KEY;

const apiClient = axios.create({
  baseURL: "https://gnews.io/api/v4",
  timeout: 10000,
});

export const fetchNews = async ({
  
  type = "latest",
  category = "general",
  query = "",
  language = "en",
}) => {
  if (!API_KEY) {
    throw new Error("GNews API key is missing. Add it to your .env file or set window.__GNEWS_API_KEY__.");
  }

  try {
    let endpoint = "";
    let params = {
      apikey:API_KEY,
      lang: language,
      country: "in",
      max: 10,
    };

    switch (type) {
      case "latest":
        endpoint = "/top-headlines";
        break;

      case "category":
        endpoint = "/top-headlines";
        params.category = category;
        break;

      case "search":
        endpoint = "/search";
        params.q = query;
        break;

      default:
        endpoint = "/top-headlines";
    }

    const { data } = await apiClient.get(endpoint, {
      params,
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
          throw new Error(error.response.data?.errors?.[0] || "API Error");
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
  {
    code: "en",
    name: "English",
  },
  {
    code: "hi",
    name: "हिंदी",
  },
  {
    code: "gu",
    name: "Gujarati",
  },
];