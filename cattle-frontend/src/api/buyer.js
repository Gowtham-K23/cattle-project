import api from './axios';

export const getAllListings  = ()       => api.get('/buyer/listings');
export const getListingById = (id)     => api.get(`/buyer/listings/${id}`);
export const contactSeller  = (data)   => api.post('/buyer/contact', data);
export const getMyInquiries = ()       => api.get('/buyer/my-inquiries');