import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import PublicLayout from './components/PublicLayout';
import DashboardLayout from './components/DashboardLayout';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './components/Toast';

import Landing from './pages/public/Landing';
import About from './pages/public/About';
import Features from './pages/public/Features';
import PublicJobs from './pages/public/PublicJobs';
import PublicJobDetail from './pages/public/PublicJobDetail';
import Login from './pages/public/Login';
import RegisterCandidate from './pages/public/RegisterCandidate';
import RegisterRecruiter from './pages/public/RegisterRecruiter';

import CandidateDashboard from './pages/candidate/Dashboard';
import CandidateProfile from './pages/candidate/Profile';
import CandidateResumes from './pages/candidate/Resumes';
import CandidateResumeDetail from './pages/candidate/ResumeDetail';
import CandidateJobs from './pages/candidate/Jobs';
import CandidateJobDetail from './pages/candidate/JobDetail';
import CandidateApplications from './pages/candidate/Applications';
import CandidateSkillGap from './pages/candidate/SkillGap';

import RecruiterDashboard from './pages/recruiter/Dashboard';
import RecruiterJobs from './pages/recruiter/Jobs';
import RecruiterJobForm from './pages/recruiter/JobForm';
import RecruiterApplicants from './pages/recruiter/Applicants';
import RecruiterCandidateDetail from './pages/recruiter/CandidateDetail';
import RecruiterRankings from './pages/recruiter/Rankings';
import RecruiterCompanyProfile from './pages/recruiter/CompanyProfile';
import RecruiterAnalytics from './pages/recruiter/Analytics';

import AdminDashboard from './pages/admin/Dashboard';
import AdminUsers from './pages/admin/Users';
import AdminJobs from './pages/admin/Jobs';
import AdminAnalytics from './pages/admin/Analytics';

import NotFound from './pages/NotFound';

/** Reset scroll position when the path changes, but keep hash anchors working. */
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <ScrollToTop />
          <Routes>
            {/* Public marketing, auth and job board */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Landing />} />
              <Route path="/about" element={<About />} />
              <Route path="/features" element={<Features />} />
              <Route path="/jobs" element={<PublicJobs />} />
              <Route path="/jobs/:id" element={<PublicJobDetail />} />
              <Route path="*" element={<NotFound />} />
            </Route>

            <Route path="/login" element={<Login />} />
            <Route path="/register/candidate" element={<RegisterCandidate />} />
            <Route path="/register/recruiter" element={<RegisterRecruiter />} />

            {/* Candidate workspace */}
            <Route
              path="/candidate"
              element={
                <ProtectedRoute roles={['CANDIDATE']}>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/candidate/dashboard" replace />} />
              <Route path="dashboard" element={<CandidateDashboard />} />
              <Route path="jobs" element={<CandidateJobs />} />
              <Route path="jobs/:id" element={<CandidateJobDetail />} />
              <Route path="applications" element={<CandidateApplications />} />
              <Route path="skill-gap" element={<CandidateSkillGap />} />
              <Route path="resumes" element={<CandidateResumes />} />
              <Route path="resumes/:id" element={<CandidateResumeDetail />} />
              <Route path="profile" element={<CandidateProfile />} />
            </Route>

            {/* Recruiter workspace */}
            <Route
              path="/recruiter"
              element={
                <ProtectedRoute roles={['RECRUITER']}>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/recruiter/dashboard" replace />} />
              <Route path="dashboard" element={<RecruiterDashboard />} />
              <Route path="jobs" element={<RecruiterJobs />} />
              <Route path="jobs/new" element={<RecruiterJobForm />} />
              <Route path="jobs/:id/edit" element={<RecruiterJobForm />} />
              <Route path="jobs/:id/applicants" element={<RecruiterApplicants />} />
              <Route path="jobs/:id/rankings" element={<RecruiterRankings />} />
              <Route path="applicants/:id" element={<RecruiterCandidateDetail />} />
              <Route path="analytics" element={<RecruiterAnalytics />} />
              <Route path="company" element={<RecruiterCompanyProfile />} />
            </Route>

            {/* Administrator workspace */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute roles={['ADMIN']}>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="users" element={<AdminUsers />} />
              <Route path="jobs" element={<AdminJobs />} />
              <Route path="analytics" element={<AdminAnalytics />} />
            </Route>
          </Routes>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
