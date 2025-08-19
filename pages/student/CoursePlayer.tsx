
import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import type { Course, Lesson } from '../../types';
import { getCourseById } from '../../services/api';
import { PageSpinner } from '../../components/Spinner';
import { CheckCircleIcon } from '../../components/icons/Icons';
import { useAuth } from '../../hooks/useAuth';
import AdBanner from '../../components/AdBanner';

const CoursePlayer: React.FC = () => {
  const { courseId, lessonId } = useParams<{ courseId: string; lessonId: string }>();
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();

  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());
  const [isEnrolled, setIsEnrolled] = useState(false);

  useEffect(() => {
    const fetchCourse = async () => {
      if (!courseId) return;
      setLoading(true);
      try {
        const courseData = await getCourseById(courseId);
        setCourse(courseData || null);
      } catch (error) {
        console.error("Failed to fetch course", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCourse();
  }, [courseId]);
  
  useEffect(() => {
    if (!authLoading && user && course) {
      const enrolled = user.enrolledCourseIds.includes(course.id);
      setIsEnrolled(enrolled);
      if (!enrolled) {
        // If not enrolled, redirect away.
        navigate(`/course/${course.id}`);
      }
    }
  }, [user, course, authLoading, navigate]);

  const currentLesson = useMemo(() => {
    return course?.curriculum.find(l => l.id === lessonId);
  }, [course, lessonId]);

  const toggleLessonComplete = () => {
    if (!currentLesson) return;
    const newCompleted = new Set(completedLessons);
    if (newCompleted.has(currentLesson.id)) {
        newCompleted.delete(currentLesson.id);
    } else {
        newCompleted.add(currentLesson.id);
    }
    setCompletedLessons(newCompleted);
  };
  
  const progress = useMemo(() => {
      if (!course || course.curriculum.length === 0) return 0;
      return (completedLessons.size / course.curriculum.length) * 100;
  }, [completedLessons, course]);

  if (loading || authLoading) {
    return <PageSpinner />;
  }

  if (!isEnrolled) {
      return (
          <div className="text-center p-8">
              <h2 className="text-2xl font-bold">Access Denied</h2>
              <p className="mt-2">You are not enrolled in this course.</p>
              <Link to="/courses" className="mt-4 inline-block bg-indigo-600 text-white font-bold py-2 px-6 rounded-full hover:bg-indigo-700 transition duration-300">
                  Explore Courses
              </Link>
          </div>
      );
  }

  if (!course || !currentLesson) {
    return <div className="text-center">Course or lesson not found.</div>;
  }

  return (
    <div className="flex flex-col lg:flex-row h-full max-w-full mx-auto" style={{ height: 'calc(100vh - 4rem)' }}> {/* Adjust for header height */}
      {/* Video Player Section */}
      <div className="flex-grow bg-black flex flex-col overflow-y-auto">
        <div className="w-full aspect-video flex-shrink-0">
            <video key={currentLesson.videoUrl} controls autoPlay className="w-full h-full">
                <source src={currentLesson.videoUrl} type="video/mp4" />
                Your browser does not support the video tag.
            </video>
        </div>
        <div className="p-6 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{currentLesson.title}</h1>
            <h2 className="text-lg text-gray-600 dark:text-gray-400 mb-4">{course.title}</h2>
            <button
                onClick={toggleLessonComplete}
                className={`flex items-center font-semibold py-2 px-4 rounded-md transition-colors ${completedLessons.has(currentLesson.id) 
                    ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300' 
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200'}`}
            >
                <CheckCircleIcon className="h-5 w-5 mr-2" />
                {completedLessons.has(currentLesson.id) ? 'Mark as Incomplete' : 'Mark as Complete'}
            </button>
        </div>
        <div className="flex-grow bg-white dark:bg-gray-800">
          <AdBanner/>
        </div>
      </div>

      {/* Curriculum Sidebar */}
      <aside className="w-full lg:w-96 flex-shrink-0 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 overflow-y-auto">
        <div className="p-4 sticky top-0 bg-white dark:bg-gray-800 z-10 border-b dark:border-gray-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Course Content</h3>
            <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700 mb-1">
                <div className="bg-indigo-600 h-2.5 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{completedLessons.size} of {course.curriculum.length} lessons completed ({Math.round(progress)}%)</p>
        </div>
        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
          {course.curriculum.map((lesson, index) => (
            <li key={lesson.id} className={`${lesson.id === lessonId ? 'bg-indigo-50 dark:bg-indigo-900' : ''}`}>
              <Link to={`/learn/${courseId}/${lesson.id}`} className="flex items-start p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <span className="text-gray-500 dark:text-gray-400 font-mono text-sm mr-4">{String(index + 1).padStart(2, '0')}</span>
                <div className="flex-grow">
                  <p className={`font-medium ${lesson.id === lessonId ? 'text-indigo-600 dark:text-indigo-300' : 'text-gray-800 dark:text-gray-200'}`}>{lesson.title}</p>
                  <span className="text-xs text-gray-500 dark:text-gray-400">{lesson.duration} min</span>
                </div>
                {completedLessons.has(lesson.id) && <CheckCircleIcon className="h-5 w-5 text-green-500 flex-shrink-0 ml-2" />}
              </Link>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
};

export default CoursePlayer;
