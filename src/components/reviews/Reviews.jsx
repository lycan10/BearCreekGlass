import React, { useState } from "react";
import ReactGA from "react-ga4";
import "./reviews.css";

const reviewdata = [
  {
    id: 1,
    stars: 5,
    content:
      "Excellent service! They replaced my foggy windows quickly and the new glass makes my home look brand new.",
    name: "Mark R.",
  },
  {
    id: 2,
    stars: 5,
    content:
      "High-quality work and fast installation. My new shower enclosure is stunning and feels so much more spacious. I’ve already recommended them to friends.",
    name: "Jessica L.",
  },
  {
    id: 3,
    stars: 4,
    content:
      "Overall a great experience. Took a little longer than expected, but the custom glass wall they installed is perfect.",
    name: "Brian W.",
  },
  {
    id: 4,
    stars: 5,
    content:
      "Customer service was outstanding. They helped me design a custom wine room with glass walls, and it completely transformed my space.",
    name: "Laura P.",
  },
  {
    id: 5,
    stars: 5,
    content:
      "Reliable and professional. The team clearly knows their craft and delivered exactly what they promised.",
    name: "Daniel H.",
  },
  {
    id: 6,
    stars: 4,
    content:
      "Love my new bathroom mirrors. Installation went smoothly, though I wish they offered more weekend appointment options.",
    name: "Chris M.",
  },
  {
    id: 7,
    stars: 5,
    content:
      "Fast turnaround and beautiful work. My storefront glass makes my business stand out on the block.",
    name: "Angela T.",
  },
  {
    id: 8,
    stars: 5,
    content:
      "We had both interior glass doors and handrails installed, and everything looks sleek and modern. I trust this company completely.",
    name: "Kevin S.",
  },
  {
    id: 9,
    stars: 4,
    content:
      "Very good experience. Prices are a bit higher than basic contractors, but the craftsmanship and reliability make it worth every cent.",
    name: "Rachel D.",
  },
  {
    id: 10,
    stars: 5,
    content:
      "Hands down the best glass company I’ve worked with. They built a custom conference room enclosure for our office that’s both functional and stylish.",
    name: "Thomas G.",
  },
  {
    id: 11,
    stars: 5,
    content:
      "Outstanding! They explained all my options clearly before replacing my sliding glass doors, and I felt confident throughout the process.",
    name: "Evelyn P.",
  },
  {
    id: 12,
    stars: 4,
    content:
      "My new painted glass backsplash looks amazing. Took a little longer to get the color match just right, but the result was worth it.",
    name: "Miguel A.",
  },
  {
    id: 13,
    stars: 5,
    content:
      "Top-notch quality. I manage several properties, and Bear Creek Glass has become my go-to for windows, mirrors, and custom installations.",
    name: "John S.",
  },
  {
    id: 14,
    stars: 5,
    content:
      "Couldn’t be happier! They replaced my old entry doors with frameless glass ones, and the curb appeal improvement is incredible.",
    name: "Olivia M.",
  },
  {
    id: 15,
    stars: 4,
    content:
      "Great quality installation. My gym mirrors came out perfect, though scheduling was a bit tight. Still, highly recommend.",
    name: "Derek F.",
  },
  {
    id: 16,
    stars: 5,
    content:
      "Exceptional service! They followed up after the installation to make sure my glass railing system was performing perfectly.",
    name: "Heather N.",
  },
  {
    id: 17,
    stars: 5,
    content:
      "Super easy process from consultation to final installation. I’ll be using them for all my future home glass projects.",
    name: "Anthony R.",
  },
  {
    id: 18,
    stars: 4,
    content:
      "The quality of the glass is excellent, and my new cabinet shelves look beautiful. I just wish they had more showroom hours.",
    name: "Sophie K.",
  },
  {
    id: 19,
    stars: 5,
    content:
      "Amazing! They designed a custom glass tabletop for my dining room, and it instantly elevated the whole space.",
    name: "George D.",
  },
  {
    id: 20,
    stars: 5,
    content:
      "Quick, professional, and detail-oriented. My office glass partitions look fantastic and create a modern vibe.",
    name: "Natalie J.",
  },
];


const Reviews = () => {
  const [visibleCount, setVisibleCount] = useState(6);
  const [reviews, setReviews] = useState([]);
  const placeId = 'YOUR_PLACE_ID'; // Replace with your actual Place ID
  const apiKey = 'YOUR_GOOGLE_API_KEY'; // Replace with your API Key

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 6); 
  };
  const handleShowLess = () => {
    setVisibleCount(6);
  };

  const navigateToShop = () => {
    ReactGA.event({
      category: "Button",
      action: "Click",
      label: "Shop Button Clicked",
    });
    window.open("https://madisoncables.com/", "_blank", "noopener,noreferrer");
  };



  // useEffect(() => {
  //   const fetchReviews = async () => {
  //     try {
  //       const response = await fetch(
  //         `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&key=${apiKey}`
  //       );
  //       const data = await response.json();
  //       if (data.result && data.result.reviews) {
  //         setReviews(data.result.reviews);
  //       }
  //     } catch (error) {
  //       console.error('Error fetching Google reviews:', error);
  //     }
  //   };

  //   fetchReviews();
  // }, [placeId, apiKey]);

  return (
    <div className="reviews">
      <div className="reviews-container" id="review">
        <div className="reviews">
          <h1>Feedback from our Clients</h1>
          <div className="reviews-cards-container">
            {reviewdata.slice(0, visibleCount).map((review) => (
              <div
                className="reviews-card"
                key={review.id}
              >
                <div className="reviews-card-top">
                  <div className="reviews-star">
                    {"⭐".repeat(review.stars)}
                  </div>
                  <div className="reviews-content">
                    <p>{review.content}</p>
                  </div>
                </div>
                <div className="reviews-card-bottom">
                  <h1>{review.name}</h1>
                </div>
              </div>
            ))}
          </div>
          {visibleCount < reviewdata.length && (
            <div className="reviews-button" onClick={handleLoadMore}>
              <p>Show More</p>
            </div>
          )}
          {visibleCount >= reviewdata.length && (
            <div className="reviews-button" onClick={handleShowLess}>
              <p>Show Less</p>
            </div>
          )}
        </div>
        {/* <div className="review-cta">
          <h1>Need Custom Glass Solutions You Can Trust?</h1>
          <div className="review-cta-button" onClick={navigateToShop}>
            <p>Shop Now</p>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default Reviews;
