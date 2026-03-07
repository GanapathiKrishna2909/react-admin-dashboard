import api from './api';

const productService = {
  async getProducts(params = {}) {
    const { data } = await api.get('/products', { params });
    return data;
  },

  async getProduct(id) {
    const { data } = await api.get(`/products/${id}`);
    return data;
  },

  async createProduct(payload) {
    const { data } = await api.post('/products', payload);
    return data;
  },

  async updateProduct(id, payload) {
    const { data } = await api.patch(`/products/${id}`, payload);
    return data;
  },

  async deleteProduct(id) {
    await api.delete(`/products/${id}`);
  },

  async bulkDelete(ids) {
    await api.post('/products/bulk/delete', { ids });
  },

  async uploadImage(id, file) {
    const form = new FormData();
    form.append('image', file);
    const { data } = await api.post(`/products/${id}/images`, form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  },

  async deleteImage(productId, imageId) {
    await api.delete(`/products/${productId}/images/${imageId}`);
  },

  async getCategories() {
    const { data } = await api.get('/products/categories');
    return data;
  },

  async adjustStock(id, { delta, reason }) {
    const { data } = await api.post(`/products/${id}/stock`, { delta, reason });
    return data;
  },
};

export default productService;

// Updated: 2023-09-27

// Updated: 2023-11-06

// Updated: 2024-01-30

// Updated: 2024-02-08

// Updated: 2024-03-01

// Updated: 2024-03-19

// Updated: 2024-05-29

// Updated: 2024-09-11

// Updated: 2024-10-07

// Updated: 2024-12-20

// Updated: 2025-01-15

// Updated: 2025-04-01

// Updated: 2025-04-14

// Updated: 2025-06-04

// Updated: 2025-09-25

// Updated: 2026-01-19

// Updated: 2026-02-19

// Updated: 2026-03-07
