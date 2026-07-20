import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import NewsCard from "../components/NewsCard";
import Loader from "../components/Loader";
import SearchBar from "../components/SearchBar";
import { fetchNews } from "../api/newsApi";
import dummyNews from "../data/dummyNews";

function Home({ language }) {
  const { category, query } = useParams();
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [pageTitle, setPageTitle] = useState("Latest News");

  useEffect(() => {
    fetchNewsData();
  }, [category, query, language]);

  const getDummyNews = () => {
    let filteredNews = [...dummyNews];

    if (query) {
      filteredNews = filteredNews.filter(
        (item) =>
          item.title?.toLowerCase().includes(query.toLowerCase()) ||
          item.description?.toLowerCase().includes(query.toLowerCase()) ||
          item.hiTitle?.includes(query) ||
          item.hiDescription?.includes(query) ||
          item.guTitle?.includes(query) ||
          item.guDescription?.includes(query)
      );
    } else if (category) {
      filteredNews = filteredNews.filter((item) => item.category === category);
    }

    return filteredNews;
  };

  const fetchNewsData = async () => {
    setLoading(true);
    setError("");
    setNews([]);

    try {
      let response;

      if (query) {
        setPageTitle(
          language === "hi"
            ? `खोज परिणाम : ${query}`
            : language === "gu"
            ? `શોધ પરિણામ : ${query}`
            : `Search Results : ${query}`
        );

        response = await fetchNews({
          type: "search",
          query,
          language
        });
      } else if (category) {
        const titles = {
          general:
            language === "hi"
              ? "सामान्य समाचार"
              : language === "gu"
              ? "સામાન્ય સમાચાર"
              : "General News",
          world:
            language === "hi"
              ? "विश्व समाचार"
              : language === "gu"
              ? "વિશ્વ સમાચાર"
              : "World News",
          nation:
            language === "hi"
              ? "राष्ट्रीय समाचार"
              : language === "gu"
              ? "રાષ્ટ્રીય સમાચાર"
              : "Nation News",
          business:
            language === "hi"
              ? "व्यापार समाचार"
              : language === "gu"
              ? "બિઝનેસ સમાચાર"
              : "Business News",
          technology:
            language === "hi"
              ? "प्रौद्योगिकी समाचार"
              : language === "gu"
              ? "ટેકનોલોજી સમાચાર"
              : "Technology News",
          entertainment:
            language === "hi"
              ? "मनोरंजन समाचार"
              : language === "gu"
              ? "મનોરંજન સમાચાર"
              : "Entertainment News",
          sports:
            language === "hi"
              ? "खेल समाचार"
              : language === "gu"
              ? "રમતગમત સમાચાર"
              : "Sports News",
          science:
            language === "hi"
              ? "विज्ञान समाचार"
              : language === "gu"
              ? "વિજ્ઞાન સમાચાર"
              : "Science News",
          health:
            language === "hi"
              ? "स्वास्थ्य समाचार"
              : language === "gu"
              ? "આરોગ્ય સમાચાર"
              : "Health News",
        };

        setPageTitle(titles[category] || "Latest News");

        response = await fetchNews({
          type: "category",
          category,
          language
        });
      } else {
        setPageTitle(
          language === "hi"
            ? "नवीनतम समाचार"
            : language === "gu"
            ? "તાજા સમાચાર"
            : "Latest News"
        );

        response = await fetchNews({
          type: "latest",
          language
        });
      }

      if (response?.articles?.length > 0) {
        setNews(response.articles);
      } else {
        setNews(getDummyNews());
        setError(
          language === "hi"
            ? "डेमो समाचार दिखाए जा रहे हैं।"
            : language === "gu"
            ? "ડેમો સમાચાર બતાવવામાં આવી રહ્યા છે."
            : "Showing demo news."
        );
      }
    } catch (err) {
      console.log(err);
      setNews(getDummyNews());
      setError(
        language === "hi"
          ? "API उपलब्ध नहीं है। डेमो समाचार दिखाए जा रहे हैं।"
          : language === "gu"
          ? "API ઉપલબ્ધ નથી. ડેમો સમાચાર બતાવવામાં આવી રહ્યા છે."
          : "API unavailable. Showing demo news."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-3">
      <div className="mb-3">
        <h3 className="fw-bold text-dark">
          <i className="bi bi-newspaper me-2"></i>
          {pageTitle}
        </h3>
        <p className="text-muted small">
          {language === "hi"
            ? "अपनी पसंदीदा खबरें पढ़ें।"
            : language === "gu"
            ? "તમારા મનપસંદ સમાચાર વાંચો।"
            : "Stay updated with the latest news."}
        </p>
      </div>

      <SearchBar />

      {loading && <Loader />}

      {!loading && error && (
        <div className="alert alert-warning mt-3">{error}</div>
      )}

      {!loading && news.length > 0 && (
        <div className="row mt-3">
          {news.map((article, index) => (
            <NewsCard
              key={index}
              article={article}
              language={language}
            />
          ))}
        </div>
      )}

      {!loading && news.length === 0 && (
        <div className="alert alert-info text-center mt-4">
          <h5>
            {language === "hi"
              ? "कोई समाचार उपलब्ध नहीं है"
              : language === "gu"
              ? "કોઈ સમાચાર ઉપલબ્ધ નથી"
              : "No News Available"}
          </h5>
        </div>
      )}
    </div>
  );
}

export default Home;