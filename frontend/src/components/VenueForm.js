import React, { useState, useEffect } from "react";
import "../styles/VenueForm.css";
import VenueDataService from "../services/VenueDataService";

const VenueForm = ({ venue, onNavigate, user, onLogout }) => {
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    rating: 5,
    workingHours: "",
    menu: "",
    latitude: "",
    longitude: "",
  });

  const [loading, setLoading] = useState(false);
  const isEdit = !!venue;

  useEffect(() => {
    if (venue) {
      setFormData({
        name: venue.name || "",
        address: venue.address || "",
        rating: venue.rating || 5,
        workingHours: venue.workingHours || "",
        menu: venue.menu ? venue.menu.join(", ") : "",
        latitude: venue.location?.lat || "",
        longitude: venue.location?.lng || "",
      });
    }
  }, [venue]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const venueData = {
        name: formData.name,
        address: formData.address,
        rating: parseInt(formData.rating),
        workingHours: formData.workingHours,
        menu: formData.menu
          .split(",")
          .map((item) => item.trim())
          .filter((item) => item),
        location: {
          lat: parseFloat(formData.latitude) || 0,
          lng: parseFloat(formData.longitude) || 0,
        },
      };

      if (isEdit) {
        await VenueDataService.updateVenue(venue._id, venueData);
        alert("Mekan başarıyla güncellendi!");
      } else {
        await VenueDataService.createVenue(venueData);
        alert("Mekan başarıyla eklendi!");
      }

      // Navigate back to admin panel
      onNavigate("admin");
    } catch (error) {
      alert(`Hata: ${error.message}`);
      console.error("Venue form error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="venue-form-page">
      <header className="header">
        <nav className="nav">
          <span className="nav-item" onClick={() => onNavigate("home")}>
            Mekanbul
          </span>
          <span className="nav-item" onClick={() => onNavigate("admin")}>
            Admin Panel
          </span>
          <span className="nav-item" onClick={onLogout}>
            Çıkış Yap ({user.name})
          </span>
        </nav>
      </header>

      <div className="form-content">
        <div className="form-container">
          <h2 className="form-title">
            {isEdit ? "Mekan Düzenle" : "Yeni Mekan Ekle"}
          </h2>

          <form onSubmit={handleSubmit} className="venue-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Mekan Adı *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="rating">Rating (1-5) *</label>
                <select
                  id="rating"
                  name="rating"
                  value={formData.rating}
                  onChange={handleInputChange}
                  required
                >
                  <option value="1">1 ⭐</option>
                  <option value="2">2 ⭐⭐</option>
                  <option value="3">3 ⭐⭐⭐</option>
                  <option value="4">4 ⭐⭐⭐⭐</option>
                  <option value="5">5 ⭐⭐⭐⭐⭐</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="address">Adres *</label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="workingHours">Çalışma Saatleri *</label>
              <textarea
                id="workingHours"
                name="workingHours"
                value={formData.workingHours}
                onChange={handleInputChange}
                placeholder="Örn: Pazartesi - Pazar: 08:00 - 22:00"
                rows="3"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="menu">Menü (virgül ile ayırın)</label>
              <input
                type="text"
                id="menu"
                name="menu"
                value={formData.menu}
                onChange={handleInputChange}
                placeholder="Örn: Çay, Kahve, Tatlı, Sandviç"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="latitude">Enlem (Latitude)</label>
                <input
                  type="number"
                  step="any"
                  id="latitude"
                  name="latitude"
                  value={formData.latitude}
                  onChange={handleInputChange}
                  placeholder="Örn: 37.4835952"
                />
              </div>

              <div className="form-group">
                <label htmlFor="longitude">Boylam (Longitude)</label>
                <input
                  type="number"
                  step="any"
                  id="longitude"
                  name="longitude"
                  value={formData.longitude}
                  onChange={handleInputChange}
                  placeholder="Örn: 28.9303529"
                />
              </div>
            </div>

            <div className="form-buttons">
              <button
                type="button"
                className="btn btn-cancel"
                onClick={() => onNavigate("admin")}
                disabled={loading}
              >
                İptal
              </button>
              <button
                type="submit"
                className="btn btn-submit"
                disabled={loading}
              >
                {loading ? "Kaydediliyor..." : isEdit ? "Güncelle" : "Ekle"}
              </button>
            </div>
          </form>
        </div>
      </div>

      <footer className="footer">
        <p>© ByRustemzade 2025</p>
      </footer>
    </div>
  );
};

export default VenueForm;
