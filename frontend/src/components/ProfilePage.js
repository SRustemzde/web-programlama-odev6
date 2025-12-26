import React, { useState, useEffect } from "react";
import "../styles/ProfilePage.css";
import VenueDataService from "../services/VenueDataService";

const ProfilePage = ({ user, onBackToHome, onLogin, onLogout, onAdminPanelClick }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    password: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        password: "",
        newPassword: "",
        confirmPassword: "",
      });
    }
  }, [user]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.newPassword && formData.newPassword !== formData.confirmPassword) {
      setMessage("Yeni şifreler eşleşmiyor!");
      return;
    }

    try {
      const updateData = {
        name: formData.name,
        email: formData.email,
      };

      if (formData.newPassword) {
        updateData.currentPassword = formData.password;
        updateData.newPassword = formData.newPassword;
      }

      const result = await VenueDataService.updateProfile(updateData);

      // Update user data in parent component
      onLogin({
        ...user,
        name: formData.name,
        email: formData.email,
      });

      setMessage("Profil başarıyla güncellendi!");
      setIsEditing(false);
      setFormData({
        ...formData,
        password: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error) {
      setMessage(`Hata: ${error.message}`);
    }
  };

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
    setMessage("");
    if (!isEditing) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        password: "",
        newPassword: "",
        confirmPassword: "",
      });
    }
  };

  if (!user) {
    return (
      <div className="profile-page">
        <header className="header">
          <nav className="nav">
            <span className="nav-item" onClick={onBackToHome}>
              Mekanbul
            </span>
            <span className="nav-item">Hakkında</span>
          </nav>
        </header>
        <div className="profile-content">
          <div className="profile-container">
            <h2 className="profile-title">Profil Erişimi</h2>
            <p>Profili görüntülemek için giriş yapmanız gerekiyor.</p>
            <button className="btn btn-primary" onClick={onBackToHome}>
              Ana Sayfaya Dön
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <header className="header">
        <nav className="nav">
          <span className="nav-item" onClick={onBackToHome}>
            Mekanbul
          </span>
          {user.role === "admin" && (
            <span className="nav-item" onClick={onAdminPanelClick}>
              Yönetici Paneli
            </span>
          )}
          <span className="nav-item active">Profil</span>
          <span className="nav-item" onClick={onLogout}>
            Çıkış Yap
          </span>
          <span className="nav-item">Hakkında</span>
        </nav>
      </header>

      <div className="profile-content">
        <div className="profile-container">
          <div className="profile-header">
            <h2 className="profile-title">Profil Bilgileri</h2>
            {!isEditing && (
              <button className="btn btn-edit" onClick={handleEditToggle}>
                Düzenle
              </button>
            )}
          </div>

          {message && (
            <div className={`message ${message.includes("başarı") ? "success" : "error"}`}>
              {message}
            </div>
          )}

          <div className="profile-info">
            {!isEditing ? (
              <div className="info-display">
                <div className="info-item">
                  <label>Ad Soyad:</label>
                  <span>{user.name}</span>
                </div>
                <div className="info-item">
                  <label>E-Posta:</label>
                  <span>{user.email}</span>
                </div>
                <div className="info-item">
                  <label>Rol:</label>
                  <span className={`role-badge ${user.role}`}>
                    {user.role === "admin" ? "Yönetici" : "Kullanıcı"}
                  </span>
                </div>
                <div className="info-item">
                  <label>Üyelik Tarihi:</label>
                  <span>{user.createdAt ? new Date(user.createdAt).toLocaleDateString("tr-TR") : "Bilinmiyor"}</span>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="profile-form">
                <div className="form-group">
                  <label htmlFor="name">Ad Soyad:</label>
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
                  <label htmlFor="email">E-Posta:</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="password-section">
                  <h3>Şifre Değiştir (İsteğe Bağlı)</h3>

                  <div className="form-group">
                    <label htmlFor="password">Mevcut Şifre:</label>
                    <input
                      type="password"
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      placeholder="Şifre değiştirmek istiyorsanız mevcut şifrenizi girin"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="newPassword">Yeni Şifre:</label>
                    <input
                      type="password"
                      id="newPassword"
                      name="newPassword"
                      value={formData.newPassword}
                      onChange={handleInputChange}
                      placeholder="Yeni şifre (en az 6 karakter)"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="confirmPassword">Yeni Şifre Tekrar:</label>
                    <input
                      type="password"
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      placeholder="Yeni şifreyi tekrar girin"
                    />
                  </div>
                </div>

                <div className="form-buttons">
                  <button type="button" className="btn btn-cancel" onClick={handleEditToggle}>
                    İptal
                  </button>
                  <button type="submit" className="btn btn-submit">
                    Kaydet
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      <footer className="footer">
        <p>© ByRustemzade 2025</p>
      </footer>
    </div>
  );
};

export default ProfilePage;