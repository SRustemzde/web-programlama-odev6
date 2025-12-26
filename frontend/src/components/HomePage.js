import React, { useState, useEffect } from "react";
import "../styles/HomePage.css";
import VenueDataService from "../services/VenueDataService";

const HomePage = ({
  onVenueClick,
  onLoginClick,
  user,
  onLogout,
  onAdminPanelClick,
  onProfileClick,
  onAboutClick,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [venues, setVenues] = useState([]);
  const [filteredVenues, setFilteredVenues] = useState([]);

  useEffect(() => {
    fetchVenues();
  }, []);

  const fetchVenues = async () => {
    try {
      const data = await VenueDataService.getAllVenues();
      setVenues(data);
      setFilteredVenues(data);
    } catch (error) {
      console.error("Error fetching venues:", error);
      // Fallback to empty array if API fails
      setVenues([]);
      setFilteredVenues([]);
    }
  };

  const handleSearch = (e) => {
    const term = e.target.value;
    setSearchTerm(term);

    if (term === "") {
      setFilteredVenues(venues);
    } else {
      const filtered = venues.filter((venue) =>
        venue.name.toLowerCase().includes(term.toLowerCase())
      );
      setFilteredVenues(filtered);
    }
  };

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

  return (
    <div className="homepage">
      <header className="header">
        <nav className="nav">
          <span className="nav-brand">Mekanbul</span>
          <div className="nav-links">
            {user ? (
              <>
                {user.role === "admin" && (
                  <span className="nav-item" onClick={onAdminPanelClick}>
                    Yönetici Paneli
                  </span>
                )}
                <span className="nav-item profile" onClick={onProfileClick}>
                  Profil ({user.name})
                </span>
                <span className="nav-item logout" onClick={onLogout}>
                  Çıkış Yap
                </span>
              </>
            ) : (
              <span className="nav-item" onClick={onLoginClick}>
                Yönetici Girişi
              </span>
            )}
            <span className="nav-item" onClick={onAboutClick}>Hakkında</span>
          </div>
        </nav>
      </header>

      <div className="main-content">
        <h1 className="title">
          <span className="title-main">Mekanbul</span>
          <span className="title-sub">
            Çevrenizdeki Mekanlarınızı Keşfedin!
          </span>
        </h1>

        <div className="search-container">
          <label htmlFor="search" className="search-label">
            Mekan Ara:
          </label>
          <input
            id="search"
            type="text"
            className="search-input"
            value={searchTerm}
            onChange={handleSearch}
            placeholder="Mekan adını yazın..."
          />
        </div>

        <div className="venues-list">
          {filteredVenues.map((venue) => (
            <div
              key={venue._id}
              className="venue-item"
              onClick={() => onVenueClick(venue)}
            >
              <h3 className="venue-name">{venue.name}</h3>
              <div className="venue-rating">{renderStars(venue.rating)}</div>
              <p className="venue-address">{venue.address}</p>
              <div className="venue-menu">
                {venue.menu &&
                  venue.menu.map((item, index) => (
                    <span key={index} className="menu-item">
                      {item}
                    </span>
                  ))}
              </div>
              <span className="distance">178.3 km</span>
            </div>
          ))}
        </div>
      </div>

      <footer className="footer">
        <p>© ByRustemzade 2025</p>
      </footer>
    </div>
  );
};

export default HomePage;
