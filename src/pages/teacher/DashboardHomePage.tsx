import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { TeacherDashboardLayout } from '../../components/Layout/TeacherDashboardLayout';
import AIAssistantPage from './AIAssistantPage';

export const TeacherDashboardPage: React.FC = () => {
  return (
    <TeacherDashboardLayout>
      <Routes>
        <Route
          path="/"
          element={<Navigate to="teacher/dashboard/ai-assistant" replace />}
        />
        <Route
          path="teacher/dashboard/ai-assistant"
          element={<AIAssistantPage />}
        />
        {/* All routes redirect to AI Assistant */}
        <Route
          path="*"
          element={<Navigate to="/dashboard/ai-assistant" replace />}
        />
      </Routes>
    </TeacherDashboardLayout>
  );
};
