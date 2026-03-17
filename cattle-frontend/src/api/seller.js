import api from './axios';

export const uploadImage = (formData) =>
  api.post('/seller/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

export const publishListing = (data) => api.post('/seller/publish', data);
export const getMyListings  = ()     => api.get('/seller/listings');