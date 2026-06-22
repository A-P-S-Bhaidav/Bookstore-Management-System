import api from './api';

const authService = {
  login: async (email, password) => {
    const response = await api.post('/login', { email, password });
    return response.data;
  },

  register: async (name, email, password) => {
    const response = await api.post('/register', { name, email, password });
    return response.data;
  },

  getProfile: async () => {
    const response = await api.get('/me');
    return response.data;
  },
};

export default authService;
