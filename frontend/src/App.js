import React, { useState, useEffect } from 'react';
import './App.css';
import HomePage from './components/HomePage';
import VenuePage from './components/VenuePage';
import LoginPage from './components/LoginPage';
import AdminPanel from './components/AdminPanel';
import VenueForm from './components/VenueForm';
import ProfilePage from './components/ProfilePage';
import AboutPage from './components/AboutPage';
import VenueDataService from './services/VenueDataService';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedVenue, setSelectedVenue] = useState(null);
  const [user, setUser] = useState(null);

  // Check for existing login on app start
  useEffect(() => {
    const savedUser = VenueDataService.getUser();
    if (savedUser && VenueDataService.isLoggedIn()) {
      setUser(savedUser);
    }
  }, []);

  const navigateToVenue = (venue) => {
    setSelectedVenue(venue);
    setCurrentPage('venue');
  };

  const navigateToHome = () => {
    setCurrentPage('home');
    setSelectedVenue(null);
  };

  const navigateToLogin = () => {
    setCurrentPage('login');
    setSelectedVenue(null);
  };

  const navigateToProfile = () => {
    if (user) {
      setCurrentPage('profile');
      setSelectedVenue(null);
    } else {
      navigateToLogin();
    }
  };

  const navigateToAbout = () => {
    setCurrentPage('about');
    setSelectedVenue(null);
  };

  const handleLogin = (userData) => {
    setUser(userData);
    if (userData.role === 'admin') {
      setCurrentPage('admin');
    } else {
      setCurrentPage('home');
    }
  };

  const handleLogout = () => {
    VenueDataService.logout();
    setUser(null);
    setCurrentPage('home');
  };

  // Protected route handler
  const handleNavigation = (page, data = null) => {
    // Check if admin routes require admin access
    if (['admin', 'venue-add', 'venue-edit'].includes(page)) {
      if (!user || user.role !== 'admin') {
        alert('Bu sayfaya erişmek için admin girişi yapmanız gerekiyor.');
        setCurrentPage('login');
        return;
      }
    }

    setCurrentPage(page);
    if (page === 'venue-edit') {
      setSelectedVenue(data);
    } else if (page !== 'venue-add') {
      setSelectedVenue(null);
    }
  };

  return (
    <div className="App">
      {currentPage === 'home' && (
        <HomePage
          onVenueClick={navigateToVenue}
          onLoginClick={navigateToLogin}
          user={user}
          onLogout={handleLogout}
          onAdminPanelClick={() => handleNavigation('admin')}
          onProfileClick={navigateToProfile}
          onAboutClick={navigateToAbout}
        />
      )}
      {currentPage === 'venue' && (
        <VenuePage
          venue={selectedVenue}
          onBackToHome={navigateToHome}
          user={user}
        />
      )}
      {currentPage === 'login' && (
        <LoginPage
          onBackToHome={navigateToHome}
          onLogin={handleLogin}
        />
      )}
      {currentPage === 'admin' && user && user.role === 'admin' && (
        <AdminPanel
          user={user}
          onLogout={handleLogout}
          onNavigate={handleNavigation}
        />
      )}
      {currentPage === 'venue-add' && user && user.role === 'admin' && (
        <VenueForm
          onNavigate={handleNavigation}
          user={user}
          onLogout={handleLogout}
        />
      )}
      {currentPage === 'venue-edit' && user && user.role === 'admin' && (
        <VenueForm
          venue={selectedVenue}
          onNavigate={handleNavigation}
          user={user}
          onLogout={handleLogout}
        />
      )}
      {currentPage === 'profile' && (
        <ProfilePage
          user={user}
          onBackToHome={navigateToHome}
          onLogin={handleLogin}
          onLogout={handleLogout}
          onAdminPanelClick={() => handleNavigation('admin')}
        />
      )}
      {currentPage === 'about' && (
        <AboutPage
          onBackToHome={navigateToHome}
        />
      )}
    </div>
  );
}

export default App;
