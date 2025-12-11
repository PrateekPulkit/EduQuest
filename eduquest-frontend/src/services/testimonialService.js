import api from './api';

// Get all approved testimonials
export const getAllTestimonials = async () => {
    return api.get('/testimonials');
};

// Submit new testimonial
export const createTestimonial = async (testimonialData) => {
    return api.post('/testimonials', testimonialData);
};

// Get testimonials by user ID
export const getTestimonialsByUser = async (userId) => {
    return api.get('/testimonials', {
        params: { userId }
    });
};

// Delete testimonial
export const deleteTestimonial = async (id) => {
    return api.delete(`/testimonials/${id}`);
};
