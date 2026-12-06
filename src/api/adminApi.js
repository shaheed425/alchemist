import { apiClient } from './client.js';

export const adminApi = {
  login: (payload) => apiClient.post('/admin/auth/login', payload).then((r) => r.data),
  logout: () => apiClient.post('/admin/auth/logout').then((r) => r.data),
  me: () => apiClient.get('/admin/auth/me').then((r) => r.data),
  changePassword: (payload) =>
    apiClient.post('/admin/auth/change-password', payload).then((r) => r.data),
  getDashboard: () => apiClient.get('/admin/dashboard').then((r) => r.data),
  uploadImage: (formData, onUploadProgress) =>
    apiClient
      .post('/admin/upload-image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress,
      })
      .then((r) => r.data),

  // Homepage Carousel
  getPosters: () => apiClient.get('/admin/homepage/posters').then((r) => r.data),
  savePoster: (slotNumber, formData, onUploadProgress) =>
    apiClient
      .put(`/admin/homepage/posters/${slotNumber}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress,
      })
      .then((r) => r.data),
  deletePoster: (slotNumber) =>
    apiClient.delete(`/admin/homepage/posters/${slotNumber}`).then((r) => r.data),
  reorderPosters: (order) =>
    apiClient.patch('/admin/homepage/posters/reorder', { order }).then((r) => r.data),

  // Upcoming Programs Posters (single image field, supports bulk multi-upload)
  getUpcomingPrograms: () => apiClient.get('/admin/upcoming-programs').then((r) => r.data),
  uploadUpcomingPrograms: (formData, onUploadProgress) =>
    apiClient
      .post('/admin/upcoming-programs', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress,
      })
      .then((r) => r.data),
  updateUpcomingProgram: (id, payload) =>
    apiClient.patch(`/admin/upcoming-programs/${id}`, payload).then((r) => r.data),
  deleteUpcomingProgram: (id) =>
    apiClient.delete(`/admin/upcoming-programs/${id}`).then((r) => r.data),

  // Gallery
  getGallery: () => apiClient.get('/admin/gallery').then((r) => r.data),
  createGalleryItem: (formData) =>
    apiClient
      .post('/admin/gallery', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data),
  updateGalleryItem: (id, formData) =>
    apiClient
      .patch(`/admin/gallery/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data),
  deleteGalleryItem: (id) => apiClient.delete(`/admin/gallery/${id}`).then((r) => r.data),

  // Yoga Classes
  getYogaClasses: () => apiClient.get('/admin/yoga/classes').then((r) => r.data),
  createYogaClass: (formData) =>
    apiClient
      .post('/admin/yoga/classes', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data),
  updateYogaClass: (id, formData) =>
    apiClient
      .patch(`/admin/yoga/classes/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data),
  deleteYogaClass: (id) => apiClient.delete(`/admin/yoga/classes/${id}`).then((r) => r.data),

  // Yoga Registrations
  getYogaRegistrations: (params) =>
    apiClient.get('/admin/yoga/registrations', { params }).then((r) => r.data),
  updateYogaRegistrationStatus: (id, registrationStatus) =>
    apiClient
      .patch(`/admin/yoga/registrations/${id}`, { registrationStatus })
      .then((r) => r.data),

  // Donations
  getDonations: (params) => apiClient.get('/admin/donations', { params }).then((r) => r.data),
  getDonationById: (id) => apiClient.get(`/admin/donations/${id}`).then((r) => r.data),
  updateDonationStatus: (id, payload) =>
    apiClient.patch(`/admin/donations/${id}/status`, payload).then((r) => r.data),

  // Donation Settings
  getDonationSettings: () => apiClient.get('/admin/donation-settings').then((r) => r.data),
  updateDonationSettings: (formData) =>
    apiClient
      .patch('/admin/donation-settings', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data),
};

