import React from 'react';
import { Link } from 'react-router-dom';
import { LogoIcon } from './icons/Icons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="md:flex md:justify-between">
          <div className="mb-6 md:mb-0">
            <Link to="/" className="flex items-center text-2xl font-bold text-gray-800 dark:text-white">
                <LogoIcon className="h-8 w-8 mr-2 text-indigo-600"/>
                IHF LEARN
            </Link>
            <p className="mt-2 text-gray-500 dark:text-gray-400">Unlock your potential with our expert-led courses.</p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-3">
            <div>
              <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">Resources</h2>
              <ul className="text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-4"><a href="#" className="hover:underline">Blog</a></li>
                <li><a href="#" className="hover:underline">Help Center</a></li>
              </ul>
            </div>
            <div>
              <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">Follow us</h2>
              <ul className="text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-4"><a href="#" className="hover:underline">Github</a></li>
                <li><a href="#" className="hover:underline">Discord</a></li>
              </ul>
            </div>
            <div>
              <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">Legal</h2>
              <ul className="text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-4"><a href="#" className="hover:underline">Privacy Policy</a></li>
                <li className="mb-4"><a href="#" className="hover:underline">Terms & Conditions</a></li>
                <li><Link to="/admin/login" className="hover:underline">Admin Login</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <hr className="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8" />
        <div className="text-center text-sm text-gray-500 dark:text-gray-400">
          © {new Date().getFullYear()} IHF LEARN™. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;