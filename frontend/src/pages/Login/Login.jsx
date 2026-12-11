import { useState } from "react";
import API_URL from "../../config/api";
import { useNavigate } from "react-router-dom";
import "./Login.css";

import {
  applyDarkMode,
  getInitialDarkMode,
} from "../../theme/DarkMode";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Patient");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const navigate = useNavigate();

  // =========================================================
  // LOGIN FUNCTION
  // =========================================================

  const handleLogin = async (e) => {
    e.preventDefault();

    const savedDarkMode = localStorage.getItem("darkMode");

    setErrorMessage("");
    setSuccessMessage("");

    const cleanEmail = email.trim();

    if (!cleanEmail || !password.trim()) {
      setErrorMessage("Please enter email and password.");
      return;
    }

    // Prevent duplicate login requests.
    if (loading) return;

    setLoading(true);
    setLoadingMessage("Connecting to hospital server...");

    // Keep the loading indicator visible long enough to be noticed,
    // even when the backend responds almost immediately.
    const loadingStartedAt = Date.now();
    const MIN_LOGIN_FEEDBACK_MS = 650;

    const ensureMinimumLoadingTime = async () => {
      const remainingTime =
        MIN_LOGIN_FEEDBACK_MS - (Date.now() - loadingStartedAt);

      if (remainingTime > 0) {
        await new Promise((resolve) =>
          window.setTimeout(resolve, remainingTime)
        );
      }
    };

    // Stop waiting if the server does not respond in time.
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => {
      controller.abort();
    }, 60000);

    // Give the user feedback if the request is taking longer than usual.
    const slowMessageId = window.setTimeout(() => {
      setLoadingMessage(
        "The server is taking longer than usual. Please wait..."
      );
    }, 5000);

    try {
      const response = await fetch(
        `${API_URL}/auth/login`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email: cleanEmail,
            password: password,
            role: role,
          }),

          signal: controller.signal,
        }
      );

      setLoadingMessage("Verifying your account...");

      const contentType =
        response.headers.get("content-type");

      let data;

      if (
        contentType &&
        contentType
          .toLowerCase()
          .includes("application/json")
      ) {
        data = await response.json();
      } else {
        data = await response.text();
      }

      // Make sure the user can see the loading state before we
      // show an error or redirect to the dashboard.
      await ensureMinimumLoadingTime();

      console.log("LOGIN STATUS:", response.status);
      console.log("LOGIN RESPONSE:", data);

      // =====================================================
      // LOGIN FAILED
      // =====================================================

      if (!response.ok) {
        console.error("Login failed:", data);

        if (
          typeof data === "object" &&
          data !== null
        ) {
          if (data.message) {
            setErrorMessage(data.message);
          } else if (data.error) {
            setErrorMessage(data.error);
          } else {
            setErrorMessage(
              "Invalid email, password or role."
            );
          }
        } else if (
          typeof data === "string" &&
          data.trim()
        ) {
          setErrorMessage(data);
        } else {
          setErrorMessage(
            "Invalid email, password or role."
          );
        }

        if (savedDarkMode !== null) {
          localStorage.setItem(
            "darkMode",
            savedDarkMode
          );

          applyDarkMode(
            savedDarkMode === "true"
          );
        }

        return;
      }

      // =====================================================
      // INVALID BACKEND RESPONSE
      // =====================================================

      if (
        !data ||
        typeof data !== "object"
      ) {
        console.error(
          "Invalid login response:",
          data
        );

        setErrorMessage(
          "Invalid response received from server."
        );

        if (savedDarkMode !== null) {
          localStorage.setItem(
            "darkMode",
            savedDarkMode
          );

          applyDarkMode(
            savedDarkMode === "true"
          );
        }

        return;
      }

      const user = data;

      console.log("LOGIN SUCCESS:", user);

      // =====================================================
      // ROLE
      // =====================================================

      const backendRole =
        user.role || role;

      const userRole =
        backendRole
          .toString()
          .toLowerCase();

      console.log("USER ROLE:", userRole);

      // =====================================================
      // VALIDATE ROLE
      // =====================================================

      if (
        userRole !== "admin" &&
        userRole !== "doctor" &&
        userRole !== "patient"
      ) {
        setErrorMessage(
          "Invalid user role received from server."
        );

        if (savedDarkMode !== null) {
          localStorage.setItem(
            "darkMode",
            savedDarkMode
          );

          applyDarkMode(
            savedDarkMode === "true"
          );
        }

        return;
      }

      // =====================================================
      // CLEAR OLD LOGIN DATA
      // =====================================================

      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("role");
      localStorage.removeItem("user");
      localStorage.removeItem("userId");
      localStorage.removeItem("patientId");
      localStorage.removeItem("doctorId");

      // =====================================================
      // SAFE USER OBJECT
      // =====================================================

      const safeUser = {
        userId:
          user.userId ??
          user.id ??
          null,

        email:
          user.email ??
          cleanEmail,

        role: backendRole,

        patientId:
          user.patientId ??
          null,

        doctorId:
          user.doctorId ??
          null,

        name:
          user.name ??
          user.fullName ??
          user.patientName ??
          user.patient?.name ??
          null,
      };

      console.log(
        "SAFE USER:",
        safeUser
      );

      // =====================================================
      // SAVE LOGIN STATE
      // =====================================================

      localStorage.setItem(
        "isLoggedIn",
        "true"
      );

      localStorage.setItem(
        "role",
        backendRole
      );

      localStorage.setItem(
        "user",
        JSON.stringify(safeUser)
      );

      if (safeUser.userId !== null) {
        localStorage.setItem(
          "userId",
          String(safeUser.userId)
        );
      }

      if (safeUser.patientId !== null) {
        localStorage.setItem(
          "patientId",
          String(safeUser.patientId)
        );
      }

      if (safeUser.doctorId !== null) {
        localStorage.setItem(
          "doctorId",
          String(safeUser.doctorId)
        );
      }

      // =====================================================
      // RESTORE DARK MODE
      // =====================================================

      if (savedDarkMode !== null) {
        localStorage.setItem(
          "darkMode",
          savedDarkMode
        );

        applyDarkMode(
          savedDarkMode === "true"
        );
      } else {
        const currentDarkMode =
          getInitialDarkMode();

        localStorage.setItem(
          "darkMode",
          String(currentDarkMode)
        );

        applyDarkMode(
          currentDarkMode
        );
      }

      // =====================================================
      // LOGIN SUCCESS MESSAGE
      // =====================================================

      setSuccessMessage("Login successful!");
      setLoadingMessage("Redirecting to your dashboard...");

      // Keep the success toast visible before changing pages.
      await new Promise((resolve) =>
        window.setTimeout(resolve, 1200)
      );

      // =====================================================
      // REDIRECT
      // =====================================================

      if (userRole === "admin") {
        navigate(
          "/dashboard",
          {
            replace: true,
          }
        );
      } else if (userRole === "doctor") {
        navigate(
          "/doctor",
          {
            replace: true,
          }
        );
      } else if (userRole === "patient") {
        navigate(
          "/patient",
          {
            replace: true,
          }
        );
      }

    } catch (error) {
      await ensureMinimumLoadingTime();

      console.error(
        "LOGIN ERROR:",
        error
      );

      setErrorMessage(
        error.name === "AbortError"
          ? "The hospital server did not respond within 60 seconds. Please try again."
          : "Cannot connect to the hospital server. Please check your connection and try again."
      );

      if (savedDarkMode !== null) {
        localStorage.setItem(
          "darkMode",
          savedDarkMode
        );

        applyDarkMode(
          savedDarkMode === "true"
        );
      }

    } finally {
      window.clearTimeout(timeoutId);
      window.clearTimeout(slowMessageId);
      setLoading(false);
      setLoadingMessage("");
    }
  };

  // =========================================================
  // FORGOT PASSWORD
  // =========================================================

  const handleForgotPassword = () => {
    navigate("/forgot-password");
  };

  // =========================================================
  // BACK TO HOME
  // =========================================================

  const handleBackToHome = () => {
    navigate("/");
  };

  // =========================================================
  // UI
  // =========================================================

  return (
    <div className="login-page">

      {successMessage && (
        <div
          className="login-success-toast"
          role="status"
          aria-live="polite"
        >
          <span className="login-success-toast-icon" aria-hidden="true">
            ✓
          </span>
          <div className="login-success-toast-content">
            <strong>{successMessage}</strong>
            <span>Redirecting to your {role.toLowerCase()} dashboard...</span>
          </div>
        </div>
      )}

      <div className="login-background-glow login-glow-one"></div>
      <div className="login-background-glow login-glow-two"></div>

      <div className="login-container">

        {/* =================================================
            LOGO / HEADER
        ================================================= */}

        <div className="login-header">

          <button
            type="button"
            className="login-back-home"
            onClick={handleBackToHome}
          >
            ← Back to Home
          </button>

          <div className="login-logo-wrapper">
            <img
              src={`${import.meta.env.BASE_URL}github-logo.jpeg`}
              alt="AI Smart Hospital"
              className="login-logo"
            />
          </div>

          <h1>
            AI Smart Hospital
          </h1>

          <p>
            Intelligent Healthcare Management
          </p>

          <div className="login-status">
            <span className="login-status-dot"></span>
            Secure Hospital Login
          </div>

        </div>

        {/* =================================================
            LOGIN CARD
        ================================================= */}

        <div className="login-card">

          <div className="login-card-heading">

            <div>
              <span className="login-kicker">
                WELCOME BACK
              </span>

              <h2>
                {role} Login
              </h2>

              <p>
                Login to your AI Smart Hospital account
              </p>
            </div>

          </div>

          {/* =================================================
              ROLE SELECTOR
          ================================================= */}

          <div className="login-role-section">

            <span className="login-role-label">
              Login As
            </span>

            <div className="login-role-tabs">

              <button
                type="button"
                className={
                  role === "Patient"
                    ? "login-role-tab active"
                    : "login-role-tab"
                }
                disabled={loading}
                onClick={() => {
                  setRole("Patient");
                  setErrorMessage("");
                }}
              >
                <span className="role-icon">
                  +
                </span>
                Patient
              </button>

              <button
                type="button"
                className={
                  role === "Doctor"
                    ? "login-role-tab active"
                    : "login-role-tab"
                }
                disabled={loading}
                onClick={() => {
                  setRole("Doctor");
                  setErrorMessage("");
                }}
              >
                <span className="role-icon">
                  +
                </span>
                Doctor
              </button>

              <button
                type="button"
                className={
                  role === "Admin"
                    ? "login-role-tab active"
                    : "login-role-tab"
                }
                disabled={loading}
                onClick={() => {
                  setRole("Admin");
                  setErrorMessage("");
                }}
              >
                <span className="role-icon">
                  +
                </span>
                Admin
              </button>

            </div>

          </div>

          {/* =================================================
              LOGIN FORM
          ================================================= */}

          <form
            className="login-form"
            onSubmit={handleLogin}
          >

            {/* EMAIL */}

            <div className="form-group">

              <label htmlFor="email">
                Email Address
              </label>

              <div className="login-input-wrapper">

                <span className="login-input-icon">
                  @
                </span>

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrorMessage("");
                  }}
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                  disabled={loading}
                />

              </div>

            </div>

            {/* PASSWORD */}

            <div className="form-group">

              <label htmlFor="password">
                Password
              </label>

              <div className="login-input-wrapper">

                <span className="login-input-icon">
                  •
                </span>

                <input
                  id="password"
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrorMessage("");
                  }}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  disabled={loading}
                />

                <button
                  type="button"
                  className="password-toggle"
                  disabled={loading}
                  onClick={() =>
                    setShowPassword(
                      (previous) =>
                        !previous
                    )
                  }
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showPassword
                    ? "Hide"
                    : "Show"}
                </button>

              </div>

            </div>

            {/* FORGOT PASSWORD */}

            <div className="forgot-password-row">

              <button
                type="button"
                className="forgot-password-button"
                disabled={loading}
                onClick={
                  handleForgotPassword
                }
              >
                Forgot Password?
              </button>

            </div>

            {/* ERROR */}

            {errorMessage && (
              <div className="login-error">
                <span>!</span>
                {errorMessage}
              </div>
            )}

            {/* LOGIN BUTTON */}

            <button
              type="submit"
              className="login-button"
              disabled={loading}
              aria-busy={loading}
            >

              {loading ? (
                <>
                  <span className="login-spinner" aria-hidden="true"></span>
                  Logging in...
                </>
              ) : (
                <>
                  Login as {role}
                  <span className="login-button-arrow">
                    →
                  </span>
                </>
              )}

            </button>

            {loading && (
              <div
                className="login-loading-status"
                role="status"
                aria-live="polite"
              >
                {loadingMessage}
              </div>
            )}

          </form>

          {/* =================================================
              SECURITY INFO
          ================================================= */}

          <div className="login-security">

            <div className="security-item">
              <span className="security-icon">
                ✓
              </span>

              <span>
                Secure Login
              </span>
            </div>

            <div className="security-item">
              <span className="security-icon">
                ✓
              </span>

              <span>
                Protected Account
              </span>
            </div>

          </div>

        </div>

        {/* =================================================
            FOOTER
        ================================================= */}

        <div className="login-footer">

          <span>
            AI Smart Hospital
          </span>

          <span className="login-footer-dot">
            •
          </span>

          <span>
            Intelligent Healthcare
          </span>

        </div>

      </div>

    </div>
  );
}

export default Login;