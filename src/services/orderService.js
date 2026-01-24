import api from './api';

/**
 * Order service — CRUD operations for /orders.
 */
const orderService = {
  /**
   * Fetch paginated order list.
   * @param {Object} params — { page, pageSize, search, status, dateFrom, dateTo, sortKey, sortDir }
   */
  async getOrders(params = {}) {
    const { data } = await api.get('/orders', { params });
    return data; // { items: [], total: number, page: number }
  },

  /**
   * Get a single order by ID with full line-item detail.
   */
  async getOrder(id) {
    const { data } = await api.get(`/orders/${id}`);
    return data;
  },

  /**
   * Create a new order.
   */
  async createOrder(payload) {
    const { data } = await api.post('/orders', payload);
    return data;
  },

  /**
   * Update an existing order (partial update via PATCH).
   */
  async updateOrder(id, payload) {
    const { data } = await api.patch(`/orders/${id}`, payload);
    return data;
  },

  /**
   * Update only the status of an order.
   */
  async updateOrderStatus(id, status) {
    const { data } = await api.patch(`/orders/${id}/status`, { status });
    return data;
  },

  /**
   * Bulk update statuses for multiple orders.
   * @param {string[]} ids
   * @param {string} status
   */
  async bulkUpdateStatus(ids, status) {
    const { data } = await api.post('/orders/bulk/status', { ids, status });
    return data;
  },

  /**
   * Cancel an order. Server validates allowed transitions.
   */
  async cancelOrder(id, reason) {
    const { data } = await api.post(`/orders/${id}/cancel`, { reason });
    return data;
  },

  /**
   * Issue a refund for an order.
   */
  async refundOrder(id, { amount, reason }) {
    const { data } = await api.post(`/orders/${id}/refund`, { amount, reason });
    return data;
  },

  /**
   * Export orders to CSV. Returns a Blob.
   */
  async exportCsv(params = {}) {
    const response = await api.get('/orders/export/csv', {
      params,
      responseType: 'blob',
      headers: { Accept: 'text/csv' },
    });
    return response.data;
  },

  /**
   * Fetch order fulfilment timeline events.
   */
  async getTimeline(id) {
    const { data } = await api.get(`/orders/${id}/timeline`);
    return data;
  },
};

export default orderService;

// Updated: 2023-09-18

// Updated: 2023-09-29

// Updated: 2023-10-05

// Updated: 2023-10-12

// Updated: 2024-03-05

// Updated: 2024-06-14

// Updated: 2024-08-21

// Updated: 2024-11-01

// Updated: 2024-11-05

// Updated: 2024-11-11

// Updated: 2024-12-03

// Updated: 2024-12-18

// Updated: 2025-03-03

// Updated: 2025-06-30

// Updated: 2025-08-12

// Updated: 2025-08-14

// Updated: 2025-10-17

// Updated: 2026-01-24
