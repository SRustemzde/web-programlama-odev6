const API_BASE_URL = 'http://localhost:5001/api';

class VenueDataService {
  // Auth methods
  static async register(userData) {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      // Save token to localStorage
      if (data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
      }

      return data;
    } catch (error) {
      throw error;
    }
  }

  static async login(credentials) {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }

      // Save token to localStorage
      if (data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
      }

      return data;
    } catch (error) {
      throw error;
    }
  }

  static logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  static getToken() {
    return localStorage.getItem('token');
  }

  static getUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  static isAdmin() {
    const user = this.getUser();
    return user && user.role === 'admin';
  }

  static isLoggedIn() {
    return !!this.getToken();
  }

  // Profile methods
  static async updateProfile(updateData) {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/profile`, {
        method: 'PUT',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(updateData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update profile');
      }

      // Update user in localStorage if successful
      if (data.user) {
        localStorage.setItem('user', JSON.stringify(data.user));
      }

      return data;
    } catch (error) {
      throw error;
    }
  }

  // Helper method to get auth headers
  static getAuthHeaders() {
    const token = this.getToken();
    return {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    };
  }

  // Venue methods (public)
  static async getAllVenues() {
    try {
      const response = await fetch(`${API_BASE_URL}/venues`);

      if (!response.ok) {
        throw new Error('Failed to fetch venues');
      }

      return await response.json();
    } catch (error) {
      throw error;
    }
  }

  static async getVenueById(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/venues/${id}`);

      if (!response.ok) {
        throw new Error('Venue not found');
      }

      return await response.json();
    } catch (error) {
      throw error;
    }
  }

  static async searchVenues(searchTerm) {
    try {
      const response = await fetch(`${API_BASE_URL}/venues/search/${encodeURIComponent(searchTerm)}`);

      if (!response.ok) {
        throw new Error('Search failed');
      }

      return await response.json();
    } catch (error) {
      throw error;
    }
  }

  // Review methods (requires authentication)
  static async addReview(venueId, reviewData) {
    try {
      const response = await fetch(`${API_BASE_URL}/venues/${venueId}/review`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(reviewData),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Failed to add review');
      }

      return await response.json();
    } catch (error) {
      throw error;
    }
  }

  // Admin methods (requires admin role)
  static async createVenue(venueData) {
    try {
      const response = await fetch(`${API_BASE_URL}/admin/venues`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(venueData),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Failed to create venue');
      }

      return await response.json();
    } catch (error) {
      throw error;
    }
  }

  static async updateVenue(id, venueData) {
    try {
      const response = await fetch(`${API_BASE_URL}/admin/venues/${id}`, {
        method: 'PUT',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(venueData),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Failed to update venue');
      }

      return await response.json();
    } catch (error) {
      throw error;
    }
  }

  static async deleteVenue(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/admin/venues/${id}`, {
        method: 'DELETE',
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Failed to delete venue');
      }

      return await response.json();
    } catch (error) {
      throw error;
    }
  }
}

export default VenueDataService;