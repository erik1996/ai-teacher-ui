import { Box, CssBaseline, ThemeProvider } from '@mui/material';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import TeacherLayout from './components/TeacherLayout';
import { ROUTES } from './constants/routes';
import ForgotPassword from './pages/ForgotPassword';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/Login';
import { RegisterPage } from './pages/RegisterPage';
import { SetPasswordPage } from './pages/SetPasswordPage';
import AssignmentDetails from './pages/teacher/AssignmentDetails';
import TeacherAssignments from './pages/teacher/Assignments';
import CategoryQuestions from './pages/teacher/CategoryQuestions';
import Classes from './pages/teacher/Classes';
import { TeacherDashboardPage } from './pages/teacher/DashboardHomePage';
import TeacherStudents from './pages/teacher/Students';
import { theme } from './theme';

function App() {
  const handleLogout = () => {
    localStorage.removeItem('Authorization');
    localStorage.removeItem('RefreshToken');
    window.location.href = '/';
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Box
          sx={{ minHeight: '100vh', overflowX: 'hidden', position: 'relative' }}
        >
          <Box className="owl-particle owl-particle-1" />
          <Box className="owl-particle owl-particle-2" />
          <Box className="owl-particle owl-particle-3" />
          <Box className="owl-particle owl-particle-4" />
          <Box className="owl-particle owl-particle-5" />
          <Routes>
            <Route path={ROUTES.HOME} element={<HomePage />} />
            <Route path={ROUTES.LOGIN} element={<LoginPage />} />
            <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
            <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPassword />} />
            <Route path={ROUTES.SET_PASSWORD} element={<SetPasswordPage />} />

            {/* Teacher Routes */}
            <Route
              path={ROUTES.TEACHER.DASHBOARD}
              element={
                <TeacherLayout>
                  <TeacherDashboardPage />
                </TeacherLayout>
              }
            />
            <Route
              path={ROUTES.TEACHER.CLASSES}
              element={
                <TeacherLayout>
                  <Classes />
                </TeacherLayout>
              }
            />
            <Route
              path={ROUTES.TEACHER.ASSIGNMENTS}
              element={
                <TeacherLayout>
                  <TeacherAssignments />
                </TeacherLayout>
              }
            />
            <Route
              path={ROUTES.TEACHER.ASSIGNMENT_DETAILS}
              element={
                <TeacherLayout>
                  <AssignmentDetails />
                </TeacherLayout>
              }
            />
            <Route
              path={ROUTES.TEACHER.ASSIGNMENT_CATEGORY_QUESTIONS}
              element={
                <TeacherLayout>
                  <CategoryQuestions />
                </TeacherLayout>
              }
            />
            <Route
              path={ROUTES.TEACHER.STUDENTS}
              element={
                <TeacherLayout>
                  <TeacherStudents />
                </TeacherLayout>
              }
            />

            {/* TODO: Add other routes as needed */}
          </Routes>
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;
