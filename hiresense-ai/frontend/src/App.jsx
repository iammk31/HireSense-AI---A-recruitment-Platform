import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { APP_ROUTES } from './constants/routes.js';
import { ROLES, STAFF_ROLES, ADMIN_ROLES, HR_OPERATIONAL_ROLES } from './constants/roles.js';
import { ToastProvider } from './context/ToastContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { SocketProvider } from './context/SocketContext.jsx';
import { ProtectedRoute } from './components/layout/ProtectedRoute.jsx';
import { AppLayout } from './components/layout/AppLayout.jsx';

import { LoginPage } from './pages/auth/LoginPage.jsx';
import { RegisterPage } from './pages/auth/RegisterPage.jsx';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage.jsx';
import { ResetPasswordPage } from './pages/auth/ResetPasswordPage.jsx';
import { AcceptInvitationPage } from './pages/auth/AcceptInvitationPage.jsx';
import { CompanyOnboardingPage } from './pages/auth/CompanyOnboardingPage.jsx';

import { DashboardPage } from './pages/DashboardPage.jsx';
import { JobsPage } from './pages/JobsPage.jsx';
import { CreateEditJobPage } from './pages/CreateEditJobPage.jsx';
import { CandidatesPage } from './pages/CandidatesPage.jsx';
import { CandidateDetailPage } from './pages/CandidateDetailPage.jsx';
import { ResumeScreeningPage } from './pages/ResumeScreeningPage.jsx';
import { AiInterviewsPage } from './pages/AiInterviewsPage.jsx';
import { VideoInterviewsPage } from './pages/VideoInterviewsPage.jsx';
import { InterviewRoomPage } from './pages/InterviewRoomPage.jsx';
import { AiAssessmentsPage } from './pages/AiAssessmentsPage.jsx';
import { AnalyticsPage } from './pages/AnalyticsPage.jsx';
import { TeamPage } from './pages/TeamPage.jsx';
import { SettingsPage } from './pages/SettingsPage.jsx';

import { CandidateJobsPage } from './pages/candidate/CandidateJobsPage.jsx';
import { CandidateResumePage } from './pages/candidate/CandidateResumePage.jsx';
import { CandidateProfilePage } from './pages/candidate/CandidateProfilePage.jsx';
import { CandidateApplicationsPage } from './pages/candidate/CandidateApplicationsPage.jsx';
import { CandidateTestsPage } from './pages/candidate/CandidateTestsPage.jsx';
import { CandidateTestRunnerPage } from './pages/candidate/CandidateTestRunnerPage.jsx';
import { CandidateInterviewsPage } from './pages/candidate/CandidateInterviewsPage.jsx';
import { CandidateAiBotInterviewPage } from './pages/candidate/CandidateAiBotInterviewPage.jsx';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 15000,
      retry: 1,
    },
  },
});

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <AuthProvider>
          <SocketProvider>
            <BrowserRouter>
              <Routes>
                {/* Public Auth & Invitation Routes */}
                <Route path={APP_ROUTES.LOGIN} element={<LoginPage />} />
                <Route path={APP_ROUTES.REGISTER} element={<RegisterPage />} />
                <Route path={APP_ROUTES.FORGOT_PASSWORD} element={<ForgotPasswordPage />} />
                <Route path={APP_ROUTES.RESET_PASSWORD} element={<ResetPasswordPage />} />
                <Route path={APP_ROUTES.ACCEPT_INVITATION} element={<AcceptInvitationPage />} />

                {/* Company Onboarding (authenticated staff, no company yet) */}
                <Route
                  path={APP_ROUTES.ONBOARDING_COMPANY}
                  element={
                    <ProtectedRoute requireCompany={false} allowedRoles={STAFF_ROLES}>
                      <CompanyOnboardingPage />
                    </ProtectedRoute>
                  }
                />

                {/* Shared Staff Overview & Read-Only Routes */}
                <Route
                  element={
                    <ProtectedRoute allowedRoles={STAFF_ROLES}>
                      <AppLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route path={APP_ROUTES.DASHBOARD} element={<DashboardPage />} />
                  <Route path={APP_ROUTES.JOBS} element={<JobsPage />} />
                  <Route path={APP_ROUTES.CANDIDATES} element={<CandidatesPage />} />
                  <Route path={APP_ROUTES.CANDIDATE_DETAIL} element={<CandidateDetailPage />} />
                  <Route path={APP_ROUTES.ANALYTICS} element={<AnalyticsPage />} />
                </Route>

                {/* HR-Only Operational Hiring Routes (Admin does NOT create JDs/interviews/screenings) */}
                <Route
                  element={
                    <ProtectedRoute allowedRoles={HR_OPERATIONAL_ROLES}>
                      <AppLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route path={APP_ROUTES.CREATE_JOB} element={<CreateEditJobPage />} />
                  <Route path={APP_ROUTES.EDIT_JOB} element={<CreateEditJobPage />} />
                  <Route path={APP_ROUTES.RESUME_SCREENING} element={<ResumeScreeningPage />} />
                  <Route path={APP_ROUTES.ASSESSMENTS} element={<AiAssessmentsPage />} />
                  <Route path={APP_ROUTES.VIDEO_INTERVIEWS} element={<VideoInterviewsPage />} />
                  <Route path={APP_ROUTES.AI_INTERVIEWS} element={<AiInterviewsPage />} />
                </Route>

                {/* Admin-Only Routes (Create Multiple HRs & Company Settings) */}
                <Route
                  element={
                    <ProtectedRoute allowedRoles={ADMIN_ROLES}>
                      <AppLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route path={APP_ROUTES.TEAM} element={<TeamPage />} />
                  <Route path={APP_ROUTES.SETTINGS} element={<SettingsPage />} />
                </Route>

                {/* Authenticated Candidate Portal Routes */}
                <Route
                  element={
                    <ProtectedRoute requireCompany={false} allowedRoles={[ROLES.CANDIDATE]}>
                      <AppLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route path={APP_ROUTES.CANDIDATE_JOBS} element={<CandidateJobsPage />} />
                  <Route path={APP_ROUTES.CANDIDATE_RESUME} element={<CandidateResumePage />} />
                  <Route path={APP_ROUTES.CANDIDATE_PROFILE} element={<CandidateProfilePage />} />
                  <Route path={APP_ROUTES.CANDIDATE_APPLICATIONS} element={<CandidateApplicationsPage />} />
                  <Route path={APP_ROUTES.CANDIDATE_TESTS} element={<CandidateTestsPage />} />
                  <Route path={APP_ROUTES.CANDIDATE_TEST_RUNNER} element={<CandidateTestRunnerPage />} />
                  <Route path={APP_ROUTES.CANDIDATE_INTERVIEWS} element={<CandidateInterviewsPage />} />
                  <Route path={APP_ROUTES.CANDIDATE_INTERVIEW_BOT} element={<CandidateAiBotInterviewPage />} />
                </Route>

                {/* Live Video Interview Room (accessible to any authenticated participant registered on the link) */}
                <Route
                  path={APP_ROUTES.INTERVIEW_ROOM}
                  element={
                    <ProtectedRoute requireCompany={false}>
                      <InterviewRoomPage />
                    </ProtectedRoute>
                  }
                />

                <Route path="*" element={<Navigate to={APP_ROUTES.DASHBOARD} replace />} />
              </Routes>
            </BrowserRouter>
          </SocketProvider>
        </AuthProvider>
      </ToastProvider>
    </QueryClientProvider>
  );
}

export default App;
