import api from './api';

// Get all blog posts with optional pagination and filters
export const getAllBlogPosts = async (params = {}) => {
    return api.get('/blog', { params });
};

// Get single blog post by slug
export const getBlogPostBySlug = async (slug) => {
    return api.get(`/blog?slug=${slug}`);
};

// Create new blog post
export const createBlogPost = async (postData) => {
    return api.post('/blog', postData);
};

// Update blog post
export const updateBlogPost = async (id, postData) => {
    return api.put(`/blog/${id}`, postData);
};

// Delete blog post
export const deleteBlogPost = async (id) => {
    return api.delete(`/blog/${id}`);
};
