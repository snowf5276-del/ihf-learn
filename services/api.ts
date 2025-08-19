
import { MOCK_COURSES, MOCK_USERS, MOCK_TRANSACTIONS, MOCK_TESTIMONIALS, MOCK_REVENUE_STATS } from '../constants';
import type { Course, User, Transaction, Testimonial, RevenueStats } from '../types';
import { UserRole } from '../types';

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// A mock store for pending OTP verifications
const pendingVerifications = new Map<string, { userData: Pick<User, 'name' | 'email' | 'password'>, otp: string, expires: number }>();

// --- Course API ---
let courses: Course[] = MOCK_COURSES;
let users: User[] = MOCK_USERS.map(u => ({...u}));
let transactions: Transaction[] = MOCK_TRANSACTIONS;
let revenueStats: RevenueStats = {...MOCK_REVENUE_STATS};


export const getCourses = async (): Promise<Course[]> => {
  await delay(500);
  return courses;
};

export const getCourseById = async (id: string): Promise<Course | undefined> => {
  await delay(300);
  return courses.find(course => course.id === id);
};

export const createCourse = async (courseData: Omit<Course, 'id'>): Promise<Course> => {
    await delay(500);
    const newCourse: Course = {
        ...courseData,
        id: `course-${Date.now()}`,
    };
    courses.push(newCourse);
    return newCourse;
};

export const updateCourse = async (id: string, updates: Partial<Course>): Promise<Course | undefined> => {
    await delay(500);
    const courseIndex = courses.findIndex(c => c.id === id);
    if (courseIndex > -1) {
        courses[courseIndex] = { ...courses[courseIndex], ...updates };
        return courses[courseIndex];
    }
    return undefined;
};

export const deleteCourse = async (id: string): Promise<boolean> => {
    await delay(500);
    const initialLength = courses.length;
    courses = courses.filter(c => c.id !== id);
    return courses.length < initialLength;
};

// --- User API ---
export const getUsers = async (): Promise<User[]> => {
    await delay(500);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    return users.map(({ password, ...user }) => user) as User[];
};

export const getUserById = async (id: string): Promise<User | undefined> => {
    await delay(200);
    const user = users.find(user => user.id === id);
    if (!user) return undefined;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword as User;
}

export const authenticateUser = async (email: string, pass: string): Promise<User | null> => {
    await delay(400);
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (user && user.password === pass) {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword as User;
    }
    return null;
}

export const authenticateAdminByEmail = async (email: string): Promise<User | null> => {
    await delay(400);
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (user && user.role === UserRole.ADMIN) {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword as User;
    }
    return null;
}

export const requestRegistration = async (userData: Pick<User, 'name' | 'email' | 'password'>): Promise<{ success: boolean; message: string; }> => {
    await delay(500);
    const email = userData.email!.toLowerCase();
    if (users.some(u => u.email.toLowerCase() === email)) {
        return { success: false, message: 'An account with this email already exists.' };
    }
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expires = Date.now() + 5 * 60 * 1000;
    pendingVerifications.set(email, { userData, otp, expires });
    console.log(`--- OTP for ${email}: ${otp} ---`);
    return { success: true, message: 'An OTP has been sent to your email.' };
}

export const verifyOtpAndCreateUser = async (email: string, otp: string): Promise<{ user: User | null; message: string; }> => {
    await delay(500);
    const verificationData = pendingVerifications.get(email.toLowerCase());
    if (!verificationData) {
        return { user: null, message: 'No registration pending for this email. Please try again.' };
    }
    if (verificationData.expires < Date.now()) {
        pendingVerifications.delete(email.toLowerCase());
        return { user: null, message: 'OTP has expired. Please request a new one.' };
    }
    if (verificationData.otp !== otp) {
        return { user: null, message: 'Invalid OTP. Please try again.' };
    }
    const { userData } = verificationData;
    const newUser: User = {
        id: `user-${Date.now()}`,
        name: userData.name,
        email: userData.email,
        password: userData.password,
        role: UserRole.STUDENT,
        enrolledCourseIds: [],
    };
    users.push(newUser);
    pendingVerifications.delete(email.toLowerCase());
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...userWithoutPassword } = newUser;
    return { user: userWithoutPassword as User, message: 'User created successfully' };
};

export const updateUser = async (id: string, updates: Partial<User>): Promise<User | undefined> => {
    await delay(500);
    const userIndex = users.findIndex(u => u.id === id);
    if (userIndex > -1) {
        users[userIndex] = { ...users[userIndex], ...updates };
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { password, ...userWithoutPassword } = users[userIndex];
        return userWithoutPassword as User;
    }
    return undefined;
};

export const deleteUser = async (id: string): Promise<boolean> => {
    await delay(500);
    const initialLength = users.length;
    users = users.filter(u => u.id !== id);
    return users.length < initialLength;
};

// --- Payment & Revenue API ---

export const processPayment = async (
    userId: string, 
    courseId: string, 
    paymentMethod: Transaction['paymentMethod']
): Promise<{ success: boolean; user: User | null }> => {
    await delay(1500); // Simulate payment processing
    
    const user = users.find(u => u.id === userId);
    const course = courses.find(c => c.id === courseId);

    if (!user || !course) {
        return { success: false, user: null };
    }
    
    // 1. Create a transaction record
    const newTransaction: Transaction = {
        id: `txn-${Date.now()}`,
        courseId: course.id,
        courseTitle: course.title,
        studentId: user.id,
        studentName: user.name,
        amount: course.price,
        date: new Date().toISOString(),
        paymentMethod: paymentMethod,
        source: 'Course Sale',
    };
    transactions.push(newTransaction);
    
    // 2. Update revenue stats
    revenueStats.totalSales += course.price;
    revenueStats.totalRevenue += course.price;
    revenueStats.availableBalance += course.price;

    // 3. Enroll user in the course
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex > -1 && !users[userIndex].enrolledCourseIds.includes(courseId)) {
        users[userIndex].enrolledCourseIds.push(courseId);
    }
    
    // Return updated user data (without password)
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...updatedUser } = users[userIndex];
    return { success: true, user: updatedUser as User };
};

export const getRevenueStats = async (): Promise<RevenueStats> => {
    await delay(400);
    // In a real app, you might simulate ad revenue changing over time
    return revenueStats;
};

export const getTransactions = async (): Promise<Transaction[]> => {
    await delay(500);
    return transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export const withdrawRevenue = async (amount: number): Promise<{ success: boolean, newBalance: number }> => {
    await delay(1000);
    if (revenueStats.availableBalance >= amount) {
        revenueStats.availableBalance -= amount;
        revenueStats.withdrawn += amount;
        return { success: true, newBalance: revenueStats.availableBalance };
    }
    return { success: false, newBalance: revenueStats.availableBalance };
};

export const recordAdClick = async (): Promise<void> => {
    await delay(50); // Ad clicks should be fast
    const clickValue = 0.15 + Math.random() * 0.35; // Simulate a value between $0.15 and $0.50
    revenueStats.adRevenue += clickValue;
    revenueStats.totalRevenue += clickValue;
    revenueStats.availableBalance += clickValue;
    console.log(`Ad click recorded! Added $${clickValue.toFixed(2)} to revenue.`);
};


// --- Testimonials API ---
export const getTestimonials = async (): Promise<Testimonial[]> => {
    await delay(200);
    return MOCK_TESTIMONIALS;
}
