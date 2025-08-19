import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import CourseCard from '../../components/CourseCard';
import { PageSpinner } from '../../components/Spinner';
import type { Course, Testimonial } from '../../types';
import { getCourses, getTestimonials } from '../../services/api';
import { useAuth } from '../../hooks/useAuth';

const HeroSection: React.FC = () => {
    const { isAuthenticated } = useAuth();
    
    return (
        <section className="bg-indigo-700 text-white rounded-lg">
            <div className="container mx-auto px-6 py-20 text-center">
                <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
                    Unlock Your Future with IHF LEARN
                </h1>
                <p className="text-lg md:text-xl text-indigo-200 mb-8 max-w-3xl mx-auto">
                    Join thousands of learners and master new skills with our expert-led online courses.
                    From web development to data science, we have a course for you.
                </p>
                <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                     {isAuthenticated ? (
                         <Link 
                            to="/courses" 
                            className="bg-white text-indigo-600 font-bold py-3 px-8 rounded-full text-lg hover:bg-indigo-100 transition duration-300 transform hover:scale-105"
                        >
                            Explore Courses
                        </Link>
                    ) : (
                        <>
                            <Link 
                                to="/register" 
                                className="bg-white text-indigo-600 font-bold py-3 px-8 rounded-full text-lg hover:bg-indigo-100 transition duration-300 transform hover:scale-105 w-full sm:w-auto"
                            >
                                Get Started for Free
                            </Link>
                            <Link 
                                to="/login" 
                                className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-white hover:text-indigo-600 transition duration-300 w-full sm:w-auto"
                            >
                                Log In
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </section>
    );
};


const FeaturedCourses: React.FC<{courses: Course[]}> = ({ courses }) => (
    <section className="py-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-10">Featured Courses</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.slice(0, 3).map(course => (
                <CourseCard key={course.id} course={course} />
            ))}
        </div>
    </section>
);

const Testimonials: React.FC<{testimonials: Testimonial[]}> = ({ testimonials }) => (
     <section className="py-16 bg-gray-100 dark:bg-gray-800 rounded-lg">
        <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-10">What Our Students Say</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {testimonials.map(testimonial => (
                    <div key={testimonial.id} className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md">
                        <p className="text-gray-600 dark:text-gray-300 mb-4 italic">"{testimonial.quote}"</p>
                        <div className="flex items-center">
                            <img src={testimonial.avatarUrl} alt={testimonial.name} className="w-12 h-12 rounded-full mr-4"/>
                            <div>
                                <p className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">{testimonial.role}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

const HomePage: React.FC = () => {
    const [courses, setCourses] = useState<Course[]>([]);
    const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [coursesData, testimonialsData] = await Promise.all([
                    getCourses(),
                    getTestimonials()
                ]);
                setCourses(coursesData);
                setTestimonials(testimonialsData);
            } catch (error) {
                console.error("Failed to fetch homepage data:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) {
        return <PageSpinner />;
    }

    return (
        <div className="space-y-12">
            <HeroSection />
            <FeaturedCourses courses={courses} />
            <Testimonials testimonials={testimonials} />
        </div>
    );
};

export default HomePage;