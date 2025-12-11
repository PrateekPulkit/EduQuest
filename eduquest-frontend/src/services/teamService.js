import api from './api';

// Get all team members
export const getAllTeamMembers = async () => {
    return api.get('/team');
};

// Get single team member
export const getTeamMemberById = async (id) => {
    return api.get(`/team/${id}`);
};
