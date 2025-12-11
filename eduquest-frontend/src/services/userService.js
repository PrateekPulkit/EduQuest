import api from './api';

// Get user by ID
export const getUserById = async (userId) => {
    try {
        const response = await api.get(`/users/${userId}`);
        return response;
    } catch (error) {
        console.error('Error fetching user:', error);
        throw error;
    }
};

// Update user profile
export const updateUserProfile = async (userId, updates) => {
    try {
        const response = await api.patch(`/users/${userId}`, {
            ...updates,
            updatedAt: new Date().toISOString()
        });

        // Update localStorage
        localStorage.setItem('eduquest_user', JSON.stringify(response));

        return response;
    } catch (error) {
        console.error('Error updating user profile:', error);
        throw error;
    }
};

// Add course to user's enrolled courses
export const addEnrolledCourse = async (userId, courseId) => {
    try {
        const user = await getUserById(userId);
        const enrolledCourses = user.enrolledCourses || [];

        if (!enrolledCourses.includes(courseId)) {
            enrolledCourses.push(courseId);
            return await updateUserProfile(userId, { enrolledCourses });
        }

        return user;
    } catch (error) {
        console.error('Error adding enrolled course:', error);
        throw error;
    }
};

// Get all users (Admin only)
export const getAllUsers = async () => {
    try {
        const response = await api.get('/users');
        return response;
    } catch (error) {
        console.error('Error fetching users:', error);
        throw error;
    }
};

// Delete user (Admin only)
export const deleteUser = async (userId) => {
    try {
        await api.delete(`/users/${userId}`);
        return true;
    } catch (error) {
        console.error('Error deleting user:', error);
        throw error;
    }
};

// Update user role (Admin only)
export const updateUserRole = async (userId, role) => {
    try {
        const response = await api.patch(`/users/${userId}`, { role });
        return response;
    } catch (error) {
        console.error('Error updating user role:', error);
        throw error;
    }
};
