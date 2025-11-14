const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

class ApiService {
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`);
      }
      return await response.json();
    } catch (error) {
      console.error('API Request failed:', error);
      throw error;
    }
  }

  // Racers
  async getRacers(filters = {}) {
    const queryParams = new URLSearchParams(filters).toString();
    return this.request(`/racers${queryParams ? `?${queryParams}` : ''}`);
  }

  async getRacer(id) {
    return this.request(`/racers/${id}`);
  }

  async getRacerPriceHistory(id) {
    return this.request(`/racers/${id}/price-history`);
  }

  async getRacerPerformance(id) {
    return this.request(`/racers/${id}/performance`);
  }

  // Auctions
  async getAuctions() {
    return this.request('/auctions');
  }

  async getAuction(id) {
    return this.request(`/auctions/${id}`);
  }

  async placeBid(auctionId, amount) {
    return this.request(`/auctions/${auctionId}/bid`, {
      method: 'POST',
      body: JSON.stringify({ amount }),
    });
  }

  // Race Results
  async getRaceResults(raceId) {
    return this.request(`/race/${raceId}/results`);
  }

  // User
  async getUser() {
    return this.request('/user/me');
  }

  async getUserBids() {
    return this.request('/user/bids');
  }
}

export default new ApiService();

