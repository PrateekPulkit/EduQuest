import { useState } from 'react';
import Card from '../components/common/Card';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import Alert from '../components/common/Alert';
import { submitContactMessage } from '../services/contactService';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [alert, setAlert] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await submitContactMessage(formData);
            setAlert({ type: 'success', message: 'Thank you! We\'ll get back to you soon.' });
            setFormData({ name: '', email: '', subject: '', message: '' });
        } catch (error) {
            setAlert({ type: 'error', message: 'Failed to send message. Please try again.' });
        } finally {
            setLoading(false);
            setTimeout(() => setAlert(null), 5000);
        }
    };

    return (
        <div>
            <section className="bg-gradient-to-br from-primary-50 to-white py-20">
                <div className="container-custom text-center">
                    <h1 className="font-serif font-black text-5xl text-primary-900 mb-6">Get in Touch</h1>
                    <p className="text-xl text-neutral-700">We'd love to hear from you</p>
                </div>
            </section>

            <section className="section">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-12">
                        <div>
                            <h2 className="font-serif font-bold text-3xl text-primary-900 mb-6">Contact Information</h2>
                            <div className="space-y-6">
                                <div>
                                    <h3 className="font-semibold text-primary-900 mb-2">📧 Email</h3>
                                    <p className="text-neutral-700">support@eduquest.com</p>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-primary-900 mb-2">📞 Phone</h3>
                                    <p className="text-neutral-700">+1 (555) 123-4567</p>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-primary-900 mb-2">🏢 Office</h3>
                                    <p className="text-neutral-700">123 Education Street<br />Learning City, LC 12345</p>
                                </div>
                            </div>
                        </div>

                        <Card>
                            <h2 className="font-serif font-bold text-2xl text-primary-900 mb-6">Send us a Message</h2>
                            {alert && <Alert type={alert.type} message={alert.message} onClose={() => setAlert(null)} className="mb-6" />}
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <Input label="Name" name="name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                                <Input label="Email" name="email" type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                                <Input label="Subject" name="subject" required value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} />
                                <div>
                                    <label className="block text-sm font-medium text-neutral-700 mb-2">Message *</label>
                                    <textarea className="textarea" required value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} />
                                </div>
                                <Button type="submit" variant="primary" className="w-full" disabled={loading}>
                                    {loading ? 'Sending...' : 'Send Message'}
                                </Button>
                            </form>
                        </Card>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
