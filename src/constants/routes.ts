import { UserRole } from '../types';

export const ROUTES = {
  // Public Routes
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  SET_PASSWORD: '/set-password',

  // Super Admin Routes
  SUPER_ADMIN: {
    DASHBOARD: '/super-admin/dashboard',
    PROFILE: '/super-admin/profile',
  },
  // Admin Routes
  ADMIN: {
    DASHBOARD: '/admin/dashboard',
    CLASS_MANAGEMENT: '/admin/classes',
    CLASS_DETAILS: '/admin/classes/:id',
    STUDENTS: '/admin/students',
    STUDENT_DETAILS: '/admin/students/:id',
    PROFILE: '/admin/profile',
    SETTINGS: '/admin/settings',
  },

  // Teacher Routes
  TEACHER: {
    DASHBOARD: '/teacher/dashboard*',
    CLASSES: '/teacher/classes',
    CLASS_DETAILS: '/teacher/classes/:id',
    ASSIGNMENTS: '/teacher/assignments',
    ASSIGNMENT_DETAILS: '/teacher/assignments/:id',
    ASSIGNMENT_CATEGORY_QUESTIONS: '/teacher/assignments/:id/:category',
    ASSIGNMENT_STUDENT_DETAILS: '/teacher/assignment/student/details',
    STUDENTS: '/teacher/students',
    STUDENT_DETAILS: '/teacher/students/:id',
    ANALYTICS: '/teacher/analytics',
    SETTINGS: '/teacher/settings',
    PROFILE: '/teacher/profile',
  },

  // Student Routes
  STUDENT: {
    ASSIGNMENT: '/student/assignment',
    DISCUSSION: '/student/discussions',
    ASSIGNMENT_TAKING: '/student/assignment-taking/:id/:tab?',
    ANALYTICS: '/student/analytics',
    SETTINGS: '/student/settings',
    PROFILE: '/student/profile',
  },
};

// Helper function to get dashboard route by role
export const getDashboardRoute = (role: any) => {
  switch (role) {
    case UserRole.SUPER_ADMIN:
      return ROUTES.SUPER_ADMIN.DASHBOARD;
    case UserRole.ADMIN:
      return ROUTES.ADMIN.DASHBOARD;
    case UserRole.TEACHER:
      return ROUTES.TEACHER.DASHBOARD;
    case UserRole.STUDENT:
      return ROUTES.STUDENT.ASSIGNMENT;
    default:
      return ROUTES.LOGIN;
  }
};
