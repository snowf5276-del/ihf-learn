import type { Course, User, Transaction, Testimonial, RevenueStats } from './types';
import { UserRole } from './types';

export const MOCK_LESSONS = [
  { id: 'l1', title: 'Introduction to React', duration: 12, videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
  { id: 'l2', title: 'Components and Props', duration: 25, videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
  { id: 'l3', title: 'State and Lifecycle', duration: 31, videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
  { id: 'l4', title: 'Handling Events', duration: 18, videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
  { id: 'l5', title: 'Hooks: useState and useEffect', duration: 45, videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
];

export const MOCK_COURSES: Course[] = [
  {
    id: '1',
    title: 'The Ultimate React Course 2024',
    description: 'Master React from scratch with hooks, context, and more. Build modern, fast, and scalable web applications.',
    instructor: 'Alex Morgan',
    category: 'Web Development',
    price: 99.99,
    rating: 4.8,
    studentCount: 12500,
    imageUrl: 'https://picsum.photos/seed/react/600/400',
    previewVideoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    curriculum: MOCK_LESSONS,
  },
  {
    id: '2',
    title: 'Advanced Node.js and Express',
    description: 'Build powerful, secure, and production-ready backend services with Node.js, Express, and MongoDB.',
    instructor: 'Jane Doe',
    category: 'Backend Development',
    price: 119.99,
    rating: 4.9,
    studentCount: 9800,
    imageUrl: 'https://picsum.photos/seed/nodejs/600/400',
    previewVideoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    curriculum: MOCK_LESSONS.slice(0, 3),
  },
  {
    id: '3',
    title: 'UI/UX Design Fundamentals',
    description: 'Learn the principles of great UI/UX design. Go from wireframes to high-fidelity prototypes using Figma.',
    instructor: 'Sam Peterson',
    category: 'Design',
    price: 79.99,
    rating: 4.7,
    studentCount: 21000,
    imageUrl: 'https://picsum.photos/seed/design/600/400',
    previewVideoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    curriculum: MOCK_LESSONS.slice(0, 4),
  },
  {
    id: '4',
    title: 'Python for Data Science and Machine Learning',
    description: 'A comprehensive guide to Python for data science. Learn Pandas, NumPy, Matplotlib, Scikit-learn and more!',
    instructor: 'Chris Lee',
    category: 'Data Science',
    price: 149.99,
    rating: 4.8,
    studentCount: 18500,
    imageUrl: 'https://picsum.photos/seed/python/600/400',
    previewVideoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    curriculum: MOCK_LESSONS,
  },
  {
    id: '5',
    title: 'The Complete Digital Marketing Course',
    description: 'Grow your business with SEO, content marketing, social media marketing, and email marketing strategies.',
    instructor: 'Maria Garcia',
    category: 'Marketing',
    price: 89.99,
    rating: 4.6,
    studentCount: 32000,
    imageUrl: 'https://picsum.photos/seed/marketing/600/400',
    previewVideoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    curriculum: MOCK_LESSONS.slice(0, 2),
  },
  {
    id: '6',
    title: 'Mastering TypeScript in 2024',
    description: 'Add static types to your JavaScript projects to build robust and maintainable applications at scale.',
    instructor: 'Alex Morgan',
    category: 'Web Development',
    price: 69.99,
    rating: 4.9,
    studentCount: 7500,
    imageUrl: 'https://picsum.photos/seed/typescript/600/400',
    previewVideoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    curriculum: MOCK_LESSONS.slice(0, 3),
  }
];

export const MOCK_USERS: User[] = [
  { id: 'user-1', name: 'John Student', email: 'student@ihflearn.com', password: 'password', role: UserRole.STUDENT, enrolledCourseIds: ['1', '3'] },
  { id: 'user-2', name: 'Admin User', email: 'snowf5276@gmail.com', password: 'password', role: UserRole.ADMIN, enrolledCourseIds: [] },
  { id: 'user-3', name: 'Emily White', email: 'emily@example.com', password: 'password', role: UserRole.STUDENT, enrolledCourseIds: ['2'] },
  { id: 'user-4', name: 'Michael Brown', email: 'michael@example.com', password: 'password', role: UserRole.STUDENT, enrolledCourseIds: ['1', '4', '5'] },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 'txn-1', courseId: '1', courseTitle: 'The Ultimate React Course 2024', studentId: 'user-1', studentName: 'John Student', amount: 99.99, date: '2024-07-20T10:30:00Z', paymentMethod: 'Credit Card', source: 'Course Sale' },
  { id: 'txn-2', courseId: '3', courseTitle: 'UI/UX Design Fundamentals', studentId: 'user-1', studentName: 'John Student', amount: 79.99, date: '2024-07-19T15:00:00Z', paymentMethod: 'UPI', source: 'Course Sale' },
  { id: 'txn-3', courseId: '2', courseTitle: 'Advanced Node.js and Express', studentId: 'user-3', studentName: 'Emily White', amount: 119.99, date: '2024-07-18T09:00:00Z', paymentMethod: 'bKash', source: 'Course Sale' },
  { id: 'txn-4', courseId: '4', courseTitle: 'Python for Data Science', studentId: 'user-4', studentName: 'Michael Brown', amount: 149.99, date: '2024-07-17T12:00:00Z', paymentMethod: 'Credit Card', source: 'Course Sale' },
];

const totalSales = MOCK_TRANSACTIONS.reduce((sum, t) => sum + t.amount, 0);
const adRevenue = 785.50;
const totalRevenue = totalSales + adRevenue;
const withdrawn = 300;
const availableBalance = totalRevenue - withdrawn;

export const MOCK_REVENUE_STATS: RevenueStats = {
    totalSales,
    adRevenue,
    totalRevenue,
    withdrawn,
    availableBalance,
};


export const MOCK_TESTIMONIALS: Testimonial[] = [
    {
        id: 1,
        name: 'Sarah Johnson',
        role: 'Web Developer',
        avatarUrl: 'https://picsum.photos/seed/sarah/100/100',
        quote: "IHF LEARN's React course took my skills to the next level. The instructor was clear, and the projects were incredibly practical. Highly recommended!"
    },
    {
        id: 2,
        name: 'David Chen',
        role: 'Product Manager',
        avatarUrl: 'https://picsum.photos/seed/david/100/100',
        quote: "The UI/UX design course gave me the framework I needed to collaborate better with my design team. The content is top-notch and easy to follow."
    },
    {
        id: 3,
        name: 'Priya Patel',
        role: 'Data Analyst',
        avatarUrl: 'https://picsum.photos/seed/priya/100/100',
        quote: "I was new to data science, and the Python course on IHF LEARN was the perfect starting point. It covers everything from the basics to advanced machine learning concepts."
    }
];