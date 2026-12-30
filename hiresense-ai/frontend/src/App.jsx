import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { APP_ROUTES } from './constants/routes.js';
import { ROLES, STAFF_ROLES, ADMIN_ROLES, HR_OPERATIONAL_ROLES } from './constants/roles.js';
import { ToastProvider } from './context/ToastContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { SocketProvider } from './context/SocketContext.jsx';
import { ProtectedRoute, MasterRouteGuard } from './components/layout/ProtectedRoute.jsx';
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
import { AdminMasterPage } from './pages/AdminMasterPage.jsx';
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
                  <Route
                    path={APP_ROUTES.DASHBOARD}
                    element={
                      <MasterRouteGuard section="hr" masterKey="DASHBOARD">
                        <DashboardPage />
                      </MasterRouteGuard>
                    }
                  />
                  <Route
                    path={APP_ROUTES.JOBS}
                    element={
                      <MasterRouteGuard section="hr" masterKey="JOBS">
                        <JobsPage />
                      </MasterRouteGuard>
                    }
                  />
                  <Route
                    path={APP_ROUTES.CANDIDATES}
                    element={
                      <MasterRouteGuard section="hr" masterKey="CANDIDATES">
                        <CandidatesPage />
                      </MasterRouteGuard>
                    }
                  />
                  <Route
                    path={APP_ROUTES.CANDIDATE_DETAIL}
                    element={
                      <MasterRouteGuard section="hr" masterKey="CANDIDATES">
                        <CandidateDetailPage />
                      </MasterRouteGuard>
                    }
                  />
                  <Route
                    path={APP_ROUTES.ANALYTICS}
                    element={
                      <MasterRouteGuard section="hr" masterKey="ANALYTICS">
                        <AnalyticsPage />
                      </MasterRouteGuard>
                    }
                  />
                </Route>

                {/* HR-Only Operational Hiring Routes (Admin does NOT create JDs/interviews/screenings) */}
                <Route
                  element={
                    <ProtectedRoute allowedRoles={HR_OPERATIONAL_ROLES}>
                      <AppLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route
                    path={APP_ROUTES.CREATE_JOB}
                    element={
                      <MasterRouteGuard section="hr" masterKey="JOBS">
                        <CreateEditJobPage />
                      </MasterRouteGuard>
                    }
                  />
                  <Route
                    path={APP_ROUTES.EDIT_JOB}
                    element={
                      <MasterRouteGuard section="hr" masterKey="JOBS">
                        <CreateEditJobPage />
                      </MasterRouteGuard>
                    }
                  />
                  <Route
                    path={APP_ROUTES.RESUME_SCREENING}
                    element={
                      <MasterRouteGuard section="hr" masterKey="RESUME_SCREENING">
                        <ResumeScreeningPage />
                      </MasterRouteGuard>
                    }
                  />
                  <Route
                    path={APP_ROUTES.ASSESSMENTS}
                    element={
                      <MasterRouteGuard section="hr" masterKey="ASSESSMENTS">
                        <AiAssessmentsPage />
                      </MasterRouteGuard>
                    }
                  />
                  <Route
                    path={APP_ROUTES.VIDEO_INTERVIEWS}
                    element={
                      <MasterRouteGuard section="hr" masterKey="VIDEO_INTERVIEWS">
                        <VideoInterviewsPage />
                      </MasterRouteGuard>
                    }
                  />
                  <Route
                    path={APP_ROUTES.AI_INTERVIEWS}
                    element={
                      <MasterRouteGuard section="hr" masterKey="AI_INTERVIEWS">
                        <AiInterviewsPage />
                      </MasterRouteGuard>
                    }
                  />
                </Route>

                {/* Admin-Only Routes (Create Multiple HRs, Master Sidebar Control & Company Settings) */}
                <Route
                  element={
                    <ProtectedRoute allowedRoles={ADMIN_ROLES}>
                      <AppLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route path={APP_ROUTES.TEAM} element={<TeamPage />} />
                  <Route path={APP_ROUTES.MASTER} element={<AdminMasterPage />} />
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
                  <Route
                    path={APP_ROUTES.CANDIDATE_JOBS}
                    element={
                      <MasterRouteGuard section="candidate" masterKey="OPEN_JDS">
                        <CandidateJobsPage />
                      </MasterRouteGuard>
                    }
                  />
                  <Route
                    path={APP_ROUTES.CANDIDATE_RESUME}
                    element={
                      <MasterRouteGuard section="candidate" masterKey="RESUME">
                        <CandidateResumePage />
                      </MasterRouteGuard>
                    }
                  />
                  <Route
                    path={APP_ROUTES.CANDIDATE_PROFILE}
                    element={
                      <MasterRouteGuard section="candidate" masterKey="PROFILE">
                        <CandidateProfilePage />
                      </MasterRouteGuard>
                    }
                  />
                  <Route
                    path={APP_ROUTES.CANDIDATE_APPLICATIONS}
                    element={
                      <MasterRouteGuard section="candidate" masterKey="APPLIED_JDS">
                        <CandidateApplicationsPage />
                      </MasterRouteGuard>
                    }
                  />
                  <Route
                    path={APP_ROUTES.CANDIDATE_TESTS}
                    element={
                      <MasterRouteGuard section="candidate" masterKey="ASSESSMENTS">
                        <CandidateTestsPage />
                      </MasterRouteGuard>
                    }
                  />
                  <Route
                    path={APP_ROUTES.CANDIDATE_TEST_RUNNER}
                    element={
                      <MasterRouteGuard section="candidate" masterKey="ASSESSMENTS">
                        <CandidateTestRunnerPage />
                      </MasterRouteGuard>
                    }
                  />
                  <Route
                    path={APP_ROUTES.CANDIDATE_INTERVIEWS}
                    element={
                      <MasterRouteGuard section="candidate" masterKey="AI_INTERVIEWS">
                        <CandidateInterviewsPage />
                      </MasterRouteGuard>
                    }
                  />
                  <Route
                    path={APP_ROUTES.CANDIDATE_INTERVIEW_BOT}
                    element={
                      <MasterRouteGuard section="candidate" masterKey="AI_INTERVIEWS">
                        <CandidateAiBotInterviewPage />
                      </MasterRouteGuard>
                    }
                  />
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
