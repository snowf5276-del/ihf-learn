
export enum UserRole {
  STUDENT = 'student',
  ADMIN = 'admin',
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  enrolledCourseIds: string[];
}

export interface Lesson {
  id: string;
  title: string;
  duration: number; // in minutes
  videoUrl: string;
}

export interface Course {
  id:string;
  title: string;
  description: string;
  instructor: string;
  category: string;
  price: number;
  rating: number;
  studentCount: number;
  imageUrl: string;
  previewVideoUrl: string;
  curriculum: Lesson[];
}

export interface Transaction {
  id: string;
  courseId: string;
  courseTitle: string;
  studentId: string;
  studentName: string;
  amount: number;
  date: string;
  paymentMethod: 'Credit Card' | 'bKash' | 'Nagad' | 'UPI';
  source: 'Course Sale';
}

export interface RevenueStats {
    totalSales: number;
    adRevenue: number;
    totalRevenue: number;
    withdrawn: number;
    availableBalance: number;
}


export interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatarUrl: string;
  quote: string;
}