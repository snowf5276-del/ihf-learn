
import React from 'react';
import { Link } from 'react-router-dom';
import type { Course } from '../types';
import StarRating from './StarRating';
import { UserGroupIcon, ClockIcon } from './icons/Icons';

interface CourseCardProps {
  course: Course;
}

const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
    const totalDuration = course.curriculum.reduce((acc, lesson) => acc + lesson.duration, 0);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
      <Link to={`/course/${course.id}`}>
        <img className="w-full h-48 object-cover" src={course.imageUrl} alt={course.title} />
      </Link>
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase bg-indigo-100 dark:bg-indigo-900 px-2 py-1 rounded">{course.category}</span>
             <StarRating rating={course.rating} />
        </div>
        <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white h-14 overflow-hidden">
          <Link to={`/course/${course.id}`} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200">
            {course.title}
          </Link>
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">By {course.instructor}</p>
        <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
            <div className="flex items-center">
                <UserGroupIcon className="h-4 w-4 mr-1.5"/>
                <span>{course.studentCount.toLocaleString()} students</span>
            </div>
             <div className="flex items-center">
                <ClockIcon className="h-4 w-4 mr-1.5"/>
                <span>{Math.floor(totalDuration / 60)}h {totalDuration % 60}m</span>
            </div>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">${course.price.toFixed(2)}</span>
          <Link to={`/course/${course.id}`} className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 transition-colors duration-200">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
