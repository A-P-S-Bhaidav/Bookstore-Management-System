import api from './api';

const orderService = {
  createOrder: async (data) => {
    const response = await api.post('/orders', data);
    return response.data;
  },

  getMyOrders: async (page = 1) => {
    const response = await api.get('/orders/my', { params: { page } });
    return response.data;
  },

  getOrder: async (id) => {
    const response = await api.get(`/orders/${id}`);
    return response.data;
  },

  getAllOrders: async (page = 1) => {
    const response = await api.get('/orders', { params: { page } });
    return response.data;
  },

  updateOrderStatus: async (id, status, paymentStatus) => {
    const response = await api.put(`/orders/${id}/status`, { status, paymentStatus });
    return response.data;
  },
};

export default orderService;
