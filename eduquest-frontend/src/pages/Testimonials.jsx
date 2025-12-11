import { useState, useEffect } from 'react';
import Card from '../components/common/Card';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import Alert from '../components/common/Alert';
import { getAllTestimonials, createTestimonial, getTestimonialsByUser, deleteTestimonial } from '../services/testimonialService';
import { useAuth } from '../context/AuthContext';

const Testimonials = () => {
    const { user, isAuthenticated } = useAuth();
    const [testimonials, setTestimonials] = useState([]);
    const [myTestimonials, setMyTestimonials] = useState([]);
    const [formData, setFormData] = useState({ name: '', email: '', role: '', rating: 5, content: '' });
    const [alert, setAlert] = useState(null);

    useEffect(() => {
        fetchTestimonials();
        if (user) {
            fetchMyTestimonials();
        }
    }, [user]);

    const fetchTestimonials = async () => {
        try {
            const response = await getAllTestimonials().catch(() => ({ data: [] }));
            // Handle both wrapped and unwrapped responses (since we fixed the service but component might expect old format)
            // Actually, we fixed the service to return response directly, but let's be safe
            const data = response.data || response;
            setTestimonials(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchMyTestimonials = async () => {
        if (!user || !user.id) return;
        try {
            const response = await getTestimonialsByUser(user.id);
            const data = response.data || response;
            const allTestimonials = Array.isArray(data) ? data : [];
            // Client-side filtering as a fallback
            const filteredTestimonials = allTestimonials.filter(t => String(t.userId) === String(user.id));
            setMyTestimonials(filteredTestimonials);
        } catch (error) {
            console.error('Error fetching my testimonials:', error);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this testimonial?')) return;
        try {
            await deleteTestimonial(id);
            setMyTestimonials(myTestimonials.filter(t => t.id !== id));
            setAlert({ type: 'success', message: 'Testimonial deleted successfully' });
            setTimeout(() => setAlert(null), 3000);
        } catch (error) {
            setAlert({ type: 'error', message: 'Failed to delete testimonial' });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createTestimonial({ ...formData, userId: user?.id });
            setAlert({ type: 'success', message: 'Thank you! Your testimonial has been submitted.' });
            setFormData({ name: '', email: '', role: '', rating: 5, content: '' });
            fetchMyTestimonials(); // Refresh my testimonials
            setTimeout(() => setAlert(null), 5000);
        } catch (error) {
            setAlert({ type: 'error', message: 'Failed to submit testimonial. Please try again.' });
        }
    };

    return (
        <div>
            <section className="bg-gradient-to-br from-primary-50 to-white py-20">
                <div className="container-custom text-center">
                    <h1 className="font-serif font-black text-5xl text-primary-900 mb-6">Student Testimonials</h1>
                </div>
            </section>

            <section className="section">
                <div className="container-custom">
                    {testimonials.length > 0 && (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                            {testimonials.map((t) => (
                                <Card key={t._id}>
                                    <div className="flex gap-1 mb-4">
                                        {[...Array(t.rating)].map((_, i) => (<span key={i}>⭐</span>))}
                                    </div>
                                    <p className="text-neutral-700 mb-4">{t.content}</p>
                                    <div className="font-semibold text-primary-900">{t.name}</div>
                                    <div className="text-sm text-neutral-500">{t.role}</div>
                                </Card>
                            ))}
                        </div>
                    )}

                    {/* My Testimonials Section */}
                    {isAuthenticated && myTestimonials.length > 0 && (
                        <div className="mb-16">
                            <h2 className="font-serif font-bold text-2xl text-primary-900 mb-6">My Testimonials</h2>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {myTestimonials.map((t) => (
                                    <Card key={t.id} className="relative group">
                                        <div className="flex gap-1 mb-4">
                                            {[...Array(t.rating)].map((_, i) => (<span key={i}>⭐</span>))}
                                        </div>
                                        <p className="text-neutral-700 mb-4">{t.content}</p>
                                        <div className="font-semibold text-primary-900">{t.name}</div>
                                        <div className="text-sm text-neutral-500">{t.role}</div>

                                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button
                                                onClick={() => handleDelete(t.id)}
                                                className="text-red-500 hover:text-red-700 bg-white rounded-full p-2 shadow-sm hover:shadow-md transition-all"
                                                title="Delete Testimonial"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                                    <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                                                </svg>
                                            </button>
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    )}

                    <Card className="max-w-2xl mx-auto">
                        <h2 className="font-serif font-bold text-2xl text-primary-900 mb-6">Share Your Story</h2>
                        {alert && <Alert type={alert.type} message={alert.message} onClose={() => setAlert(null)} className="mb-6" />}
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <Input label="Name" name="name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                            <Input label="Email" name="email" type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                            <Input label="Role" name="role" value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} />
                            <div>
                                <label className="block text-sm font-medium text-neutral-700 mb-2">Rating</label>
                                <select className="input" value={formData.rating} onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}>
                                    {[5, 4, 3, 2, 1].map(n => <option key={n} value={n}>{n} Stars</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-neutral-700 mb-2">Your Testimonial *</label>
                                <textarea className="textarea" required value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} />
                            </div>
                            <Button type="submit" variant="primary" className="w-full">Submit Testimonial</Button>
                        </form>
                    </Card>
                </div>
            </section>
        </div>
    );
};

export default Testimonials;
