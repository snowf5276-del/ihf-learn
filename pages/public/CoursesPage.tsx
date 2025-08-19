
import React, { useState, useEffect, useMemo } from 'react';
import CourseCard from '../../components/CourseCard';
import { PageSpinner } from '../../components/Spinner';
import type { Course } from '../../types';
import { getCourses } from '../../services/api';

const CoursesPage: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const coursesData = await getCourses();
        setCourses(coursesData);
      } catch (error) {
        console.error("Failed to fetch courses:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const categories = useMemo(() => ['All', ...new Set(courses.map(c => c.category))], [courses]);

  const filteredCourses = useMemo(() => {
    return courses.filter(course => {
      const matchesCategory = category === 'All' || course.category === category;
      const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                             course.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [courses, searchTerm, category]);

  if (loading) {
    return <PageSpinner />;
  }

  return (
    <div>
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Explore Our Courses</h1>
        <p className="text-gray-600 dark:text-gray-400">Find the perfect course to boost your skills.</p>
        <div className="mt-6 flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Search for courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCourses.length > 0 ? (
            filteredCourses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))
        ) : (
            <div className="col-span-full text-center py-12">
                <h3 className="text-xl text-gray-700 dark:text-gray-300">No courses found.</h3>
                <p className="text-gray-500 dark:text-gray-400 mt-2">Try adjusting your search or filter.</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default CoursesPage;
