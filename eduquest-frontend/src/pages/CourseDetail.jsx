import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getCourseById } from '../services/courseService';
import { isEnrolled, createEnrollment } from '../services/enrollmentService';
import { getAllTestimonials } from '../services/testimonialService';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Card from '../components/common/Card';
import Spinner from '../components/common/Spinner';
import Alert from '../components/common/Alert';

const CourseDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user, isAuthenticated } = useAuth();

    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [enrolled, setEnrolled] = useState(false);
    const [enrolling, setEnrolling] = useState(false);
    const [error, setError] = useState('');
    const [testimonials, setTestimonials] = useState([]);

    useEffect(() => {
        fetchCourse();
        fetchTestimonials();
    }, [id, user]);

    const fetchCourse = async () => {
        try {
            setLoading(true);
            const courseData = await getCourseById(id);
            console.log('Course data:', courseData);
            setCourse(courseData);

            // Check if user is enrolled
            if (user) {
                const isUserEnrolled = await isEnrolled(user.id, id);
                setEnrolled(isUserEnrolled);
            }
        } catch (err) {
            setError('Failed to load course');
        } finally {
            setLoading(false);
        }
    };

    const fetchTestimonials = async () => {
        try {
            const data = await getAllTestimonials();
            // In a real app, we would filter by courseId. 
            // For now, we'll show random testimonials to simulate course reviews.
            // Check if data is an array or if it's nested in data.data
            const testimonialList = Array.isArray(data) ? data : (data.data || []);
            // Show latest testimonials first
            setTestimonials([...testimonialList].reverse().slice(0, 3));
        } catch (error) {
            console.error('Error fetching testimonials:', error);
        }
    };

    const handleEnroll = async () => {
        if (!isAuthenticated) {
            navigate('/login', { state: { from: { pathname: `/courses/${id}` } } });
            return;
        }

        if (course.isFree) {
            // Direct enrollment for free courses
            setEnrolling(true);
            try {
                await createEnrollment({
                    userId: user.id,
                    courseId: course.id,
                    enrolledAt: new Date().toISOString(),
                    progress: 0,
                    completed: false,
                    paymentStatus: 'free',
                    paymentAmount: 0
                });
                setEnrolled(true);
                setError('');
            } catch (err) {
                setError('Failed to enroll. Please try again.');
            } finally {
                setEnrolling(false);
            }
        } else {
            // Navigate to payment for paid courses
            navigate(`/payment/${course.id}`);
        }
    };

    // Hardcoded YouTube URLs for free courses (to avoid db.json issues)
    const getFreeCoursevideURL = (courseId) => {
        const videoUrls = {
            '4': 'https://www.youtube.com/watch?v=W6NZfCO5SIk',  // JavaScript Fundamentals
            '6': 'https://www.youtube.com/watch?v=nU-IIXBWlS4',  // Digital Marketing
            '9': 'https://www.youtube.com/watch?v=9QTCvayLhCA',  // Graphic Design
            '10': 'https://www.youtube.com/watch?v=hXSFdwIOfnE'  // Cybersecurity
        };
        return videoUrls[courseId] || null;
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Spinner size="lg" />
            </div>
        );
    }

    if (!course) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="font-serif text-3xl text-primary-900 mb-4">Course Not Found</h1>
                    <Button onClick={() => navigate('/courses')} variant="primary">
                        Browse All Courses
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-neutral-50">
            {/* Hero Section */}
            <div className="bg-primary-900 text-white py-16">
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <div className="flex gap-2 mb-4">
                                <Badge variant={
                                    course.level === 'beginner' ? 'success' :
                                        course.level === 'intermediate' ? 'warning' : 'error'
                                }>
                                    {course.level}
                                </Badge>
                                <Badge variant="default">{course.category}</Badge>
                            </div>
                            <h1 className="font-serif text-4xl lg:text-5xl mb-4">{course.title}</h1>
                            <p className="text-xl text-neutral-300 mb-6">{course.shortDescription}</p>
                            <div className="flex items-center gap-6 text-neutral-300">
                                <div className="flex items-center gap-2">
                                    <span>⭐ {course.rating}</span>
                                    <span>({course.reviewCount} reviews)</span>
                                </div>
                                <div>{course.enrollmentCount.toLocaleString()} students</div>
                                <div>{course.duration} hours</div>
                            </div>
                        </div>
                        <Card className="p-6">
                            <img
                                src={course.thumbnail}
                                alt={course.title}
                                className="w-full h-64 object-cover rounded-lg mb-6"
                            />
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    {course.isFree ? (
                                        <span className="text-3xl font-bold text-accent-green">Free</span>
                                    ) : (
                                        <span className="text-3xl font-bold text-primary-700">${course.price}</span>
                                    )}
                                </div>
                                <div className="flex items-center gap-2">
                                    <img
                                        src={course.instructor?.avatar}
                                        alt={course.instructor?.name}
                                        className="w-10 h-10 rounded-full"
                                    />
                                    <div className="text-sm">
                                        <p className="font-medium">{course.instructor?.name}</p>
                                        <p className="text-neutral-600">Instructor</p>
                                    </div>
                                </div>
                            </div>

                            {error && <Alert type="error" className="mb-4" onClose={() => setError('')}>{error}</Alert>}

                            {enrolled ? (
                                <div className="space-y-3">
                                    <Badge variant="success" className="block text-center mb-4">✓ Enrolled</Badge>
                                    {course.isFree && getFreeCoursevideURL(course.id) ? (
                                        <Button
                                            variant="primary"
                                            className="w-full"
                                            onClick={() => window.open(getFreeCoursevideURL(course.id), '_blank')}
                                        >
                                            ▶ Watch on YouTube
                                        </Button>
                                    ) : null}
                                    <Button
                                        variant="outline"
                                        className="w-full"
                                        onClick={() => navigate('/my-courses')}
                                    >
                                        Go to My Courses
                                    </Button>
                                </div>
                            ) : (
                                <Button
                                    variant="primary"
                                    className="w-full"
                                    onClick={handleEnroll}
                                    disabled={enrolling}
                                >
                                    {enrolling ? 'Enrolling...' : (course.isFree ? 'Enroll for Free' : 'Enroll Now')}
                                </Button>
                            )}
                        </Card>
                    </div>
                </div>
            </div>

            {/* Course Content */}
            <div className="section">
                <div className="container-custom">
                    <div className="max-w-4xl">
                        <h2 className="font-serif text-3xl text-primary-900 mb-6">About This Course</h2>
                        <p className="text-neutral-700 text-lg whitespace-pre-line mb-8">{course.description}</p>

                        {course.tags && course.tags.length > 0 && (
                            <div className="mb-12">
                                <h3 className="font-semibold text-xl text-primary-900 mb-4">Tags</h3>
                                <div className="flex flex-wrap gap-2">
                                    {course.tags.map((tag, index) => (
                                        <Badge key={index} variant="default">
                                            {tag}
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Student Reviews Section */}
                        {testimonials.length > 0 && (
                            <div className="border-t border-neutral-200 pt-12">
                                <h2 className="font-serif text-3xl text-primary-900 mb-8">Student Reviews</h2>
                                <div className="grid md:grid-cols-2 gap-6">
                                    {testimonials.map((t) => (
                                        <Card key={t._id} className="bg-white">
                                            <div className="flex items-center gap-2 mb-3">
                                                <div className="flex text-accent-orange text-sm">
                                                    {[...Array(t.rating || 5)].map((_, i) => (
                                                        <span key={i}>⭐</span>
                                                    ))}
                                                </div>
                                                <span className="text-neutral-400 text-sm">• {t.role || 'Student'}</span>
                                            </div>
                                            <p className="text-neutral-700 mb-4 italic">"{t.content}"</p>
                                            <div className="font-semibold text-primary-900">{t.name}</div>
                                        </Card>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseDetail;
