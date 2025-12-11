import api from './api';

// Get all courses with optional filters
export const getAllCourses = async (params = {}) => {
    return api.get('/courses', { params });
};

// Get single course by ID
export const getCourseById = async (id) => {
    return api.get(`/courses/${id}`);
};

// Create new course
export const createCourse = async (courseData) => {
    return api.post('/courses', courseData);
};

// Update course
export const updateCourse = async (id, courseData) => {
    return api.put(`/courses/${id}`, courseData);
};

// Delete course
export const deleteCourse = async (id) => {
    return api.delete(`/courses/${id}`);
};

// Get lessons for a course
export const getCourseLessons = async (courseId) => {
    return api.get(`/courses/${courseId}/lessons`);
};
