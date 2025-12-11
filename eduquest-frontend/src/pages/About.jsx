import { Link } from 'react-router-dom';
import { FiTarget, FiAward, FiUsers, FiClock, FiCheckCircle, FiArrowRight } from 'react-icons/fi';

const About = () => {
    const stats = [
        { label: 'Active Students', value: '10,000+' },
        { label: 'Expert Instructors', value: '200+' },
        { label: 'Quality Courses', value: '500+' },
        { label: 'Countries Reached', value: '50+' },
    ];

    const features = [
        {
            icon: <FiClock className="w-6 h-6" />,
            title: 'Flexible Learning',
            description: 'Learn at your own pace, anytime, anywhere. Lifetime access to all courses.'
        },
        {
            icon: <FiUsers className="w-6 h-6" />,
            title: 'Expert Instructors',
            description: 'Learn from industry professionals who are passionate about sharing their knowledge.'
        },
        {
            icon: <FiAward className="w-6 h-6" />,
            title: 'Recognized Certificates',
            description: 'Earn certificates upon completion to showcase your skills to employers.'
        },
        {
            icon: <FiTarget className="w-6 h-6" />,
            title: 'Practical Projects',
            description: 'Apply what you learn with hands-on projects and real-world scenarios.'
        }
    ];

    return (
        <div className="animate-fade-in">
            {/* Hero Section */}
            <section className="bg-primary-900 py-24 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-accent-purple rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-orange rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>
                </div>
                <div className="container-custom relative z-10 text-center">
                    <h1 className="font-sans font-black text-5xl md:text-6xl text-white mb-6">About EduQuest</h1>
                    <p className="text-xl text-primary-100 max-w-3xl mx-auto font-light leading-relaxed">
                        Empowering learners worldwide with quality education and expert instruction.
                        We are on a mission to transform lives through learning.
                    </p>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-12 bg-white -mt-16 relative z-20 container-custom">
                <div className="bg-white rounded-2xl shadow-soft-lg p-8 grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center">
                            <div className="text-4xl font-black text-accent-orange mb-2">{stat.value}</div>
                            <div className="text-neutral-600 font-medium">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Mission Section */}
            <section className="section">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-6">
                                Our Mission
                            </div>
                            <h2 className="font-serif font-bold text-4xl text-primary-900 mb-6 leading-tight">
                                Democratizing Education for Everyone, Everywhere
                            </h2>
                            <p className="text-lg text-neutral-600 leading-relaxed mb-6">
                                At EduQuest, we believe that quality education should be accessible to everyone.
                                We are committed to removing barriers to learning and providing world-class courses taught by industry experts.
                            </p>
                            <ul className="space-y-4 mb-8">
                                {[
                                    'Access to high-quality content',
                                    'Learn from industry experts',
                                    'Affordable pricing for all',
                                    'Community-driven learning'
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center text-neutral-700">
                                        <FiCheckCircle className="text-accent-green mr-3 flex-shrink-0" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-tr from-primary-500 to-accent-purple rounded-2xl transform rotate-3 opacity-20"></div>
                            <img
                                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1471&q=80"
                                alt="Team working together"
                                className="relative rounded-2xl shadow-xl w-full object-cover h-[500px]"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section bg-neutral-50">
                <div className="container-custom">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="font-serif font-bold text-4xl text-primary-900 mb-4">Why Choose EduQuest?</h2>
                        <p className="text-lg text-neutral-600">
                            We provide a comprehensive learning experience designed to help you succeed in your career and personal growth.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, index) => (
                            <div key={index} className="bg-white p-8 rounded-xl shadow-soft hover:shadow-soft-lg transition-all duration-300 hover:-translate-y-1">
                                <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mb-6">
                                    {feature.icon}
                                </div>
                                <h3 className="font-serif font-bold text-xl text-primary-900 mb-3">{feature.title}</h3>
                                <p className="text-neutral-600 leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-primary-900 relative overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-accent-purple rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                </div>
                <div className="container-custom relative z-10 text-center">
                    <h2 className="font-serif font-bold text-4xl md:text-5xl text-white mb-8">
                        Ready to Start Your Learning Journey?
                    </h2>
                    <p className="text-xl text-primary-100 mb-10 max-w-2xl mx-auto">
                        Join thousands of students who are already learning and growing with EduQuest.
                    </p>
                    <Link to="/courses" className="inline-flex items-center px-8 py-4 bg-accent-orange text-white rounded-full font-bold text-lg hover:bg-accent-orange/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
                        Explore Courses <FiArrowRight className="ml-2" />
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default About;
