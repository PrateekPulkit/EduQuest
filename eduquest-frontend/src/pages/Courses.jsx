import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiClock, FiStar, FiBook, FiArrowRight } from 'react-icons/fi';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import Spinner from '../components/common/Spinner';
import { getAllCourses } from '../services/courseService';

const Courses = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const data = await getAllCourses();
                setCourses(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error('Error fetching courses:', error);
                setCourses([]);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const filteredCourses = courses.filter(course =>
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (course.description || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="animate-fade-in">
            {/* Hero Section */}
            <section className="bg-primary-900 py-24 relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-96 h-96 bg-accent-purple rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-orange rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
                </div>

                <div className="container-custom relative z-10">
                    <div className="max-w-3xl mx-auto text-center">
                        <h1 className="font-sans font-black text-5xl md:text-6xl text-white mb-6 leading-tight">
                            Expand Your Knowledge
                        </h1>
                        <p className="text-xl text-primary-100 mb-10 font-light">
                            Master new skills with our expert-led courses. From coding to design, we have everything you need to succeed.
                        </p>

                        {/* Search Bar */}
                        <div className="max-w-xl mx-auto relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <FiSearch className="h-5 w-5 text-neutral-400" />
                            </div>
                            <input
                                type="text"
                                className="w-full pl-11 pr-4 py-4 rounded-full border-none focus:ring-2 focus:ring-accent-orange shadow-lg text-lg"
                                placeholder="Search for courses..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Courses Grid */}
            <section className="section bg-neutral-50">
                <div className="container-custom">
                    {loading ? (
                        <div className="py-20 flex justify-center">
                            <Spinner size="lg" />
                        </div>
                    ) : filteredCourses.length > 0 ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredCourses.map((course) => (
                                <Card key={course.id} padding={false} className="flex flex-col h-full group overflow-hidden border-none shadow-lg hover:shadow-xl transition-all duration-300">
                                    {/* Image Container */}
                                    <div className="relative h-52 overflow-hidden">
                                        <img
                                            src={course.thumbnail}
                                            alt={course.title}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                        <div className="absolute top-4 right-4">
                                            <Badge variant="primary" className="bg-white/90 backdrop-blur-sm text-primary-900 font-bold shadow-sm">
                                                {course.category || 'Course'}
                                            </Badge>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-6 flex flex-col flex-1 bg-white">
                                        <h3 className="font-serif font-bold text-xl text-primary-900 mb-3 line-clamp-2 group-hover:text-primary-600 transition-colors">
                                            {course.title}
                                        </h3>

                                        <p className="text-neutral-600 mb-6 line-clamp-2 flex-1 text-sm leading-relaxed">
                                            {course.shortDescription || course.description}
                                        </p>

                                        {/* Meta Info */}
                                        <div className="flex items-center justify-between mb-6 pt-4 border-t border-neutral-100">
                                            <div className="flex items-center gap-1.5 text-sm font-medium text-neutral-600">
                                                <FiStar className="text-accent-orange fill-current" />
                                                <span>{course.rating || 4.5}</span>
                                                <span className="text-neutral-400 font-normal">({course.reviewCount || 120})</span>
                                            </div>
                                            <div className="flex items-center gap-1.5 text-sm font-medium text-neutral-600">
                                                <FiClock className="text-primary-500" />
                                                <span>{course.duration || 10}h</span>
                                            </div>
                                        </div>

                                        <Link
                                            to={`/courses/${course.id}`}
                                            className="btn-primary w-full flex items-center justify-center gap-2 group-hover:bg-primary-800 transition-all"
                                        >
                                            <span>View Details</span>
                                            <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                                        </Link>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-neutral-100 mb-4">
                                <FiBook className="h-8 w-8 text-neutral-400" />
                            </div>
                            <h3 className="text-xl font-bold text-neutral-900 mb-2">No courses found</h3>
                            <p className="text-neutral-500">
                                {searchTerm ? `We couldn't find any courses matching "${searchTerm}"` : 'Check back later for new courses.'}
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Courses;
