
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import type { Course } from '../../types';
import { getCourses } from '../../services/api';
import { Link } from 'react-router-dom';
import { PageSpinner } from '../../components/Spinner';

const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const [enrolledCourses, setEnrolledCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEnrolledCourses = async () => {
      if (user) {
        try {
          const allCourses = await getCourses();
          const filteredCourses = allCourses.filter(course => user.enrolledCourseIds.includes(course.id));
          setEnrolledCourses(filteredCourses);
        } catch (error) {
          console.error("Failed to fetch enrolled courses", error);
        } finally {
            setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };
    fetchEnrolledCourses();
  }, [user]);

  if (loading) {
      return <PageSpinner />;
  }
  
  if (!user) {
      return <div>Please log in to see your dashboard.</div>
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Welcome back, {user.name}!</h1>
      
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">My Enrolled Courses</h2>
        {enrolledCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enrolledCourses.map(course => (
              <div key={course.id} className="bg-gray-50 dark:bg-gray-700 rounded-lg shadow overflow-hidden">
                <img src={course.imageUrl} alt={course.title} className="w-full h-40 object-cover" />
                <div className="p-4">
                  <h3 className="font-bold text-lg text-gray-900 dark:text-white">{course.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">By {course.instructor}</p>
                   <Link to={`/learn/${course.id}/lesson/${course.curriculum[0].id}`} className="w-full text-center block bg-indigo-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-indigo-700 transition duration-300">
                    Continue Learning
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10">
            <p className="text-gray-600 dark:text-gray-400">You haven't enrolled in any courses yet.</p>
            <Link to="/courses" className="mt-4 inline-block bg-indigo-600 text-white font-bold py-2 px-6 rounded-full hover:bg-indigo-700 transition duration-300">
                Explore Courses
            </Link>
          </div>
        )}
      </div>

       <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">My Profile</h2>
        <div className="space-y-2">
            <p><span className="font-semibold">Name:</span> {user.name}</p>
            <p><span className="font-semibold">Email:</span> {user.email}</p>
        </div>
        <button className="mt-4 bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-white font-semibold py-2 px-4 rounded-md hover:bg-gray-300 dark:hover:bg-gray-500 transition duration-300">
            Edit Profile
        </button>
       </div>
    </div>
  );
};

export default StudentDashboard;
