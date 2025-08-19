
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { getCourseById, processPayment } from '../../services/api';
import type { Course, Transaction } from '../../types';
import { PageSpinner } from '../../components/Spinner';
import { CheckCircleIcon, CreditCardIcon } from '../../components/icons/Icons';

type PaymentMethod = 'Credit Card' | 'bKash' | 'Nagad' | 'UPI';

const CheckoutPage: React.FC = () => {
    const { courseId } = useParams<{ courseId: string }>();
    const navigate = useNavigate();
    const { user, refreshUser } = useAuth();

    const [course, setCourse] = useState<Course | null>(null);
    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Credit Card');
    const [paymentSuccess, setPaymentSuccess] = useState(false);
    
    useEffect(() => {
        const fetchCourse = async () => {
            if (!courseId) {
                navigate('/courses');
                return;
            }
            try {
                const data = await getCourseById(courseId);
                if (data) {
                    setCourse(data);
                } else {
                    navigate('/courses');
                }
            } catch (error) {
                console.error("Failed to fetch course for checkout:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchCourse();
    }, [courseId, navigate]);

    const handlePayment = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user || !course) return;

        setProcessing(true);
        try {
            const result = await processPayment(user.id, course.id, paymentMethod);
            if (result.success && result.user) {
                refreshUser(result.user); // Update user context with new enrollment
                setPaymentSuccess(true);
                setTimeout(() => {
                    navigate('/dashboard');
                }, 3000);
            } else {
                alert('Payment failed. Please try again.');
            }
        } catch (error) {
            console.error("Payment processing error:", error);
            alert('An unexpected error occurred during payment.');
        } finally {
            setProcessing(false);
        }
    };
    
    if (loading) return <PageSpinner />;
    if (!course) return <div className="text-center">Course not found.</div>;

    if (paymentSuccess) {
        return (
            <div className="max-w-2xl mx-auto text-center py-20">
                <CheckCircleIcon className="h-24 w-24 text-green-500 mx-auto mb-4" />
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Payment Successful!</h1>
                <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">
                    You have successfully enrolled in "{course.title}".
                </p>
                <p className="mt-4">Redirecting you to your dashboard...</p>
            </div>
        )
    }

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Checkout</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Order Summary */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                    <h2 className="text-2xl font-bold mb-4 border-b pb-4 dark:border-gray-700">Order Summary</h2>
                    <div className="flex items-center space-x-4">
                        <img src={course.imageUrl} alt={course.title} className="w-24 h-24 object-cover rounded-md"/>
                        <div>
                            <h3 className="font-semibold text-lg">{course.title}</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">By {course.instructor}</p>
                        </div>
                    </div>
                    <div className="mt-6 pt-6 border-t dark:border-gray-700 flex justify-between items-center text-xl font-bold">
                        <span>Total:</span>
                        <span>${course.price.toFixed(2)}</span>
                    </div>
                </div>

                {/* Payment Method */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                    <h2 className="text-2xl font-bold mb-4">Select Payment Method</h2>
                    <div className="flex space-x-2 border-b dark:border-gray-700 mb-4">
                        {(['Credit Card', 'bKash', 'Nagad', 'UPI'] as PaymentMethod[]).map(method => (
                            <button
                                key={method}
                                onClick={() => setPaymentMethod(method)}
                                className={`px-4 py-2 text-sm font-medium rounded-t-md ${paymentMethod === method ? 'bg-indigo-600 text-white' : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'}`}
                            >
                                {method}
                            </button>
                        ))}
                    </div>

                    <form onSubmit={handlePayment}>
                        {/* Mock form fields */}
                        {paymentMethod === 'Credit Card' && (
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium">Card Number</label>
                                    <input type="text" placeholder="**** **** **** 1234" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600" required />
                                </div>
                                <div className="flex gap-4">
                                    <div className="flex-1">
                                        <label className="block text-sm font-medium">Expiry</label>
                                        <input type="text" placeholder="MM/YY" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600" required />
                                    </div>
                                    <div className="flex-1">
                                        <label className="block text-sm font-medium">CVV</label>
                                        <input type="text" placeholder="123" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600" required />
                                    </div>
                                </div>
                            </div>
                        )}
                        {['bKash', 'Nagad'].includes(paymentMethod) && (
                            <div>
                                <label className="block text-sm font-medium">Your {paymentMethod} Number</label>
                                <input type="tel" placeholder="01xxxxxxxxx" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600" required />
                                <p className="text-xs text-gray-500 mt-2">You will receive a prompt on your phone to complete the payment.</p>
                            </div>
                        )}
                        {paymentMethod === 'UPI' && (
                             <div>
                                <label className="block text-sm font-medium">Your UPI ID</label>
                                <input type="text" placeholder="yourname@bank" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600" required />
                                 <p className="text-xs text-gray-500 mt-2">You will receive a payment request in your UPI app.</p>
                            </div>
                        )}
                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full mt-6 bg-indigo-600 text-white font-bold py-3 px-4 rounded-md hover:bg-indigo-700 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center"
                        >
                            {processing ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Processing...
                                </>
                            ) : `Pay $${course.price.toFixed(2)}`}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;
