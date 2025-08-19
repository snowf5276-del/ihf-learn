
import React, { useState, useEffect } from 'react';
import { PageSpinner } from '../../components/Spinner';
import type { Transaction, RevenueStats } from '../../types';
import { getTransactions, getRevenueStats, withdrawRevenue } from '../../services/api';
import { CurrencyDollarIcon, BanknotesIcon, ArrowDownTrayIcon, AcademicCapIcon } from '../../components/icons/Icons';

const RevenueCard: React.FC<{ title: string; value: string; icon: React.ReactNode }> = ({ title, value, icon }) => (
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

const AdminRevenue: React.FC = () => {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [stats, setStats] = useState<RevenueStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [withdrawing, setWithdrawing] = useState(false);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [transactionsData, statsData] = await Promise.all([
                getTransactions(),
                getRevenueStats()
            ]);
            setTransactions(transactionsData);
            setStats(statsData);
        } catch (error) {
            console.error("Failed to fetch revenue data:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);
    
    const handleWithdraw = async () => {
        if (stats && stats.availableBalance > 0) {
            if (window.confirm(`Are you sure you want to withdraw the available balance of $${stats.availableBalance.toFixed(2)}?`)) {
                setWithdrawing(true);
                try {
                    await withdrawRevenue(stats.availableBalance);
                    // Refresh data to show updated balance
                    const updatedStats = await getRevenueStats();
                    setStats(updatedStats);
                    alert("Withdrawal successful!");
                } catch (error) {
                    console.error("Withdrawal failed:", error);
                    alert("Withdrawal failed. Please try again.");
                } finally {
                    setWithdrawing(false);
                }
            }
        }
    };

    if (loading) {
        return <PageSpinner />;
    }
    
    if (!stats) {
        return <div>Could not load revenue data.</div>
    }

    return (
        <div className="text-gray-800 dark:text-gray-200">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Revenue Management</h1>
                <button 
                    onClick={handleWithdraw}
                    disabled={withdrawing || stats.availableBalance === 0}
                    className="flex items-center bg-green-600 text-white font-bold py-2 px-4 rounded-md hover:bg-green-700 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed">
                    <BanknotesIcon className="h-5 w-5 mr-2" />
                    {withdrawing ? 'Processing...' : `Withdraw $${stats.availableBalance.toFixed(2)}`}
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
                <RevenueCard title="Course Sales" value={`$${stats.totalSales.toFixed(2)}`} icon={<AcademicCapIcon className="h-6 w-6 text-indigo-600 dark:text-indigo-300"/>} />
                <RevenueCard title="Ad Revenue" value={`$${stats.adRevenue.toFixed(2)}`} icon={<CurrencyDollarIcon className="h-6 w-6 text-indigo-600 dark:text-indigo-300"/>} />
                <RevenueCard title="Total Withdrawn" value={`$${stats.withdrawn.toFixed(2)}`} icon={<ArrowDownTrayIcon className="h-6 w-6 text-indigo-600 dark:text-indigo-300"/>} />
                <RevenueCard title="Available Balance" value={`$${stats.availableBalance.toFixed(2)}`} icon={<BanknotesIcon className="h-6 w-6 text-indigo-600 dark:text-indigo-300"/>} />
            </div>

            <h2 className="text-2xl font-bold mb-4">Recent Transactions</h2>
            <div className="bg-white dark:bg-gray-700 shadow-md rounded-lg overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-600">
                    <thead className="bg-gray-50 dark:bg-gray-800">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Transaction ID</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Date</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Student</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Course</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Method</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Amount</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
                        {transactions.map(txn => (
                            <tr key={txn.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-500 dark:text-gray-300">{txn.id}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                                    {new Date(txn.date).toLocaleString()}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{txn.studentName}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{txn.courseTitle}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{txn.paymentMethod}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900 dark:text-white">${txn.amount.toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminRevenue;
