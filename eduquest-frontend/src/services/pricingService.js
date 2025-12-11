import api from './api';

// Get all pricing plans
export const getAllPricingPlans = async () => {
    return api.get('/pricing');
};

// Get single pricing plan by slug
export const getPricingPlanBySlug = async (slug) => {
    return api.get(`/pricing/${slug}`);
};

// Get single pricing plan by ID
export const getPricingPlanById = async (id) => {
    return api.get(`/pricing/${id}`);
};
