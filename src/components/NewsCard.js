import React from "react";

function NewsCard({ article, language }) {

  const {
    image,
    title,
    description,
    guTitle,
    guDescription,
    source,
    publishedAt,
    url,
  } = article;


  // Select Language Content
  const displayTitle =
    language === "gu"
      ? guTitle || title
      : title;


  const displayDescription =
    language === "gu"
      ? guDescription || description
      : description;



  // Format Date
  const formatDate = (date) => {

    if (!date) return "";

    return new Date(date).toLocaleDateString(
      language === "gu" ? "gu-IN" : "en-IN",
      {
        day: "numeric",
        month: "short",
        year: "numeric",
      }
    );

  };



  // Truncate Text
  const truncate = (text, length) => {

    if (!text) {

      return language === "gu"
        ? "વર્ણન ઉપલબ્ધ નથી."
        : "No description available.";

    }


    return text.length > length
      ? text.substring(0, length) + "..."
      : text;

  };



  return (

    <div className="col-lg-3 col-md-4 col-sm-6 col-12 mb-4">


      <div className="card news-card h-100 shadow-sm border-0">



        {/* Image */}

        <div className="overflow-hidden">

          <img

            src={
              image ||
              "https://via.placeholder.com/400x220?text=No+Image"
            }

            alt={displayTitle}

            className="card-img-top news-image"

          />

        </div>





        {/* Card Body */}

        <div className="card-body d-flex flex-column">


          <h6 className="fw-bold mb-2">


            {truncate(displayTitle, 55)}


          </h6>




          <p className="text-muted small mb-3">


            {truncate(displayDescription, 90)}


          </p>





          <div className="mt-auto">



            <small className="text-primary fw-semibold d-block">

              📰 {source?.name || "Unknown Source"}

            </small>





            <small className="text-secondary d-block mb-3">


              📅 {formatDate(publishedAt)}


            </small>





            <a

              href={url}

              target="_blank"

              rel="noopener noreferrer"

              className="btn btn-primary btn-sm w-100"

            >

              {
                language === "gu"
                  ? "વાંચો →"
                  : "Read More →"
              }


            </a>




          </div>



        </div>


      </div>


    </div>

  );

}


export default NewsCard;