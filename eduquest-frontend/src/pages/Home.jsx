import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import Spinner from '../components/common/Spinner';
import { getAllCourses } from '../services/courseService';
import { getAllTestimonials } from '../services/testimonialService';

const Home = () => {
    const [featuredCourses, setFeaturedCourses] = useState([]);
    const [testimonials, setTestimonials] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const [coursesData, testimonialsData] = await Promise.all([
                    getAllCourses({ limit: 3 }).catch(() => ({ data: [] })),
                    getAllTestimonials().catch(() => ({ data: [] })),
                ]);

                setFeaturedCourses(coursesData.data || []);
                // Show latest testimonials first
                // Check if testimonialsData is the array itself or if it's nested in data property
                const allTestimonials = Array.isArray(testimonialsData) ? testimonialsData : (testimonialsData.data || []);
                setTestimonials([...allTestimonials].reverse().slice(0, 3));
            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return (
        <div className="animate-fade-in">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-primary-50 via-white to-accent-purple/5 pt-20 pb-24 lg:pt-32 lg:pb-40">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Left Column - Text Content */}
                        <div className="animate-slide-up">
                            <Badge variant="primary" className="mb-6">
                                🎓 Transform Your Future
                            </Badge>
                            <h1 className="font-serif font-black text-5xl lg:text-6xl text-primary-900 mb-6 leading-tight">
                                Explore, Learn, and <span className="text-gradient">Thrive</span>
                            </h1>
                            <p className="text-xl text-neutral-700 mb-8 leading-relaxed">
                                Join thousands of learners worldwide on a journey to master new skills.
                                Access expertly crafted courses, learn from industry professionals, and
                                achieve your educational goals with EduQuest.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link to="/courses">
                                    <Button variant="accent" size="lg">
                                        Explore Courses
                                    </Button>
                                </Link>
                                <Link to="/about">
                                    <Button variant="outline" size="lg">
                                        Learn More
                                    </Button>
                                </Link>
                            </div>
                        </div>

                        {/* Right Column - Illustration */}
                        <div className="relative animate-float hidden lg:block">
                            <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-8">
                                <div className="space-y-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-14 h-14 rounded-lg bg-blue-100 flex items-center justify-center text-2xl">
                                            💻
                                        </div>
                                        <div className="flex-1">
                                            <div className="font-bold text-primary-900">Web Development</div>
                                            <div className="text-sm text-neutral-500">Master modern web tech</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="w-14 h-14 rounded-lg bg-purple-100 flex items-center justify-center text-2xl">
                                            📊
                                        </div>
                                        <div className="flex-1">
                                            <div className="font-bold text-primary-900">Data Science</div>
                                            <div className="text-sm text-neutral-500">Learn AI & Machine Learning</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="w-14 h-14 rounded-lg bg-orange-100 flex items-center justify-center text-2xl">
                                            🎨
                                        </div>
                                        <div className="flex-1">
                                            <div className="font-bold text-primary-900">UI/UX Design</div>
                                            <div className="text-sm text-neutral-500">Create beautiful interfaces</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="absolute -bottom-6 -right-6 w-full h-full bg-gradient-accent rounded-2xl opacity-20"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="section bg-white">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h2 className="font-serif font-bold text-4xl text-primary-900 mb-4">
                            Why Choose EduQuest?
                        </h2>
                        <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                            We provide everything you need to succeed in your learning journey
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                icon: '📚',
                                title: 'Expert-Led Courses',
                                description: 'Learn from industry professionals with years of real-world experience'
                            },
                            {
                                icon: '⚡',
                                title: 'Learn at Your Pace',
                                description: 'Flexible learning schedules that fit your lifestyle and commitments'
                            },
                            {
                                icon: '🎯',
                                title: 'Practical Projects',
                                description: 'Build real-world projects and add them to your professional portfolio'
                            },
                            {
                                icon: '🏆',
                                title: 'Certificates',
                                description: 'Earn recognized certificates upon course completion to boost your career'
                            },
                            {
                                icon: '💬',
                                title: 'Community Support',
                                description: 'Join a vibrant community of learners and get help when you need it'
                            },
                            {
                                icon: '📱',
                                title: 'Mobile Learning',
                                description: 'Access courses anytime, anywhere on any device with our mobile app'
                            },
                        ].map((feature, index) => (
                            <Card key={index} className="text-center">
                                <div className="text-5xl mb-4">{feature.icon}</div>
                                <h3 className="font-serif font-bold text-xl text-primary-900 mb-3">
                                    {feature.title}
                                </h3>
                                <p className="text-neutral-600 leading-relaxed">
                                    {feature.description}
                                </p>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Courses Section */}
            <section className="section bg-neutral-50">
                <div className="container-custom">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="font-serif font-bold text-4xl text-primary-900 mb-4">
                                Featured Courses
                            </h2>
                            <p className="text-lg text-neutral-600">
                                Start learning with our most popular courses
                            </p>
                        </div>
                        <Link to="/courses" className="hidden md:block">
                            <Button variant="outline">View All Courses</Button>
                        </Link>
                    </div>

                    {loading ? (
                        <div className="py-20">
                            <Spinner />
                        </div>
                    ) : featuredCourses.length > 0 ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {featuredCourses.map((course) => (
                                <Card key={course._id}>
                                    <div className="aspect-video bg-gradient-primary rounded-lg mb-4"></div>
                                    <Badge variant="primary" className="mb-3">
                                        {course.category || 'Course'}
                                    </Badge>
                                    <h3 className="font-serif font-bold text-xl text-primary-900 mb-2">
                                        {course.title}
                                    </h3>
                                    <p className="text-neutral-600 mb-4 line-clamp-2">
                                        {course.shortDescription || course.description}
                                    </p>
                                    <div className="flex items-center justify-between mb-4 text-sm text-neutral-500">
                                        <span>⭐ {course.rating || 4.5} ({course.reviewCount || 0} reviews)</span>
                                        <span>{course.duration || 0}h</span>
                                    </div>
                                    <Link to={`/courses/${course._id}`}>
                                        <Button variant="primary" className="w-full">
                                            Learn More
                                        </Button>
                                    </Link>
                                </Card>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20">
                            <p className="text-neutral-500 text-lg mb-6">
                                No courses available yet. Check back soon!
                            </p>
                            <Link to="/courses">
                                <Button variant="primary">Browse All Courses</Button>
                            </Link>
                        </div>
                    )}

                    <div className="mt-12 md:hidden text-center">
                        <Link to="/courses">
                            <Button variant="outline" className="w-full">View All Courses</Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Statistics Section */}
            <section className="section bg-gradient-primary text-white">
                <div className="container-custom">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                        {[
                            { number: '50,000+', label: 'Active Students' },
                            { number: '200+', label: 'Expert Courses' },
                            { number: '100+', label: 'Certified Instructors' },
                            { number: '95%', label: 'Success Rate' },
                        ].map((stat, index) => (
                            <div key={index}>
                                <div className="font-serif font-bold text-4xl lg:text-5xl mb-2">
                                    {stat.number}
                                </div>
                                <div className="text-primary-100 text-lg">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="section bg-white">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h2 className="font-serif font-bold text-4xl text-primary-900 mb-4">
                            What Our Students Say
                        </h2>
                        <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                            Join thousands of satisfied learners who have transformed their careers
                        </p>
                    </div>

                    {loading ? (
                        <div className="py-20">
                            <Spinner />
                        </div>
                    ) : testimonials.length > 0 ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {testimonials.map((testimonial) => (
                                <Card key={testimonial._id} className="relative">
                                    <div className="text-accent-orange text-4xl mb-4">"</div>
                                    <p className="text-neutral-700 mb-6 leading-relaxed">
                                        {testimonial.content}
                                    </p>
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-gradient-primary"></div>
                                        <div>
                                            <div className="font-semibold text-primary-900">
                                                {testimonial.name}
                                            </div>
                                            <div className="text-sm text-neutral-500">
                                                {testimonial.role || 'Student'}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-4 flex gap-1">
                                        {[...Array(testimonial.rating || 5)].map((_, i) => (
                                            <span key={i} className="text-accent-orange">⭐</span>
                                        ))}
                                    </div>
                                </Card>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20">
                            <p className="text-neutral-500 text-lg">
                                No testimonials available yet.
                            </p>
                        </div>
                    )}
                </div>
            </section>

            {/* CTA Section */}
            <section className="section bg-gradient-accent text-white">
                <div className="container-custom text-center">
                    <h2 className="font-serif font-bold text-4xl lg:text-5xl mb-6">
                        Ready to Start Learning?
                    </h2>
                    <p className="text-xl mb-8 max-w-2xl mx-auto opacity-95">
                        Join EduQuest today and unlock access to hundreds of courses taught by industry experts
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/courses">
                            <Button variant="secondary" size="lg">
                                Browse Courses
                            </Button>
                        </Link>
                        <Link to="/pricing">
                            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-accent-orange">
                                View Pricing
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
