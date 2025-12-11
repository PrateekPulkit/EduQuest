import api from './api';

// Enroll in a course
export const enrollInCourse = async (courseId, userId, paymentStatus, paymentAmount = 0) => {
    try {
        const enrollment = {
            userId,
            courseId,
            enrolledAt: new Date().toISOString(),
            progress: 0,
            completed: false,
            paymentStatus,
            paymentAmount
        };

        const response = await api.post('/enrollments', enrollment);
        return response;
    } catch (error) {
        console.error('Enrollment error:', error);
        throw error;
    }
};

// Create enrollment (alternative interface)
export const createEnrollment = async (enrollmentData) => {
    try {
        const response = await api.post('/enrollments', enrollmentData);
        return response;
    } catch (error) {
        console.error('Enrollment error:', error);
        throw error;
    }
};

// Get all enrollments for a user
export const getUserEnrollments = async (userId) => {
    try {
        const response = await api.get('/enrollments', {
            params: { userId }
        });
        return response;
    } catch (error) {
        console.error('Error fetching enrollments:', error);
        throw error;
    }
};

// Check if user is enrolled in a course
export const isEnrolled = async (userId, courseId) => {
    try {
        const response = await api.get('/enrollments', {
            params: { userId, courseId }
        });
        return response && response.length > 0;
    } catch (error) {
        console.error('Error checking enrollment:', error);
        return false;
    }
};

// Update progress for an enrollment
export const updateProgress = async (enrollmentId, progress) => {
    try {
        const response = await api.patch(`/enrollments/${enrollmentId}`, {
            progress,
            completed: progress >= 100
        });
        return response;
    } catch (error) {
        console.error('Error updating progress:', error);
        throw error;
    }
};

// Get enrollment details
export const getEnrollment = async (userId, courseId) => {
    try {
        const response = await api.get('/enrollments', {
            params: { userId, courseId }
        });
        return response && response.length > 0 ? response[0] : null;
    } catch (error) {
        console.error('Error getting enrollment:', error);
        return null;
    }
};
