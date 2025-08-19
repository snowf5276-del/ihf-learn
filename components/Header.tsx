import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { LogoIcon, ArrowRightOnRectangleIcon, UserCircleIcon, Cog6ToothIcon } from './icons/Icons';

const Header: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinkClass = ({ isActive }: {isActive: boolean}) => 
    `text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200 ${isActive ? 'text-indigo-600 dark:text-indigo-400 font-semibold' : ''}`;

  return (
    <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center text-xl font-bold text-gray-800 dark:text-white">
              <LogoIcon className="h-8 w-8 mr-2 text-indigo-600"/>
              IHF LEARN
            </Link>
            <nav className="hidden md:flex items-baseline ml-10 space-x-8">
              <NavLink to="/" className={navLinkClass}>Home</NavLink>
              <NavLink to="/courses" className={navLinkClass}>Courses</NavLink>
            </nav>
          </div>
          <div className="flex items-center">
            {isAuthenticated ? (
              <div className="relative group">
                <button className="flex items-center p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">
                  <UserCircleIcon className="h-8 w-8" />
                  <span className="ml-2 hidden sm:inline font-medium">{user?.name}</span>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg py-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10 ring-1 ring-black ring-opacity-5">
                  <Link to="/dashboard" className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">
                    <UserCircleIcon className="h-5 w-5 mr-2"/> My Dashboard
                  </Link>
                  {user?.role === 'admin' && (
                    <Link to="/admin" className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">
                      <Cog6ToothIcon className="h-5 w-5 mr-2"/> Admin Panel
                    </Link>
                  )}
                  <button onClick={handleLogout} className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">
                    <ArrowRightOnRectangleIcon className="h-5 w-5 mr-2"/> Logout
                  </button>
                </div>
              </div>
            ) : (
              <div className="hidden md:flex items-center space-x-2">
                <Link to="/login" className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">
                  Log In
                </Link>
                <Link to="/register" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700">
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;