import React, { useState, useEffect } from "react";
import "../styles/VenuePage.css";
import VenueDataService from "../services/VenueDataService";

const VenuePage = ({ venue, onBackToHome, user }) => {
  const [newReview, setNewReview] = useState("");
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    if (venue) {
      // localStorage'dan yorumları yükle
      const savedReviews = localStorage.getItem(`reviews_${venue._id}`);
      if (savedReviews) {
        setReviews(JSON.parse(savedReviews));
      } else {
        // İlk kez geliyorsa venue'deki varsayılan yorumları kullan ve kaydet
        const initialReviews = venue.reviews || [];
        setReviews(initialReviews);
        localStorage.setItem(
          `reviews_${venue._id}`,
          JSON.stringify(initialReviews)
        );
      }
    }
  }, [venue]);

  if (!venue) {
    return <div>Venue not found</div>;
  }

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        stars.push(
          <span key={i} className="star filled">
            ★
          </span>
        );
      } else {
        stars.push(
          <span key={i} className="star">
            ☆
          </span>
        );
      }
    }
    return stars;
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!newReview.trim()) return;

    // Check if user is logged in for JWT-based reviews
    if (!user || !VenueDataService.isLoggedIn()) {
      alert("Yorum yapabilmek için giriş yapmanız gerekiyor.");
      return;
    }

    try {
      const reviewData = { comment: newReview };
      const result = await VenueDataService.addReview(venue._id, reviewData);

      // Update local reviews state
      const newReviewObj = {
        user: user.name,
        comment: newReview,
        date: new Date().toLocaleDateString("tr-TR"),
      };

      const updatedReviews = [...reviews, newReviewObj];
      setReviews(updatedReviews);
      localStorage.setItem(
        `reviews_${venue._id}`,
        JSON.stringify(updatedReviews)
      );
      setNewReview("");
      alert("Yorum başarıyla eklendi!");
    } catch (error) {
      console.error("Error adding review:", error);
      alert(`Yorum eklenirken hata: ${error.message}`);
    }
  };

  return (
    <div className="venue-page">
      <header className="header">
        <nav className="nav">
          <span className="nav-item" onClick={onBackToHome}>
            Mekanbul
          </span>
          <span className="nav-item">Yönetici</span>
          <span className="nav-item">Hakkında</span>
        </nav>
      </header>

      <div className="venue-content">
        <h1 className="venue-title">{venue.name}</h1>
        <div className="venue-rating">{renderStars(venue.rating)}</div>
        <p className="venue-address">{venue.address}</p>

        <div className="venue-info">
          <div className="info-section">
            <h3 className="section-title">Açılış Saatleri</h3>
            <div className="working-hours">
              <p>Pazartesi - Pazar: 00:00 - 06:00-undefined</p>
              <p>Pazartesi - Pazar: 14:00 - 00:00-undefined</p>
            </div>
          </div>

          <div className="info-section">
            <h3 className="section-title">Neler Var?</h3>
            <div className="menu-items">
              {venue.menu &&
                venue.menu.map((item, index) => (
                  <span key={index} className="menu-tag">
                    {item}
                  </span>
                ))}
            </div>
          </div>
        </div>

        <div className="location-section">
          <h3 className="section-title">Konum Bilgisi</h3>
          <div className="map-container">
            {venue.location?.lat && venue.location?.lng ? (
              <img
                className="map-image"
                src={`https://maps.googleapis.com/maps/api/staticmap?center=${venue.location.lat},${venue.location.lng}&zoom=12&size=600x400&markers=${venue.location.lat},${venue.location.lng}&key=AIzaSyCmmKygTpBzHGOZEciJpAdxC9v_tWHagnE`}
                alt="Konum Bilgisi"
              />
            ) : (
              <div className="map-placeholder">
                <p>Google Maps konumu burada görüntülenecek</p>
                <p>
                  Koordinatlar: {venue.location?.lat || "N/A"},{" "}
                  {venue.location?.lng || "N/A"}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="reviews-section">
          <div className="reviews-header">
            <h3 className="section-title">Yorumlar</h3>
            <button className="add-review-btn">Yorum Ekle</button>
          </div>

          <div className="reviews-list">
            {reviews && reviews.length > 0 ? (
              reviews.map((review, index) => (
                <div key={index} className="review-item">
                  <div className="review-user">
                    {review.user} - {review.date || "Tarih belirtilmemiş"}
                  </div>
                  <div className="review-comment">{review.comment}</div>
                </div>
              ))
            ) : (
              <div className="no-reviews">Henüz yorum yapılmamış.</div>
            )}
          </div>

          <form onSubmit={handleReviewSubmit} className="review-form">
            <textarea
              value={newReview}
              onChange={(e) => setNewReview(e.target.value)}
              placeholder="Yorumunuzu buraya yazın..."
              className="review-textarea"
              rows="3"
            />
            <button type="submit" className="submit-review-btn">
              Yorum Gönder
            </button>
          </form>
        </div>
      </div>

      <footer className="footer">
        <p>© ByRustemzade 2025</p>
      </footer>
    </div>
  );
};

export default VenuePage;
