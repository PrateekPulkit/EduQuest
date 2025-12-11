import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getCourseById } from '../services/courseService';
import { getPricingPlanById } from '../services/pricingService';
import { createEnrollment } from '../services/enrollmentService';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Input from '../components/common/Input';
import Spinner from '../components/common/Spinner';
import Alert from '../components/common/Alert';

const Payment = () => {
    const { courseId, planId } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const location = useLocation();

    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);
    const [error, setError] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('card');
    const [formData, setFormData] = useState({
        cardNumber: '',
        cardName: '',
        expiryDate: '',
        cvv: '',
        upiId: ''
    });

    const isSubscription = !!planId;

    useEffect(() => {
        fetchItem();
    }, [courseId, planId]);

    const fetchItem = async () => {
        try {
            let response;
            if (isSubscription) {
                response = await getPricingPlanById(planId);
            } else {
                response = await getCourseById(courseId);
            }
            setItem(response.data || response);
        } catch (err) {
            setError('Failed to load details');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Validation
        if (paymentMethod === 'card') {
            if (!formData.cardNumber || !formData.cardName || !formData.expiryDate || !formData.cvv) {
                setError('Please fill in all card details');
                return;
            }
        } else if (paymentMethod === 'upi') {
            if (!formData.upiId) {
                setError('Please enter your UPI ID');
                return;
            }
        }

        setProcessing(true);

        // Simulate payment processing
        setTimeout(async () => {
            try {
                if (!isSubscription) {
                    // Create enrollment after successful payment for courses
                    await createEnrollment({
                        userId: user.id,
                        courseId: item.id,
                        enrolledAt: new Date().toISOString(),
                        progress: 0,
                        completed: false,
                        paymentStatus: 'paid',
                        paymentAmount: item.price
                    });

                    navigate('/my-courses', {
                        state: { message: `Successfully enrolled in ${item.title}!` }
                    });
                } else {
                    // For subscription, just redirect to home or dashboard with success message
                    // (Assuming no backend endpoint for subscriptions yet)
                    navigate('/', {
                        state: { message: `Successfully subscribed to ${item.name} plan!` }
                    });
                }
            } catch (err) {
                setError('Payment failed. Please try again.');
                setProcessing(false);
            }
        }, 2000);
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Spinner size="lg" />
            </div>
        );
    }

    if (!item) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p>Item not found</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-neutral-50 py-12 px-4">
            <div className="max-w-2xl mx-auto">
                <h1 className="font-serif text-4xl text-primary-900 mb-8">Complete Payment</h1>

                {error && <Alert type="error" className="mb-6" onClose={() => setError('')}>{error}</Alert>}

                <div className="grid grid-cols-1 gap-6">
                    {/* Order Summary */}
                    <Card className="p-6">
                        <h2 className="font-semibold text-xl text-primary-900 mb-4">Order Summary</h2>
                        <div className="flex gap-4 mb-4">
                            {item.thumbnail && (
                                <img
                                    src={item.thumbnail}
                                    alt={item.title}
                                    className="w-24 h-24 object-cover rounded"
                                />
                            )}
                            <div>
                                <h3 className="font-medium text-neutral-900">{isSubscription ? item.name + ' Plan' : item.title}</h3>
                                {!isSubscription && <p className="text-sm text-neutral-600">{item.instructor?.name}</p>}
                                {isSubscription && <p className="text-sm text-neutral-600">Billed {item.billingPeriod}</p>}
                            </div>
                        </div>
                        <div className="border-t border-neutral-200 pt-4 flex justify-between items-center">
                            <span className="text-lg font-semibold text-neutral-900">Total</span>
                            <span className="text-2xl font-bold text-primary-700">${item.price}</span>
                        </div>
                    </Card>

                    {/* Payment Method Selection */}
                    <Card className="p-6">
                        <h2 className="font-semibold text-xl text-primary-900 mb-4">Select Payment Method</h2>
                        <div className="flex gap-4 mb-6">
                            <button
                                type="button"
                                onClick={() => setPaymentMethod('card')}
                                className={`flex-1 p-4 border rounded-lg text-center transition-colors ${paymentMethod === 'card'
                                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                                    : 'border-neutral-200 hover:bg-neutral-50'
                                    }`}
                            >
                                <span className="block font-bold">Credit/Debit Card</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setPaymentMethod('upi')}
                                className={`flex-1 p-4 border rounded-lg text-center transition-colors ${paymentMethod === 'upi'
                                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                                    : 'border-neutral-200 hover:bg-neutral-50'
                                    }`}
                            >
                                <span className="block font-bold">UPI / Other</span>
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {paymentMethod === 'card' ? (
                                <>
                                    <div>
                                        <label className="block text-sm font-medium text-neutral-900 mb-2">Card Number</label>
                                        <Input
                                            name="cardNumber"
                                            value={formData.cardNumber}
                                            onChange={handleChange}
                                            placeholder="1234 5678 9012 3456"
                                            maxLength="19"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-neutral-900 mb-2">Cardholder Name</label>
                                        <Input
                                            name="cardName"
                                            value={formData.cardName}
                                            onChange={handleChange}
                                            placeholder="John Doe"
                                            required
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-neutral-900 mb-2">Expiry Date</label>
                                            <Input
                                                name="expiryDate"
                                                value={formData.expiryDate}
                                                onChange={handleChange}
                                                placeholder="MM/YY"
                                                maxLength="5"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-neutral-900 mb-2">CVV</label>
                                            <Input
                                                name="cvv"
                                                value={formData.cvv}
                                                onChange={handleChange}
                                                placeholder="123"
                                                maxLength="3"
                                                required
                                            />
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <div>
                                    <label className="block text-sm font-medium text-neutral-900 mb-2">UPI ID</label>
                                    <Input
                                        name="upiId"
                                        value={formData.upiId}
                                        onChange={handleChange}
                                        placeholder="username@upi"
                                        required
                                    />
                                    <p className="text-xs text-neutral-500 mt-2">Enter your UPI ID to receive a payment request on your app.</p>
                                </div>
                            )}



                            <div className="flex gap-4 pt-4">
                                <Button type="submit" variant="primary" className="flex-1" disabled={processing}>
                                    {processing ? 'Processing...' : `Pay $${item.price}`}
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => navigate(-1)}
                                    disabled={processing}
                                >
                                    Cancel
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Payment;
