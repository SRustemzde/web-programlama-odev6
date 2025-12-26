import React, { useState } from "react";
import "../styles/LoginPage.css";
import VenueDataService from "../services/VenueDataService";

const LoginPage = ({ onBackToHome, onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isLogin) {
        // JWT Login
        const result = await VenueDataService.login({
          email: formData.email,
          password: formData.password,
        });

        onLogin(result.user);
        alert("Giriş başarılı!");
      } else {
        // JWT Register
        const result = await VenueDataService.register({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: formData.role,
        });

        alert("Kayıt başarılı! Otomatik giriş yapılıyor...");
        setTimeout(() => {
          onLogin(result.user);
        }, 1000);
      }
    } catch (error) {
      alert(`Hata: ${error.message}`);
      console.error("Auth error:", error);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      password: "",
      role: "user",
    });
  };

  const switchToLogin = () => {
    setIsLogin(true);
    resetForm();
  };

  const switchToRegister = () => {
    setIsLogin(false);
    resetForm();
  };

  return (
    <div className="login-page">
      <header className="header">
        <nav className="nav">
          <span className="nav-item" onClick={onBackToHome}>
            Mekanbul
          </span>
          <span className="nav-item active">Yönetici</span>
          <span className="nav-item">Hakkında</span>
        </nav>
      </header>

      <div className="login-content">
        <div className="login-form-container">
          <h2 className="form-title">{isLogin ? "Giriş Yap" : "Kayıt Ol"}</h2>

          <form onSubmit={handleSubmit} className="auth-form">
            {!isLogin && (
              <>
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
                  <label htmlFor="role">Rol:</label>
                  <select
                    id="role"
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="user">Kullanıcı</option>
                    <option value="admin">Yönetici</option>
                  </select>
                </div>
              </>
            )}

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

            <div className="form-group">
              <label htmlFor="password">Şifre:</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-buttons">
              {isLogin ? (
                <>
                  <button
                    type="button"
                    className="switch-btn"
                    onClick={switchToRegister}
                  >
                    Kayıt Ol
                  </button>
                  <button type="submit" className="submit-btn">
                    Giriş Yap
                  </button>
                </>
              ) : (
                <>
                  <button type="submit" className="submit-btn">
                    Giriş Yap
                  </button>
                  <button
                    type="button"
                    className="switch-btn"
                    onClick={switchToLogin}
                  >
                    Kayıt Ol
                  </button>
                </>
              )}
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

export default LoginPage;
