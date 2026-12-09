
import { lazy, Suspense, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { useDarkMode } from "./theme/DarkMode";

// PUBLIC PAGES
const Home = lazy(() => import("./pages/Home/Home"));
const About = lazy(() => import("./pages/About/About"));
const Project = lazy(() => import("./pages/Project/Project"));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword/ForgotPassword"));
const AIHealthAssistant = lazy(() => import("./pages/AIHealthAssistant/AIHealthAssistant"));

// LAYOUT AND ROUTE PROTECTION
const DashboardLayout = lazy(() => import("./layouts/DashboardLayout"));
const ProtectedRoute = lazy(() => import("./components/ProtectedRoute"));

// ADMIN PAGES
const Dashboard = lazy(() => import("./pages/Admin/Dashboard"));
const AdminPatients = lazy(() => import("./pages/Admin/Patients/Patients"));
const AdminDoctors = lazy(() => import("./pages/Admin/Doctors/Doctors"));
const AdminAppointments = lazy(() => import("./pages/Admin/Appointments/Appointments"));
const AdminMedicalRecords = lazy(() => import("./pages/Admin/MedicalRecords/MedicalRecords"));
const AdminPrescriptions = lazy(() => import("./pages/Admin/Prescriptions/Prescriptions"));
const AdminBills = lazy(() => import("./pages/Admin/Bills/Bills"));
const PasswordResetRequests = lazy(() => import("./pages/Admin/PasswordResetRequests"));
const AdminLogs = lazy(() => import("./pages/Admin/Logs/Logs"));

// DOCTOR PAGES
const DoctorDashboard = lazy(() => import("./pages/Doctor/DoctorDashboard"));
const DoctorAppointments = lazy(() => import("./pages/Doctor/Appointments/Appointments"));
const DoctorPatients = lazy(() => import("./pages/Doctor/Patients/Patients"));
const DoctorMedicalRecords = lazy(() => import("./pages/Doctor/MedicalRecords/MedicalRecords"));
const DoctorPrescriptions = lazy(() => import("./pages/Doctor/Prescriptions/Prescriptions"));
const DoctorProfile = lazy(() => import("./pages/Doctor/Profile/Profile"));

// PATIENT PAGES
const PatientDashboard = lazy(() => import("./pages/Patient/PatientDashboard"));
const Appointments = lazy(() => import("./pages/Patient/Appointments/Appointments"));
const BookAppointment = lazy(() => import("./pages/Patient/BookAppointment/BookAppointment"));
const MedicalRecords = lazy(() => import("./pages/Patient/MedicalRecords/MedicalRecords"));
const Prescriptions = lazy(() => import("./pages/Patient/Prescriptions/Prescriptions"));
const Profile = lazy(() => import("./pages/Patient/Profile/Profile"));
const Bills = lazy(() => import("./pages/Patient/Bills/Bills"));


function PageLoader() {
  return (
    <main className="page-loader-skeleton" role="status" aria-label="Loading page">
      <style>{`
        @keyframes hospital-shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }

        .page-loader-skeleton {
          min-height: 100vh;
          padding: 24px 6%;
          background: #f4fafb;
        }

        .loader-block {
          display: block;
          border-radius: 9px;
          background: linear-gradient(
            90deg, #e4eef1 25%, #f5fafb 50%, #e4eef1 75%
          );
          background-size: 200% 100%;
          animation: hospital-shimmer 1.5s infinite linear;
        }

        .loader-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          margin-bottom: 85px;
        }

        .loader-brand {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .loader-brand-icon {
          width: 48px;
          height: 48px;
          border-radius: 13px;
        }

        .loader-brand-info {
          display: grid;
          gap: 9px;
        }

        .loader-nav {
          display: flex;
          gap: 25px;
        }

        .loader-pill {
          width: 115px;
          height: 40px;
          border-radius: 22px;
        }

        .loader-hero {
          display: grid;
          grid-template-columns: 1.1fr .9fr;
          gap: 60px;
          align-items: center;
          max-width: 1150px;
          margin: auto;
        }

        .loader-copy {
          display: grid;
          gap: 20px;
        }

        .loader-heading {
          width: 90%;
          height: 45px;
        }

        .loader-subheading {
          width: 75%;
          height: 45px;
        }

        .loader-description {
          display: grid;
          gap: 11px;
          margin-top: 12px;
        }

        .loader-visual {
          min-height: 320px;
          border-radius: 24px;
          padding: 28px;
          display: grid;
          align-content: center;
          gap: 18px;
          background: #eaf4f6;
        }

        .loader-visual-card {
          height: 75px;
          border-radius: 14px;
        }

        .loader-actions {
          display: flex;
          gap: 14px;
          margin-top: 12px;
        }

        .loader-button {
          width: 145px;
          height: 46px;
          border-radius: 10px;
        }

        .loader-section {
          max-width: 1150px;
          margin: 90px auto 0;
        }

        .loader-section-title {
          width: 230px;
          height: 30px;
          margin: 0 auto 35px;
        }

        .loader-cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
        }

        .loader-card {
          height: 155px;
          border-radius: 17px;
        }

        @media (max-width: 700px) {
          .page-loader-skeleton { padding: 18px; }
          .loader-header { margin-bottom: 55px; }
          .loader-nav { display: none; }
          .loader-pill { width: 75px; }
          .loader-hero { grid-template-columns: 1fr; gap: 35px; }
          .loader-heading { height: 34px; }
          .loader-subheading { height: 34px; }
          .loader-visual { min-height: 220px; }
          .loader-section { margin-top: 55px; }
          .loader-cards { grid-template-columns: 1fr; }
          .loader-card { height: 110px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .loader-block { animation: none; }
        }
      `}</style>

      <header className="loader-header">
        <div className="loader-brand">
          <span className="loader-block loader-brand-icon" />
          <div className="loader-brand-info">
            <span className="loader-block" style={{ width: 145, height: 17 }} />
            <span className="loader-block" style={{ width: 105, height: 11 }} />
          </div>
        </div>

        <nav className="loader-nav">
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} className="loader-block" style={{ width: 55, height: 13 }} />
          ))}
        </nav>

        <span className="loader-block loader-pill" />
      </header>

      <section className="loader-hero">
        <div className="loader-copy">
          <span className="loader-block" style={{ width: 160, height: 18 }} />
          <span className="loader-block loader-heading" />
          <span className="loader-block loader-subheading" />

          <div className="loader-description">
            <span className="loader-block" style={{ width: "100%", height: 13 }} />
            <span className="loader-block" style={{ width: "92%", height: 13 }} />
            <span className="loader-block" style={{ width: "76%", height: 13 }} />
          </div>

          <div className="loader-actions">
            <span className="loader-block loader-button" />
            <span className="loader-block loader-button" />
          </div>
        </div>

        <div className="loader-visual">
          <span className="loader-block loader-visual-card" />
          <span className="loader-block loader-visual-card" />
          <span className="loader-block loader-visual-card" />
        </div>
      </section>

      <section className="loader-section">
        <span className="loader-block loader-section-title" />
        <div className="loader-cards">
          {Array.from({ length: 3 }).map((_, i) => (
            <span key={i} className="loader-block loader-card" />
          ))}
        </div>
      </section>
    </main>
  );
}


function App() {
  useDarkMode();

  // App-level state keeps the login success toast visible across route changes.
  const [loginSuccessVisible, setLoginSuccessVisible] = useState(false);

  return (
    <Suspense fallback={<PageLoader />}>
      <BrowserRouter>
        <Routes>

          {/* PUBLIC ROUTES */}
          <Route
            path="/"
            element={
              <Home onLoginSuccess={() => setLoginSuccessVisible(true)} />
            }
          />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/about" element={<About />} />
          <Route path="/project" element={<Project />} />
          <Route path="/ai-health-assistant" element={<AIHealthAssistant />} />

          {/* ADMIN ROUTES */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute allowedRoles={["Admin"]}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="patients" element={<AdminPatients />} />
            <Route path="doctors" element={<AdminDoctors />} />
            <Route path="appointments" element={<AdminAppointments />} />
            <Route path="medical-records" element={<AdminMedicalRecords />} />
            <Route path="prescriptions" element={<AdminPrescriptions />} />
            <Route path="bills" element={<AdminBills />} />
            <Route path="password-reset-requests" element={<PasswordResetRequests />} />
            <Route path="logs" element={<AdminLogs />} />
          </Route>

          {/* DOCTOR ROUTES */}
          <Route
            path="/doctor"
            element={
              <ProtectedRoute allowedRoles={["Doctor"]}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DoctorDashboard />} />
            <Route path="appointments" element={<DoctorAppointments />} />
            <Route path="patients" element={<DoctorPatients />} />
            <Route path="medical-records" element={<DoctorMedicalRecords />} />
            <Route path="prescriptions" element={<DoctorPrescriptions />} />
            <Route path="profile" element={<DoctorProfile />} />
          </Route>

          {/* PATIENT ROUTES */}
          <Route
            path="/patient"
            element={
              <ProtectedRoute allowedRoles={["Patient"]}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<PatientDashboard />} />
            <Route path="appointments" element={<Appointments />} />
            <Route path="book-appointment" element={<BookAppointment />} />
            <Route path="medical-records" element={<MedicalRecords />} />
            <Route path="prescriptions" element={<Prescriptions />} />
            <Route path="profile" element={<Profile />} />
            <Route path="bills" element={<Bills />} />
          </Route>

          {/* FALLBACK */}
          <Route path="*" element={<Home onLoginSuccess={() => setLoginSuccessVisible(true)} />} />

        </Routes>

        {/* This toast stays mounted across route changes until dismissed. */}
        {loginSuccessVisible && (
          <div
            className="home-login-success-toast"
            role="status"
            aria-live="polite"
          >
            <span className="home-login-success-icon" aria-hidden="true">
              ✓
            </span>

            <div className="home-login-success-copy">
              <strong>Login successful!</strong>
              <p>You are now signed in.</p>
            </div>

            <button
              type="button"
              className="home-login-success-close"
              aria-label="Dismiss login success message"
              onClick={() => setLoginSuccessVisible(false)}
            >
              ×
            </button>
          </div>
        )}
      </BrowserRouter>
    </Suspense>
  );
}

export default App;
