import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllCourses, deleteCourse } from '../../services/courseService';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Alert from '../../components/common/Alert';

const CourseManagement = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        fetchCourses();
    }, []);

    const fetchCourses = async () => {
        try {
            setLoading(true);
            const response = await getAllCourses();
            setCourses(response);
        } catch (err) {
            setError('Failed to load courses');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (courseId) => {
        if (!window.confirm('Are you sure you want to delete this course?')) return;

        try {
            await deleteCourse(courseId);
            setCourses(courses.filter(course => course.id !== courseId));
            setSuccess('Course deleted successfully');
        } catch (err) {
            setError('Failed to delete course');
        }
    };

    if (loading) return <div>Loading courses...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-serif text-primary-900">Course Management</h2>
                <Link to="/admin/courses/new">
                    <Button variant="primary">Create New Course</Button>
                </Link>
            </div>

            {error && <Alert type="error" message={error} onClose={() => setError('')} />}
            {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}

            <div className="grid gap-4">
                {courses.map(course => (
                    <Card key={course.id} className="flex justify-between items-center p-4">
                        <div className="flex items-center space-x-4">
                            <img
                                src={course.thumbnail}
                                alt={course.title}
                                className="w-16 h-10 object-cover rounded"
                            />
                            <div>
                                <h3 className="font-medium text-neutral-900">{course.title}</h3>
                                <p className="text-sm text-neutral-500">{course.category} • {course.level}</p>
                            </div>
                        </div>

                        <div className="flex items-center space-x-2">
                            <Link to={`/admin/courses/${course.id}/edit`}>
                                <Button variant="outline" className="text-sm">Edit</Button>
                            </Link>
                            <Button
                                variant="outline"
                                className="text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300 text-sm"
                                onClick={() => handleDelete(course.id)}
                            >
                                Delete
                            </Button>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default CourseManagement;
