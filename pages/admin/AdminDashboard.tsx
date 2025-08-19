
import React, { useState, useEffect } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, LineChart, Line } from 'recharts';
import { PageSpinner } from '../../components/Spinner';
import type { User, Course, Transaction } from '../../types';
import { getUsers, getCourses, getTransactions } from '../../services/api';
import { CurrencyDollarIcon, UsersIcon, BookOpenIcon } from '../../components/icons/Icons';

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md flex items-center">
        <div className="bg-indigo-100 dark:bg-indigo-800 p-3 rounded-full mr-4">
            {icon}
        </div>
        <div>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
        </div>
    </div>
);

const AdminDashboard: React.FC = () => {
    const [stats, setStats] = useState({ totalSales: 0, totalStudents: 0, totalCourses: 0 });
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [users, courses, transactionsData] = await Promise.all([
                    getUsers(),
                    getCourses(),
                    getTransactions()
                ]);
                const totalSales = transactionsData.reduce((sum, t) => sum + t.amount, 0);
                const totalStudents = users.filter(u => u.role === 'student').length;
                
                setStats({ totalSales, totalStudents, totalCourses: courses.length });
                setTransactions(transactionsData);
            } catch (error) {
                console.error("Failed to fetch dashboard data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);
    
    // Process data for charts
    const salesData = transactions
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
        .map(t => ({
            date: new Date(t.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            sales: t.amount,
        }));
        
    const courseSales = transactions.reduce((acc, t) => {
        acc[t.courseTitle] = (acc[t.courseTitle] || 0) + t.amount;
        return acc;
    }, {} as {[key: string]: number});
    
    const courseSalesData = Object.entries(courseSales).map(([name, sales]) => ({ name, sales }));

    if (loading) {
        return <PageSpinner />;
    }

    return (
        <div className="text-gray-800 dark:text-gray-200">
            <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <StatCard title="Total Sales" value={`$${stats.totalSales.toLocaleString()}`} icon={<CurrencyDollarIcon className="h-6 w-6 text-indigo-600 dark:text-indigo-300"/>} />
                <StatCard title="Total Students" value={stats.totalStudents.toLocaleString()} icon={<UsersIcon className="h-6 w-6 text-indigo-600 dark:text-indigo-300"/>} />
                <StatCard title="Total Courses" value={stats.totalCourses.toLocaleString()} icon={<BookOpenIcon className="h-6 w-6 text-indigo-600 dark:text-indigo-300"/>} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-bold mb-4">Sales Over Time</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={salesData}>
                            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                            <XAxis dataKey="date" />
                            <YAxis />
                            <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none' }}/>
                            <Line type="monotone" dataKey="sales" stroke="#4f46e5" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
                <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-bold mb-4">Top Performing Courses</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={courseSalesData} layout="vertical" margin={{ top: 5, right: 20, left: 60, bottom: 5 }}>
                           <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                            <XAxis type="number" />
                            <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 12 }} />
                            <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none' }}/>
                            <Bar dataKey="sales" fill="#4f46e5" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
            
        </div>
    );
};

export default AdminDashboard;
