import api from './api';

// Submit contact message
export const submitContactMessage = async (messageData) => {
    return api.post('/contact', messageData);
};
