import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogoIcon } from '../../components/icons/Icons';
import { useAuth } from '../../hooks/useAuth';

const RegisterPage: React.FC = () => {
  const [step, setStep] = useState<'details' | 'verify'>('details');
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const { startRegistration, completeRegistration } = useAuth();

  const handleDetailsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
        const { success, message } = await startRegistration(formData.name, formData.email, formData.password);
        if (success) {
            setStep('verify');
        } else {
            setError(message);
        }
    } catch (err) {
        setError('An unexpected error occurred. Please try again.');
    } finally {
        setLoading(false);
    }
  };

  const handleVerificationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
        const { success, message } = await completeRegistration(formData.email, otp);
        if (success) {
            navigate('/dashboard');
        } else {
            setError(message);
        }
    } catch (err) {
        setError('An unexpected error occurred. Please try again.');
    } finally {
        setLoading(false);
    }
  };
  
  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="flex items-center justify-center py-12">
      <div className="w-full max-w-md p-8 space-y-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
        {step === 'details' ? (
          <>
            <div className="text-center">
                <LogoIcon className="mx-auto h-12 w-12 text-indigo-600" />
                <h1 className="mt-4 text-3xl font-extrabold text-gray-900 dark:text-white">
                    Create your account
                </h1>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    Already have an account? <Link to="/login" className="font-medium text-indigo-600 hover:text-indigo-500">
                    Sign in
                    </Link>
                </p>
            </div>
            <form className="space-y-6" onSubmit={handleDetailsSubmit}>
              <div>
                <label htmlFor="name" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={formData.name}
                  onChange={handleFormChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={handleFormChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label
                  htmlFor="password"
                  className="text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={formData.password}
                  onChange={handleFormChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  placeholder="••••••••"
                />
              </div>
              {error && <p className="text-sm text-red-600">{error}</p>}
              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                >
                  {loading ? 'Sending OTP...' : 'Continue'}
                </button>
              </div>
            </form>
          </>
        ) : (
          <>
            <div className="text-center">
                <LogoIcon className="mx-auto h-12 w-12 text-indigo-600" />
                <h1 className="mt-4 text-3xl font-extrabold text-gray-900 dark:text-white">
                    Verify your email
                </h1>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    We've sent a 6-digit code to <span className="font-medium text-gray-800 dark:text-gray-200">{formData.email}</span>. Please enter it below.
                </p>
                 <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">(Check the developer console for the OTP)</p>
            </div>
            <form className="space-y-6" onSubmit={handleVerificationSubmit}>
              <div>
                <label htmlFor="otp" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Verification Code (OTP)
                </label>
                <input
                    id="otp"
                    name="otp"
                    type="text"
                    maxLength={6}
                    autoComplete="one-time-code"
                    required
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white text-center text-lg tracking-[0.5em]"
                    placeholder="      "
                />
              </div>
              {error && <p className="text-sm text-red-600 text-center">{error}</p>}
              <div>
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                >
                    {loading ? 'Verifying...' : 'Verify & Create Account'}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default RegisterPage;