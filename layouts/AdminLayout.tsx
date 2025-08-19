import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { ChartBarIcon, BookOpenIcon, UsersIcon, CurrencyDollarIcon, ArrowLeftOnRectangleIcon, LogoIcon } from '../components/icons/Icons';

const AdminLayout: React.FC = () => {
  const { logout } = useAuth();

  const navLinkClasses = ({ isActive }: { isActive: boolean }): string => 
    `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
      isActive
        ? 'bg-indigo-700 text-white'
        : 'text-gray-300 hover:bg-indigo-500 hover:text-white'
    }`;

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-800 font-sans">
      <aside className="w-64 flex-shrink-0 bg-indigo-900 text-white flex flex-col p-4">
        <div className="flex items-center mb-8">
          <LogoIcon className="h-8 w-8 mr-2 text-indigo-300" />
          <span className="text-xl font-bold">IHF LEARN Admin</span>
        </div>
        <nav className="flex-grow space-y-2">
          <NavLink to="/admin/dashboard" className={navLinkClasses}>
            <ChartBarIcon className="h-5 w-5 mr-3" />
            Dashboard
          </NavLink>
          <NavLink to="/admin/courses" className={navLinkClasses}>
            <BookOpenIcon className="h-5 w-5 mr-3" />
            Courses
          </NavLink>
          <NavLink to="/admin/users" className={navLinkClasses}>
            <UsersIcon className="h-5 w-5 mr-3" />
            Users
          </NavLink>
          <NavLink to="/admin/revenue" className={navLinkClasses}>
            <CurrencyDollarIcon className="h-5 w-5 mr-3" />
            Revenue
          </NavLink>
        </nav>
        <div>
          <button
            onClick={logout}
            className="flex items-center w-full px-4 py-3 text-sm font-medium text-gray-300 rounded-lg hover:bg-indigo-500 hover:text-white transition-colors duration-200"
          >
            <ArrowLeftOnRectangleIcon className="h-5 w-5 mr-3" />
            Logout
          </button>
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;