import axios from "axios";

export default async function handler(req, res) {
  // CORS Headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  // Handle preflight request
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  try {
    const {
      type = "latest",
      category = "general",
      query = "",
      language = "en",
    } = req.query;

    let endpoint = "";
    let params = {
      apikey: process.env.GNEWS_API_KEY,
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

    const { data } = await axios.get(
      `https://gnews.io/api/v4${endpoint}`,
      { params }
    );

    return res.status(200).json(data);

  } catch (error) {
    console.error(error.response?.data || error.message);

    return res.status(error.response?.status || 500).json({
      error: error.message,
      details: error.response?.data,
    });
  }
}