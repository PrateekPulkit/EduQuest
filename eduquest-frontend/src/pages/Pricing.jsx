import { useState, useEffect } from 'react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { getAllPricingPlans } from '../services/pricingService';

const Pricing = () => {
    const [plans, setPlans] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getAllPricingPlans().catch(() => []);
                setPlans(data || []);
            } catch (error) {
                console.error('Error:', error);
            }
        };
        fetchData();
    }, []);

    return (
        <div>
            <section className="bg-gradient-to-br from-primary-50 to-white py-20">
                <div className="container-custom text-center">
                    <h1 className="font-serif font-black text-5xl text-primary-900 mb-6">Choose Your Plan</h1>
                    <p className="text-xl text-neutral-700">Start learning today with a plan that fits your needs</p>
                </div>
            </section>

            <section className="section">
                <div className="container-custom">
                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {plans.length > 0 ? plans.map((plan) => (
                            <Card key={plan._id} className={`text-center flex flex-col h-full ${plan.isPopular ? 'border-2 border-accent-orange' : ''}`}>
                                {plan.isPopular && <div className="badge-success mb-4 self-center">Popular</div>}
                                <h3 className="font-serif font-bold text-2xl text-primary-900 mb-4">{plan.name}</h3>
                                <div className="text-4xl font-bold text-primary-500 mb-6">
                                    ${plan.price}<span className="text-lg text-neutral-500">/{plan.billingPeriod}</span>
                                </div>
                                <ul className="space-y-3 mb-8 text-left flex-1">
                                    {plan.features?.map((feature, i) => (
                                        <li key={i} className="flex items-start">
                                            <span className="text-accent-green mr-2">✓</span>
                                            <span className="text-neutral-700">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                                <Button
                                    variant={plan.isPopular ? 'accent' : 'primary'}
                                    className="w-full"
                                    onClick={() => window.location.href = `/payment/subscription/${plan.id}`}
                                >
                                    Get Started
                                </Button>
                            </Card>
                        )) : (
                            <p className="col-span-3 text-center text-neutral-500">Pricing plans coming soon!</p>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Pricing;
