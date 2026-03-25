import React, { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "../components/layouts/MainLayout";
import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import ResetPasswordPage from "../pages/auth/ResetPasswordPage";
import ProtectedRoute from "../components/auth/ProtectedRoute";
import PublicRoute from "../components/auth/PublicRoute";
import ProfilePage from "../pages/profile/ProfilePage";
import RoutesLoader from "../common/RoutesLoader";
import ServiceListPage from "../pages/admin/services/ServiceListPage";
import CreateServicePage from "../pages/admin/services/CreateServicePage";
import EditServicePage from "../pages/admin/services/EditServicePage";
import ServiceDetailsPage from "../pages/admin/services/ServiceDetailsPage";
import CreateWorkflowTemplatePage from "../pages/admin/workflow/CreateWorflowTemplatePage";
import EditWorkflowTemplatePage from "../pages/admin/workflow/EditWorkflowTemplatePage";
import WorkflowTemplateListPage from "../pages/admin/workflow/WorkflowTemplateListPage";
import WorkflowTemplateDetailsPage from "../pages/admin/workflow/WorkflowTemplateDetailsPage";

const Dashboard = lazy(() => import("../pages/Dashboard"));
const NewAdmission = lazy(() => import("../pages/admissions/NewAdmission"));
const AdmissionList = lazy(() => import("../pages/admissions/AdmissionList"));
const ExamForm = lazy(() => import("../pages/exams/ExamForm"));
const ExamResults = lazy(() => import("../pages/exams/ExamResults"));
const AdminUsers = lazy(() => import("../pages/admin/Users"));
const AdminSettings = lazy(() => import("../pages/admin/Settings"));
const NotFound = lazy(() => import("../pages/NotFound"));
const Unauthorized = lazy(() =>
  Promise.resolve({
    default: () => (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 to-white">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-emerald-800 mb-4">403</h1>
          <p className="text-emerald-600">
            You are not authorized to access this page
          </p>
          <a
            href="/"
            className="mt-4 inline-block text-emerald-700 hover:underline"
          >
            Go back home
          </a>
        </div>
      </div>
    ),
  }),
);

const AppRoutes = () => {
  return (
    <Suspense fallback={<RoutesLoader />}>
      <Routes>
        <Route element={<PublicRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
        </Route>

        <Route path="/unauthorized" element={<Unauthorized />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/profile" element={<ProfilePage />} />

          <Route element={<MainLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="/admin/services" element={<ServiceListPage />} />
            <Route path="/admin/services/new" element={<CreateServicePage />} />
            <Route
              path="/admin/services/:id"
              element={<ServiceDetailsPage />}
            />
            <Route
              path="/admin/services/:id/edit"
              element={<EditServicePage />}
            />
            <Route
              path="/admin/workflow-templates/new"
              element={<CreateWorkflowTemplatePage />}
            />
            <Route
              path="/admin/workflow-templates/:id/edit"
              element={<EditWorkflowTemplatePage />}
            />
            <Route
              path="/admin/workflow-templates"
              element={<WorkflowTemplateListPage />}
            />
            <Route
              path="/admin/workflow-templates/:id"
              element={<WorkflowTemplateDetailsPage />}
            />
            <Route path="/admissions/new" element={<NewAdmission />} />
            <Route path="/admissions/list" element={<AdmissionList />} />
            <Route path="/exams/form" element={<ExamForm />} />
            <Route path="/exams/results" element={<ExamResults />} />
            <Route path="/admin/users" element={<AdminUsers />} />
            <Route path="/admin/settings" element={<AdminSettings />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
