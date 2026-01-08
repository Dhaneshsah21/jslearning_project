import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Layout from "@/components/layout/Layout";
import Login from "@/pages/auth/Login";
import Dashboard from "@/pages/dashboard/Dashboard";
import Profile from "@/pages/profile/Profile";
import Academics from "@/pages/academics/Academics";
import TaskPlanner from "@/pages/tasks/TaskPlanner";
import Finance from "@/pages/finance/Finance";
import ApiExplorer from "@/pages/library/ApiExplorer";
import Syllabus from "@/pages/learn/Syllabus";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="syllabus" element={<Syllabus />} />
            <Route path="profile" element={<Profile />} />
            <Route path="academics" element={<Academics />} />
            <Route path="tasks" element={<TaskPlanner />} />
            <Route path="finance" element={<Finance />} />
            <Route path="api-explorer" element={<ApiExplorer />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
