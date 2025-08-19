
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PageSpinner } from '../../components/Spinner';
import type { Course } from '../../types';
import { getCourseById } from '../../services/api';
import { useAuth } from '../../hooks/useAuth';
import StarRating from '../../components/StarRating';
import { PlayCircleIcon, CheckCircleIcon } from '../../components/icons/Icons';


const CourseDetailPage: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourse = async () => {
      if (!courseId) return;
      try {
        const courseData = await getCourseById(courseId);
        if (courseData) {
          setCourse(courseData);
        } else {
          navigate('/courses');
        }
      } catch (error) {
        console.error("Failed to fetch course details:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCourse();
  }, [courseId, navigate]);

  const handleEnroll = () => {
    if (!isAuthenticated) {
        navigate('/login', { state: { from: location.pathname } });
        return;
    }
    if (course) {
        navigate(`/checkout/${course.id}`);
    }
  };

  if (loading) {
    return <PageSpinner />;
  }

  if (!course) {
    return <div className="text-center text-xl">Course not found.</div>;
  }
  
  const isEnrolled = user?.enrolledCourseIds.includes(course.id);

  return (
    <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main content */}
            <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
                <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 uppercase">{course.category}</span>
                <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mt-2 mb-4">{course.title}</h1>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">{course.description}</p>
                
                <div className="flex items-center space-x-4 mb-6">
                    <StarRating rating={course.rating} />
                    <span className="text-gray-500 dark:text-gray-400">{course.studentCount.toLocaleString()} students</span>
                </div>
                
                <p className="text-gray-700 dark:text-gray-200">Created by <span className="font-semibold">{course.instructor}</span></p>

                <div className="mt-10">
                    <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Course Curriculum</h2>
                    <ul className="space-y-3">
                        {course.curriculum.map((lesson, index) => (
                            <li key={lesson.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-md">
                                <div className="flex items-center">
                                    <PlayCircleIcon className="h-6 w-6 text-gray-400 mr-4"/>
                                    <span className="font-medium text-gray-800 dark:text-gray-200">{index + 1}. {lesson.title}</span>
                                </div>
                                <span className="text-sm text-gray-500 dark:text-gray-400">{lesson.duration} min</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
                <div className="sticky top-24 bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                    <video controls poster={course.imageUrl} className="w-full">
                        <source src={course.previewVideoUrl} type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                    <div className="p-6">
                        <p className="text-4xl font-bold text-gray-900 dark:text-white mb-4">${course.price.toFixed(2)}</p>
                        {isEnrolled ? (
                             <button
                                onClick={() => navigate(`/learn/${course.id}/lesson/${course.curriculum[0].id}`)}
                                className="w-full flex justify-center items-center bg-green-600 text-white font-bold py-3 px-4 rounded-md hover:bg-green-700 transition duration-300"
                            >
                                <CheckCircleIcon className="h-6 w-6 mr-2" />
                                Go to Course
                            </button>
                        ) : (
                            <button
                                onClick={handleEnroll}
                                className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-md hover:bg-indigo-700 transition duration-300"
                            >
                                {isAuthenticated ? 'Enroll Now' : 'Login to Enroll'}
                            </button>
                        )}
                        <div className="mt-6 text-sm text-gray-600 dark:text-gray-400 space-y-3">
                            <p>This course includes:</p>
                            <ul className="list-disc list-inside">
                                <li>Lifetime access</li>
                                <li>Certificate of completion</li>
                                <li>Access on mobile and TV</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default CourseDetailPage;