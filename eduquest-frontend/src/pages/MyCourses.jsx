import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getUserEnrollments } from '../services/enrollmentService';
import { getCourseById } from '../services/courseService';
import Spinner from '../components/common/Spinner';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';

const MyCourses = () => {
    const { user } = useAuth();
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchEnrolledCourses();
    }, [user]);

    const fetchEnrolledCourses = async () => {
        if (!user) return;

        try {
            setLoading(true);
            const response = await getUserEnrollments(user.id);
            const enrollments = response.data;

            // Fetch course details for each enrollment
            const coursesData = await Promise.all(
                enrollments.map(async (enrollment) => {
                    const courseResponse = await getCourseById(enrollment.courseId);
                    return {
                        ...courseResponse,
                        enrollment
                    };
                })
            );

            setCourses(coursesData);
        } catch (err) {
            console.error('Error fetching enrolled courses:', err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Spinner size="lg" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-neutral-50 py-12 px-4">
            <div className="max-w-7xl mx-auto">
                <h1 className="font-serif text-4xl text-primary-900 mb-8">My Courses</h1>

                {courses.length === 0 ? (
                    <Card className="p-12 text-center">
                        <p className="text-neutral-700 mb-4">You haven't enrolled in any courses yet.</p>
                        <Link to="/courses">
                            <Button variant="primary">Browse Courses</Button>
                        </Link>
                    </Card>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {courses.map((course) => (
                            <Card key={course.id} className="flex flex-col">
                                <img
                                    src={course.thumbnail}
                                    alt={course.title}
                                    className="w-full h-48 object-cover rounded-t-lg"
                                />
                                <div className="p-6 flex flex-col flex-1">
                                    <h3 className="font-serif text-xl text-primary-900 mb-2">{course.title}</h3>
                                    <p className="text-neutral-700 text-sm mb-4 line-clamp-2">{course.shortDescription}</p>

                                    {/* Progress Bar */}
                                    <div className="mb-4">
                                        <div className="flex justify-between text-sm mb-2">
                                            <span className="text-neutral-700">Progress</span>
                                            <span className="text-primary-700 font-medium">{course.enrollment.progress}%</span>
                                        </div>
                                        <div className="w-full bg-neutral-200 rounded-full h-2">
                                            <div
                                                className="bg-primary-500 h-2 rounded-full transition-all"
                                                style={{ width: `${course.enrollment.progress}%` }}
                                            />
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-neutral-200">
                                        {course.enrollment.completed ? (
                                            <Badge variant="success">Completed</Badge>
                                        ) : (
                                            <Badge variant="warning">In Progress</Badge>
                                        )}
                                        <Link to={`/courses/${course.id}`}>
                                            <Button variant="primary" size="sm">Continue</Button>
                                        </Link>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyCourses;
