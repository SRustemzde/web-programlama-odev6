import React from "react";
import "../styles/AboutPage.css";

const AboutPage = ({ onBackToHome }) => {
  return (
    <div className="about-page">
      <header className="header">
        <nav className="nav">
          <span className="nav-brand" onClick={onBackToHome}>
            Mekanbul
          </span>
          <div className="nav-links">
            <span className="nav-item" onClick={onBackToHome}>
              Ana Sayfa
            </span>
            <span className="nav-item active">Hakkında</span>
          </div>
        </nav>
      </header>

      <div className="about-content">
        <div className="about-container">
          <h1 className="about-title">Hakkında</h1>

          <div className="about-info">
            <div className="info-card">
              <h2>Proje Hakkında</h2>
              <p>
                <strong>Mekanbul</strong>, çevrenizdeki mekanları keşfetmenizi sağlayan modern bir web uygulamasıdır.
                Kullanıcılar mekanları arayabilir, inceleyebilir ve yorumlarını paylaşabilirler.
              </p>
            </div>

            <div className="info-card">
              <h2>Özellikler</h2>
              <ul>
                <li>Mekan arama ve filtreleme</li>
                <li>Kullanıcı kayıt ve giriş sistemi</li>
                <li>Yorum ve değerlendirme yapma</li>
                <li>Admin paneli ile mekan yönetimi</li>
                <li>Responsive tasarım</li>
                <li>Modern ve kullanıcı dostu arayüz</li>
              </ul>
            </div>

            <div className="info-card">
              <h2>Teknolojiler</h2>
              <div className="tech-grid">
                <span className="tech-tag">React.js</span>
                <span className="tech-tag">Node.js</span>
                <span className="tech-tag">Express.js</span>
                <span className="tech-tag">MongoDB</span>
                <span className="tech-tag">JWT</span>
                <span className="tech-tag">CSS3</span>
              </div>
            </div>

            <div className="info-card developer-info">
              <h2>Geliştirici</h2>
              <div className="developer-details">
                <h3>Süleyman Rüstemzade</h3>
                <p className="course-info">
                  Bu proje <strong>Web Teknolojileri ve Programlama</strong> dersinin
                  <strong> 6. ödevi</strong> için hazırlanmıştır.
                </p>
                <div className="contact-info">
                  <p>📧 Email: suleymanrustemzade00@gmail.com</p>
                  <p>🎓 Üniversite: Süleyman Demirel Üniversitesi</p>
                  <p>📚 Bölüm: Bilgisayar Mühendisliği</p>
                </div>
              </div>
            </div>

            <div className="info-card">
              <h2>Proje Detayları</h2>
              <div className="project-stats">
                <div className="stat-item">
                  <span className="stat-number">2025</span>
                  <span className="stat-label">Yılı</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">6</span>
                  <span className="stat-label">Ödev No</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">MERN</span>
                  <span className="stat-label">Stack</span>
                </div>
              </div>
            </div>
          </div>

          <div className="back-button-container">
            <button className="back-button" onClick={onBackToHome}>
              ← Ana Sayfaya Dön
            </button>
          </div>
        </div>
      </div>

      <footer className="footer">
        <p>© ByRustemzade 2025 - Web Teknolojileri ve Programlama Dersi 6. Ödev</p>
      </footer>
    </div>
  );
};

export default AboutPage;