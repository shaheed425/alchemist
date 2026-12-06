import { apiClient } from './client.js';

export const publicApi = {
  getHomepagePosters: () => apiClient.get('/homepage/posters').then((r) => r.data),
  getUpcomingPrograms: () => apiClient.get('/upcoming-programs').then((r) => r.data),
  getGallery: () => apiClient.get('/gallery').then((r) => r.data),
  getYogaClasses: () => apiClient.get('/yoga/classes').then((r) => r.data),
  getYogaClassBySlug: (slug) => apiClient.get(`/yoga/classes/${slug}`).then((r) => r.data),
  submitYogaRegistration: (payload) =>
    apiClient.post('/yoga/registrations', payload).then((r) => r.data),

  createDonation: (payload) => apiClient.post('/donations', payload).then((r) => r.data),
  getDonationPaymentConfig: (reference, sessionToken) =>
    apiClient
      .get(`/donations/${reference}/payment-config`, {
        headers: { Authorization: `Bearer ${sessionToken}` },
      })
      .then((r) => r.data),
  submitDonationPaymentDetails: (reference, sessionToken, formData) =>
    apiClient
      .post(`/donations/${reference}/payment-details`, formData, {
        headers: {
          Authorization: `Bearer ${sessionToken}`,
          'Content-Type': 'multipart/form-data',
        },
      })
      .then((r) => r.data),
};

