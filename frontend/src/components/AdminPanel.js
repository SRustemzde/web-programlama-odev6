import React, { useState, useEffect } from "react";
import "../styles/AdminPanel.css";
import VenueDataService from "../services/VenueDataService";

const AdminPanel = ({ user, onLogout, onNavigate }) => {
  const [venues, setVenues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastActivity, setLastActivity] = useState(Date.now());

  // Auto logout after 10 seconds of inactivity
  useEffect(() => {
    const handleActivity = () => {
      setLastActivity(Date.now());
    };

    // Add event listeners for user activity
    const events = [
      "mousedown",
      "mousemove",
      "keypress",
      "scroll",
      "touchstart",
      "click",
    ];
    events.forEach((event) => {
      document.addEventListener(event, handleActivity, true);
    });

    // Check for inactivity every second
    const interval = setInterval(() => {
      const timeSinceLastActivity = Date.now() - lastActivity;
      if (timeSinceLastActivity > 10000) {
        // 10 seconds
        alert("10 saniye boyunca hareketsizlik. Oturum sonlandırılıyor.");
        onLogout();
      }
    }, 1000);

    return () => {
      events.forEach((event) => {
        document.removeEventListener(event, handleActivity, true);
      });
      clearInterval(interval);
    };
  }, [lastActivity, onLogout]);

  useEffect(() => {
    fetchVenues();
  }, []);

  const fetchVenues = async () => {
    try {
      const data = await VenueDataService.getAllVenues();
      setVenues(data);
    } catch (error) {
      console.error("Error fetching venues:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteVenue = async (venueId) => {
    if (window.confirm("Bu mekanı silmek istediğinizden emin misiniz?")) {
      try {
        await VenueDataService.deleteVenue(venueId);
        alert("Mekan başarıyla silindi!");
        // Update venues list by removing deleted venue
        setVenues(venues.filter((venue) => venue._id !== venueId));
      } catch (error) {
        alert(`Hata: ${error.message}`);
        console.error("Delete error:", error);
      }
    }
  };

  if (loading) {
    return (
      <div className="admin-panel">
        <div className="loading">Yükleniyor...</div>
      </div>
    );
  }

  return (
    <div className="admin-panel">
      <header className="header">
        <nav className="nav">
          <span className="nav-item" onClick={() => onNavigate("home")}>
            Mekanbul
          </span>
          <span className="nav-item active">Admin Panel</span>
          <span className="nav-item" onClick={onLogout}>
            Çıkış Yap ({user.name})
          </span>
        </nav>
      </header>

      <div className="admin-content">
        <div className="admin-header">
          <h1>Yönetici Paneli</h1>
          <div className="admin-actions">
            <button
              className="btn btn-primary"
              onClick={() => onNavigate("venue-add")}
            >
              Yeni Mekan Ekle
            </button>
          </div>
        </div>

        <div className="venues-section">
          <h2>Tüm Mekanlar</h2>
          {venues.length === 0 ? (
            <p>Henüz hiç mekan bulunmuyor.</p>
          ) : (
            <div className="venues-table">
              <table>
                <thead>
                  <tr>
                    <th>Mekan Adı</th>
                    <th>Adres</th>
                    <th>Rating</th>
                    <th>Yorum Sayısı</th>
                    <th>İşlemler</th>
                  </tr>
                </thead>
                <tbody>
                  {venues.map((venue) => (
                    <tr key={venue._id}>
                      <td>{venue.name}</td>
                      <td>{venue.address}</td>
                      <td>
                        <div className="rating">
                          {"★".repeat(venue.rating)}
                          {"☆".repeat(5 - venue.rating)}
                        </div>
                      </td>
                      <td>{venue.reviews?.length || 0}</td>
                      <td className="actions">
                        <button
                          className="btn btn-edit"
                          onClick={() => onNavigate("venue-edit", venue)}
                        >
                          Düzenle
                        </button>
                        <button
                          className="btn btn-delete"
                          onClick={() => handleDeleteVenue(venue._id)}
                        >
                          Sil
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <footer className="footer">
        <p>© ByRustemzade 2025 - Admin Panel</p>
      </footer>
    </div>
  );
};

export default AdminPanel;
