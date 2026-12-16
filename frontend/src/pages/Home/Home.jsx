import React, { useEffect, useState, useMemo, useRef } from "react";
import API_URL from "../../config/api";
import "./Home.css";
import "./Home.responsive.css";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useDarkMode } from "../../theme/DarkMode";


/* =====================================================
   REUSABLE SVG ICON
===================================================== */

const Icon = ({ name, size = 24, strokeWidth = 1.8 }) => {
  const icons = {
    healthcare: (
      <>
        <path d="M12 21s-7-4.35-9.2-8.3C1.1 9.65 3.1 5 7.2 5c2.1 0 3.7 1.2 4.8 2.7C13.1 6.2 14.7 5 16.8 5c4.1 0 6.1 4.65 4.4 7.7C19 16.65 12 21 12 21Z" />
        <path d="M12 9v6M9 12h6" />
      </>
    ),

    appointment: (
      <>
        <rect x="3" y="4" width="18" height="17" rx="3" />
        <path d="M7 2v4M17 2v4M3 9h18" />
        <path d="M8 13h2M14 13h2M8 17h2M14 17h2" />
      </>
    ),

    doctor: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c.8-4.2 3.4-6.5 8-6.5s7.2 2.3 8 6.5" />
        <path d="M17 5h4M19 3v4" />
      </>
    ),

    records: (
      <>
        <path d="M6 3h9l4 4v14H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
        <path d="M14 3v5h5" />
        <path d="M8 12h8M8 16h6" />
      </>
    ),

    pharmacy: (
      <>
        <path d="m7 4 13 13" />
        <path d="m17 4-13 13" />
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <path d="M9 12h6M12 9v6" />
      </>
    ),

    diagnostic: (
      <>
        <path d="M8 3h8v5c0 3-2 4-4 5s-4 2-4 5v3h8" />
        <path d="M6 21h12" />
        <path d="M9 7h6" />
      </>
    ),

    ai: (
      <>
        <rect x="5" y="6" width="14" height="13" rx="3" />
        <path d="M9 3v3M15 3v3M9 19v2M15 19v2" />
        <circle cx="9.5" cy="12" r="1" />
        <circle cx="14.5" cy="12" r="1" />
        <path d="M9 15c2 1.2 4 1.2 6 0" />
      </>
    ),

    bot: (
      <>
        <rect x="5" y="6" width="14" height="13" rx="3" />
        <path d="M9 3v3M15 3v3" />
        <circle cx="9.5" cy="12" r="1" />
        <circle cx="14.5" cy="12" r="1" />
        <path d="M9 16h6" />
      </>
    ),

    hospital: (
      <>
        <path d="M4 21V7l8-4 8 4v14" />
        <path d="M9 21v-5h6v5" />
        <path d="M12 7v5M9.5 9.5h5" />
      </>
    ),

    heart: (
      <>
        <path d="M20.8 8.8c0 5.4-8.8 10.5-8.8 10.5S3.2 14.2 3.2 8.8A5 5 0 0 1 12 6.2a5 5 0 0 1 8.8 2.6Z" />
      </>
    ),

    brain: (
      <>
        <path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3" />
        <path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3" />
        <path d="M9 4v16M15 4v16M9 9h6M9 15h6" />
      </>
    ),

    bone: (
      <>
        <path d="M7 5a3 3 0 1 0-4 4l12 12a3 3 0 1 0 4-4L7 5Z" />
        <path d="m5 7 2-2M17 19l2-2" />
      </>
    ),

    child: (
      <>
        <circle cx="12" cy="7" r="3" />
        <path d="M6 21c.5-4.3 2.5-7 6-7s5.5 2.7 6 7" />
        <path d="M9 17h6" />
      </>
    ),

    lungs: (
      <>
        <path d="M12 5v14" />
        <path d="M11 9C7 7 4 8 4 13c0 4 2 7 6 7 1 0 2-1 2-3V9Z" />
        <path d="M13 9c4-2 7-1 7 4 0 4-2 7-6 7-1 0-2-1-2-3V9Z" />
      </>
    ),

    skin: (
      <>
        <path d="M12 3c-3 3-7 6-7 10a7 7 0 0 0 14 0c0-4-4-7-7-10Z" />
        <path d="M9 15c1 1 2 1.5 3 1.5s2-.5 3-1.5" />
      </>
    ),

    shield: (
      <>
        <path d="M12 3 20 6v5c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10V6l8-3Z" />
        <path d="m8.5 12 2.3 2.3 4.8-5" />
      </>
    ),

    star: (
      <>
        <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />
      </>
    ),

    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),

    location: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),

    phone: (
      <>
        <path d="M5 4h4l2 5-2.5 2c1.2 2.5 2.8 4.1 5.3 5.3l2-2.5 5 2v4c0 1-1 2-2 2C10 21 3 14 3 6c0-1 1-2 2-2Z" />
      </>
    ),

    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),

    emergency: (
      <>
        <path d="M12 3 21 20H3L12 3Z" />
        <path d="M12 9v5M12 17v.5" />
      </>
    ),

    arrow: (
      <>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </>
    ),

    github: (
      <>
        <path d="M9 19c-4 1-4-2-5-2m10 5v-3.9c0-1.1.1-1.5-.5-2.1 3.4-.4 7-1.7 7-7.5a5.8 5.8 0 0 0-1.5-4C19.4 3.1 19.5 2 19.5 2s-1.1-.3-3.6 1.5a12.3 12.3 0 0 0-7.8 0C5.6 1.7 4.5 2 4.5 2s.1 1.1.5 2.5a5.8 5.8 0 0 0-1.5 4c0 5.8 3.6 7.1 7 7.5-.6.5-.6 1.1-.6 2.1V22" />
      </>
    ),

    sparkle: (
      <>
        <path d="m12 2 1.5 6.5L20 10l-6.5 1.5L12 18l-1.5-6.5L4 10l6.5-1.5L12 2Z" />
        <path d="m19 16 .6 2.4L22 19l-2.4.6L19 22l-.6-2.4L16 19l2.4-.6L19 16Z" />
      </>
    )
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
};

function Home({ onLoginSuccess }) {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [calculatedAge, setCalculatedAge] = useState("");
  const [registerRole, setRegisterRole] = useState("Patient");

  const navigate = useNavigate();
  const location = useLocation();
  const [darkMode, setDarkMode] = useDarkMode();

  /* =====================================================
     CONTINUOUS TYPING / FOLD EFFECT LOGIC (Never Stops)
  ===================================================== */
  const wordsToType = useMemo(
    () => ["AI Smart Hospital", "Next-Gen Healthcare", "Smart Diagnosis"],
    []
  );
  const [typedWord, setTypedWord] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = wordsToType[wordIdx];
    let timer;

    if (!isDeleting && charIdx <= currentWord.length) {
      timer = setTimeout(() => {
        setTypedWord(currentWord.substring(0, charIdx));
        setCharIdx((prev) => prev + 1);
      }, 90);
    } else if (!isDeleting && charIdx > currentWord.length) {
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, 2000);
    } else if (isDeleting && charIdx > 0) {
      timer = setTimeout(() => {
        setTypedWord(currentWord.substring(0, charIdx - 1));
        setCharIdx((prev) => prev - 1);
      }, 45);
    } else if (isDeleting && charIdx === 0) {
      setIsDeleting(false);
      setWordIdx((prev) => (prev + 1) % wordsToType.length);
    }

    return () => clearTimeout(timer);
  }, [charIdx, isDeleting, wordIdx, wordsToType]);

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);

    if (!section) {
      console.warn(`Section #${sectionId} not found`);
      setMobileMenuOpen(false);
      return;
    }

    const headerOffset = window.innerWidth <= 768 ? 76 : 90;
    const elementPosition =
      section.getBoundingClientRect().top + window.scrollY;

    window.scrollTo({
      top: Math.max(0, elementPosition - headerOffset),
      behavior: "smooth",
    });

    setActiveSection(sectionId);
    setMobileMenuOpen(false);

    window.history.replaceState(null, "", `#${sectionId}`);
  };

  useEffect(() => {
    const sections = [
      "home",
      "services",
      "departments",
      "doctors",
      "about",
      "ai-healthcare",
      "contact",
    ];

    const handleScroll = () => {
      const marker = window.scrollY + (window.innerWidth <= 768 ? 110 : 140);
      let currentSection = "home";

      sections.forEach((sectionId) => {
        const section = document.getElementById(sectionId);
        if (!section) return;

        const sectionTop = section.getBoundingClientRect().top + window.scrollY;
        if (sectionTop <= marker) {
          currentSection = sectionId;
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (!hash) return;

    const timer = setTimeout(() => {
      scrollToSection(hash);
    }, 150);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  /* =====================================================
     AI HEALTHCARE CHATBOT
  ===================================================== */
  const [chatMessages, setChatMessages] = useState([
    {
      sender: "bot",
      text:
        "Hello! I’m the AI Healthcare Assistant for AI Smart Hospital. How can I help you?"
    }
  ]);

  const [chatInput, setChatInput] = useState("");

  const getChatbotResponse = (question) => {
    const q = question.toLowerCase().trim();

    if (
      q === "hi" ||
      q === "hii" ||
      q === "hello" ||
      q === "hey" ||
      q.includes("good morning") ||
      q.includes("good evening")
    ) {
      return "Hello! Welcome to AI Smart Hospital. I can tell you about our hospital, services, doctors, departments, appointments, Ayushman Bharat, timings, location and project.";
    }

    if (
      q.includes("what is your web") ||
      q.includes("what is this website") ||
      q.includes("what is your website") ||
      q.includes("website") ||
      q.includes("what is ai smart hospital")
    ) {
      return "AI Smart Hospital is an AI-powered hospital management system designed to connect patients, doctors and hospital administration through one digital platform. It supports appointments, medical records, doctor management, healthcare services and AI-assisted healthcare information.";
    }

    if (
      q.includes("about you") ||
      q.includes("about hospital") ||
      q.includes("tell me about") ||
      q.includes("about your hospital")
    ) {
      return "AI Smart Hospital is a modern healthcare management platform focused on making healthcare more organized, accessible and technology-driven. The platform connects patients, doctors and hospital administration in one system.";
    }

    if (
      q.includes("service") ||
      q.includes("services") ||
      q.includes("what can you do")
    ) {
      return "Our main services include online appointments, doctor consultation, secure medical records, pharmacy support, diagnostic services and AI healthcare assistance.";
    }

    if (
      q.includes("appointment") ||
      q.includes("book doctor") ||
      q.includes("book an appointment")
    ) {
      return "You can book a patient appointment through the Login section. Select Patient Login and continue to your patient dashboard. Our website is designed to make appointment management simple and digital.";
    }

    if (
      q.includes("doctor") ||
      q.includes("doctors") ||
      q.includes("medical experts")
    ) {
      return "Our website currently presents 4 medical experts: Dr. Rajesh Sharma – Cardiologist, Dr. Priya Mehta – Neurologist, Dr. Amit Patil – Orthopedic Surgeon, and Dr. Sneha Kulkarni – Pediatrician.";
    }

    if (
      q.includes("department") ||
      q.includes("departments") ||
      q.includes("specialist")
    ) {
      return "Our departments include Cardiology, Neurology, Orthopedics, Pediatrics, Gynecology, Pulmonology, Dermatology and General Medicine.";
    }

    if (
      q.includes("ayushman") ||
      q.includes("pm-jay") ||
      q.includes("pmjay") ||
      q.includes("5 lakh") ||
      q.includes("insurance")
    ) {
      return "Ayushman Bharat PM-JAY provides eligible families with health coverage of up to ₹5 lakh per family per year for eligible secondary and tertiary hospitalization. Eligibility and benefits depend on applicable government rules.";
    }

    if (
      q.includes("timing") ||
      q.includes("time") ||
      q.includes("open") ||
      q.includes("hours") ||
      q.includes("24/7")
    ) {
      return "AI Smart Hospital provides 24-hour hospital support. Emergency services are available 24/7.";
    }

    if (
      q.includes("location") ||
      q.includes("where") ||
      q.includes("address") ||
      q.includes("pune")
    ) {
      return "AI Smart Hospital is located in Pune, Maharashtra, India.";
    }

    if (
      q.includes("contact") ||
      q.includes("phone") ||
      q.includes("email") ||
      q.includes("support")
    ) {
      return "You can contact AI Smart Hospital at +91 99999 99999 or email support@aismarthospital.com. Emergency support is available through 108.";
    }

    if (
      q.includes("emergency") ||
      q.includes("ambulance") ||
      q.includes("108")
    ) {
      return "For an emergency, please call 108 immediately. Our website also provides information about 24/7 emergency support.";
    }

    if (
      q.includes("medical record") ||
      q.includes("medical records") ||
      q.includes("reports") ||
      q.includes("prescription")
    ) {
      return "The platform is designed to help patients securely manage medical records, prescriptions and reports through the digital healthcare system.";
    }

    if (
      q.includes("pharmacy") ||
      q.includes("medicine") ||
      q.includes("medicines")
    ) {
      return "Our platform includes pharmacy support for managing prescriptions and providing information about required medicines.";
    }

    if (
      q.includes("diagnostic") ||
      q.includes("laboratory") ||
      q.includes("lab") ||
      q.includes("test")
    ) {
      return "Our platform provides information about diagnostic services and laboratory testing through the hospital network.";
    }

    if (
      q.includes("ai") ||
      q.includes("artificial intelligence") ||
      q.includes("smart healthcare")
    ) {
      return "AI is an important part of our project. The system is designed to support intelligent healthcare tools, healthcare information, risk alerts and better digital healthcare management.";
    }

    if (
      q.includes("project") ||
      q.includes("academic") ||
      q.includes("technology")
    ) {
      return "AI-Powered Smart Hospital Management System is an academic project focused on creating a smarter, organized and technology-driven healthcare platform. It connects patients, doctors and hospital administration.";
    }

    if (
      q.includes("patient") ||
      q.includes("patients")
    ) {
      return "Patients can use the platform to manage appointments, access healthcare services, manage medical information and connect with doctors digitally.";
    }

    if (
      q.includes("thank") ||
      q.includes("thanks")
    ) {
      return "You’re welcome! I’m always here to help you learn more about AI Smart Hospital.";
    }

    if (
      q === "bye" ||
      q.includes("goodbye")
    ) {
      return "Goodbye! Thank you for visiting AI Smart Hospital. Take care!";
    }

    return "I’m still learning about that. You can ask me about our hospital, services, doctors, departments, appointments, Ayushman Bharat, timings, location, contact information or our project.";
  };

  const sendChatMessage = () => {
    const message = chatInput.trim();
    if (!message) return;

    const userMessage = {
      sender: "user",
      text: message
    };

    const botMessage = {
      sender: "bot",
      text: getChatbotResponse(message)
    };

    setChatMessages((previousMessages) => [
      ...previousMessages,
      userMessage,
      botMessage
    ]);

    setChatInput("");
  };

  const askChatQuestion = (question) => {
    const userMessage = {
      sender: "user",
      text: question
    };

    const botMessage = {
      sender: "bot",
      text: getChatbotResponse(question)
    };

    setChatMessages((previousMessages) => [
      ...previousMessages,
      userMessage,
      botMessage
    ]);
  };

  const clearChat = () => {
    setChatMessages([
      {
        sender: "bot",
        text:
          "Hello! I’m the AI Healthcare Assistant for AI Smart Hospital. How can I help you?"
      }
    ]);
  };
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginLoadingMessage, setLoginLoadingMessage] = useState("");
  const [loginOpen, setLoginOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [loginMenuOpen, setLoginMenuOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [registerError, setRegisterError] = useState("");
  const [registerSuccess, setRegisterSuccess] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loginRole, setLoginRole] = useState("Patient");
  const loginFormRef = useRef(null);

  // Public demo-only accounts for recruiters and interviewers.
  const demoAccounts = {
    Patient: {
      email: "prathmeshpatient@gmail.com",
      password: "Panmand@123",
    },
    Doctor: {
      email: "rahul.doctor@test.com",
      password: "Doctor@123",
    },
    Admin: {
      email: "radheshyam.admin@gmail.com",
      password: "admin@123",
    },
  };

  const useDemoLogin = (role) => {
    if (loginLoading) return;

    const credentials = demoAccounts[role];
    const form = loginFormRef.current;

    if (!credentials || !form) return;

    // Fill the same fields used by normal login, then submit the form.
    form.elements.email.value = credentials.email;
    form.elements.password.value = credentials.password;
    setLoginRole(role);
    setErrorMessage("");

    // Wait one frame so React commits the selected role before submission.
    window.requestAnimationFrame(() => {
      if (form.isConnected) {
        form.requestSubmit();
      }
    });
  };

  const openLogin = (role = "Patient") => {
    setLoginRole(role);
    setErrorMessage("");
    setLoginLoadingMessage("");
    setLoginOpen(true);
    setRegisterOpen(false);
    setLoginMenuOpen(false);
  };

  useEffect(() => {
  if (location.state?.openLogin) {
    openLogin(location.state.role || "Patient");

    navigate("/", {
      replace: true,
      state: {},
    });
  }
}, [location, navigate]);

  const openRegister = () => {
    setRegisterOpen(true);
    setLoginOpen(false);
    setLoginMenuOpen(false);
  };

  /* =====================================================
     DAY / NIGHT SHIFT DOCTOR AVAILABILITY
  ===================================================== */

  // Fallback demo data — used if the backend is unreachable
  // or returns fewer than 5 doctors for a shift.
  const FALLBACK_DAY_DOCTORS = [
    { id: "day-1", name: "Dr. Amit Sharma", specialization: "Cardiologist", available: true },
    { id: "day-2", name: "Dr. Priya Patil", specialization: "General Physician", available: true },
    { id: "day-3", name: "Dr. Amit Patil", specialization: "Orthopedic Surgeon", available: true },
    { id: "day-4", name: "Dr. Sonal Deshpande", specialization: "Dermatologist", available: true },
    { id: "day-5", name: "Dr. Rohan Kulkarni", specialization: "ENT Specialist", available: true },
  ];

  const FALLBACK_NIGHT_DOCTORS = [
    { id: "night-1", name: "Dr. Rahul Deshmukh", specialization: "Neurologist", available: true },
    { id: "night-2", name: "Dr. Sneha Kulkarni", specialization: "Pediatrician", available: true },
    { id: "night-3", name: "Dr. Vikram Joshi", specialization: "General Physician", available: true },
    { id: "night-4", name: "Dr. Anjali Rane", specialization: "Gynecologist", available: true },
    { id: "night-5", name: "Dr. Suresh Pawar", specialization: "Emergency Medicine", available: true },
  ];

  const [dayDoctors, setDayDoctors] = useState(FALLBACK_DAY_DOCTORS);
  const [nightDoctors, setNightDoctors] = useState(FALLBACK_NIGHT_DOCTORS);
  const [shiftLoading, setShiftLoading] = useState(true);
  const [shiftError, setShiftError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const fetchShiftDoctors = async () => {
      setShiftLoading(true);
      setShiftError("");

      try {
        const [dayResponse, nightResponse] = await Promise.all([
          fetch(`${API_URL}/doctors/shift/DAY`),
          fetch(`${API_URL}/doctors/shift/NIGHT`),
        ]);

        if (!dayResponse.ok || !nightResponse.ok) {
          throw new Error("Unable to load doctor availability.");
        }

        const [dayData, nightData] = await Promise.all([
          dayResponse.json(),
          nightResponse.json(),
        ]);

        const cleanDay = Array.isArray(dayData) ? dayData : [];
        const cleanNight = Array.isArray(nightData) ? nightData : [];

        if (!cancelled) {
          // If the backend has fewer than 5 doctors for a shift,
          // top it up with fallback demo doctors so the UI always
          // shows 5 + 5.
          setDayDoctors(
            cleanDay.length >= 5
              ? cleanDay
              : [
                  ...cleanDay,
                  ...FALLBACK_DAY_DOCTORS.slice(cleanDay.length, 5),
                ]
          );

          setNightDoctors(
            cleanNight.length >= 5
              ? cleanNight
              : [
                  ...cleanNight,
                  ...FALLBACK_NIGHT_DOCTORS.slice(cleanNight.length, 5),
                ]
          );
        }
      } catch (error) {
        console.error("Shift doctors fetch error:", error);

        // Backend unreachable — fall back to demo data instead
        // of showing an empty section.
        if (!cancelled) {
          setDayDoctors(FALLBACK_DAY_DOCTORS);
          setNightDoctors(FALLBACK_NIGHT_DOCTORS);
        }
      } finally {
        if (!cancelled) {
          setShiftLoading(false);
        }
      }
    };

    fetchShiftDoctors();

    return () => {
      cancelled = true;
    };
  }, []);

  const renderShiftDoctorCard = (doctor, index) => {
    const name = doctor.name || doctor.fullName || "Doctor";
    const specialization =
      doctor.specialization || doctor.qualification || "General Physician";
    const isAvailable =
      doctor.available !== undefined ? doctor.available : true;

    return (
      <div className="shift-doctor-card" key={doctor.id ?? `${name}-${index}`}>
        <div className="shift-doctor-avatar">
          {name
            .replace(/^Dr\.?\s*/i, "")
            .trim()
            .charAt(0)
            .toUpperCase() || "D"}
        </div>

        <div className="shift-doctor-info">
          <h4>{name}</h4>
          <p>{specialization}</p>
        </div>

        <span
          className={`shift-doctor-status ${
            isAvailable ? "status-available" : "status-unavailable"
          }`}
        >
          <span className="status-dot"></span>
          {isAvailable ? "Available" : "Unavailable"}
        </span>
      </div>
    );
  };
return (
    <div
      className={`home-page ${darkMode ? "dark-theme" : "light-theme"}`}
    >

      {/* =====================================================
          MAIN HEADER
      ===================================================== */}
      <header className="main-header">
        <div className="header-container">
          {/* LEFT — BRAND */}
          <a
            href="#home"
            className="brand"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("home");
            }}
          >
            <div className="brand-logo">
              <img
                src={`${import.meta.env.BASE_URL}github-logo.jpeg`}
                alt="AI Smart Hospital"
              />
            </div>

            <div className="brand-text">
              <h2>AI Smart Hospital</h2>
              <span>Intelligent Healthcare Management</span>
            </div>
          </a>

          {/* CENTER — NAVIGATION */}
          <nav className={`main-nav ${mobileMenuOpen ? "mobile-open" : ""}`}>
            <a
              href="#home"
              className={`nav-link ${
                activeSection === "home" ? "active" : ""
              }`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("home");
              }}
            >
              Home
            </a>

            <a
              href="#services"
              className={`nav-link ${
                activeSection === "services" ? "active" : ""
              }`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("services");
              }}
            >
              Services
            </a>

            <a
              href="#departments"
              className={`nav-link ${
                activeSection === "departments" ? "active" : ""
              }`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("departments");
              }}
            >
              Departments
            </a>

            <a
              href="#doctors"
              className={`nav-link ${
                activeSection === "doctors" ? "active" : ""
              }`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("doctors");
              }}
            >
              Doctors
            </a>

            <a
              href="#about"
              className={`nav-link ${
                activeSection === "about" ? "active" : ""
              }`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("about");
              }}
            >
              About
            </a>

            <a
                href="#ai-healthcare"
                className={`nav-link ${
                  activeSection === "ai-healthcare" ? "active" : ""
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("ai-healthcare");
                }}
              >
                AI
              </a>

            <a
              href="#contact"
              className={`nav-link ${
                activeSection === "contact" ? "active" : ""
              }`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("contact");
              }}
            >
              Contact
            </a>

            <div className="mobile-nav-actions">
              <button type="button" className="login-btn" onClick={() => openLogin("Patient")}>Login</button>
              <button type="button" className="register-btn" onClick={openRegister}>Register</button>
            </div>
          </nav>

          <button
            type="button"
            className={`mobile-menu-toggle ${mobileMenuOpen ? "open" : ""}`}
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          {/* RIGHT — ACTIONS */}
          <div className="header-actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={() => setDarkMode((current) => !current)}
              aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              <span className="theme-icon">{darkMode ? "☀️" : "🌙"}</span>
            </button>

            <button
              type="button"
              className="login-btn"
              onClick={() => openLogin("Patient")}
            >
              Login
            </button>

            <button
              type="button"
              className="register-btn"
              onClick={openRegister}
            >
              Register
            </button>
          </div>
        </div>
      </header>

      {/* =====================================================
          PROJECT INTRODUCTION (Single Line Header & Full Grid)
      ===================================================== */}
      <section className="project-intro-section" id="project-intro">
        <div className="project-intro-glow project-glow-one"></div>
        <div className="project-intro-glow project-glow-two"></div>

        <div className="project-intro-container">
          {/* TOP BAR */}
          <div className="project-intro-top">
            <div className="project-intro-badge">
              <span className="project-intro-badge-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 8.5 12 4l9 4.5L12 13 3 8.5Z" />
                  <path d="M6 11.5v4.2c3.7 2.5 8.3 2.5 12 0v-4.2" />
                  <path d="M21 9v5" />
                </svg>
              </span>
              <span>EDUCATIONAL COLLEGE PROJECT</span>
            </div>

            <div className="project-team">
              <span className="project-team-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="9" cy="8" r="3" />
                  <path d="M3.5 20a5.5 5.5 0 0 1 11 0" />

                  <circle cx="17" cy="9" r="2.5" />
                  <path d="M15.5 20a4.5 4.5 0 0 1 5-4.2" />
                </svg>
              </span>
              <div>
                <span>PROJECT TEAM</span>
                <strong
                  style={{
                    color: darkMode ? "#d9eef1" : "#123f52",
                    WebkitTextFillColor: darkMode ? "#d9eef1" : "#123f52",
                    background: "none",
                    backgroundImage: "none",
                  }}
                >
                  Prathmesh Panmand &amp; Radheshyam Wayal
                </strong>
              </div>
            </div>

            {/* GITHUB */}
            <a
              href="https://github.com/AI-Hospital-Team/Ai-Powered-Smart-Hospital-Management-System"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-github-link"
            >
              <span className="github-mark">
                <Icon name="github" size={17} />
              </span>
              <span>View project on GitHub</span>
              <Icon name="arrow" size={15} />
            </a>
          </div>

          {/* MAIN PROJECT CONTENT (Fold Typing Effect) */}
          <div className="project-intro-main" style={{ display: "flex", flexDirection: "column", gap: "1.4rem", width: "100%" }}>
            
            <div className="project-intro-heading" style={{ width: "100%" }}>
              <span className="project-intro-kicker">
                SMART HEALTHCARE&nbsp; • &nbsp;AI&nbsp; • &nbsp;WEB TECHNOLOGY
              </span>

              {/* Fold Typing Title - Guaranteed Single Line */}
              <h2
                className="fold-title-typing"
                style={{
                  margin: "0.4rem 0 0.8rem 0",
                  fontSize: "clamp(1.4rem, 3.2vw, 2.7rem)",
                  fontWeight: "800",
                  lineHeight: "1.2",
                  whiteSpace: "nowrap",
                }}
              >
                <span className="typing-prefix">Welcome to&nbsp;</span>
                <span
                  className="typing-text-span"
                  style={{ color: "var(--brand-primary, #00a8cc)" }}
                >
                  {typedWord}
                </span>
                <span className="typing-cursor">|</span>
              </h2>
            </div>

            {/* Grid paragraphs below the title */}
            <div className="project-intro-paragraphs" style={{ 
              display: "grid", 
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", 
              gap: "1.8rem",
              width: "100%",
              alignItems: "start"
            }}>
              <p className="project-intro-lead" style={{ margin: 0, fontSize: "1.05rem", lineHeight: "1.7", color: "var(--text-secondary, #52616b)" }}>
                A college project created for educational and learning
                purposes, exploring how Artificial Intelligence and
                modern web technologies can be applied to build a
                smarter digital healthcare management environment.
              </p>

              <div className="project-intro-description" style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
                <p style={{ margin: 0, fontSize: "0.98rem", lineHeight: "1.65", color: "var(--text-secondary, #52616b)" }}>
                  The project brings patients, doctors and hospital
                  administrators together through one connected platform
                  for appointments, medical records, prescriptions and
                  essential healthcare services.
                </p>
                <p style={{ margin: 0, fontSize: "0.98rem", lineHeight: "1.65", color: "var(--text-secondary, #52616b)" }}>
                  It demonstrates how technology can help organize
                  healthcare workflows, improve digital accessibility
                  and provide a foundation for intelligent healthcare
                  solutions.
                </p>
              </div>
            </div>

          </div>

          {/* PROJECT HIGHLIGHTS */}
          <div className="project-highlights">
            <div className="project-highlight-card">
              <div className="project-highlight-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8.5 4.5a3.5 3.5 0 0 0-6 2.5v1a3.5 3.5 0 0 0 0 6v1a3.5 3.5 0 0 0 6 2.5" />
                  <path d="M15.5 4.5a3.5 3.5 0 0 1 6 2.5v1a3.5 3.5 0 0 1 0 6v1a3.5 3.5 0 0 1-6 2.5" />
                  <path d="M8.5 4.5v15M15.5 4.5v15M8.5 9h7M8.5 15h7" />
                </svg>
              </div>
              <div>
                <strong>AI &amp; Technology</strong>
                <small>
                  Exploring intelligent technology and its role
                  in modern healthcare.
                </small>
              </div>
            </div>

            <div className="project-highlight-card">
              <div className="project-highlight-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 21V6.5L12 3l8 3.5V21" />
                  <path d="M9 21v-5h6v5M12 7v5M9 9h6" />
                </svg>
              </div>
              <div>
                <strong>Digital Healthcare</strong>
                <small>
                  Connecting patients, doctors and hospital
                  services through one platform.
                </small>
              </div>
            </div>

            <div className="project-highlight-card">
              <div className="project-highlight-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3a6 6 0 0 1 3.5 10.9c-.9.7-1.5 1.7-1.5 3.1h-4c0-1.4-.6-2.4-1.5-3.1A6 6 0 0 1 12 3Z" />
                  <path d="M9.5 20h5M10 17h4" />
                </svg>
              </div>
              <div>
                <strong>Learning &amp; Innovation</strong>
                <small>
                  Built as a college project to develop practical
                  technical skills and experimentation.
                </small>
              </div>
            </div>
          </div>

          {/* PROJECT FOOTER */}
          <div className="project-intro-footer">
            <div className="project-purpose">
              <span className="project-purpose-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3a6 6 0 0 1 3.5 10.9c-.9.7-1.5 1.7-1.5 3.1h-4c0-1.4-.6-2.4-1.5-3.1A6 6 0 0 1 12 3Z" />
                  <path d="M9.5 20h5M10 17h4" />
                </svg>
              </span>
              <div>
                <span>PROJECT PURPOSE</span>
                <strong>Learning • Experimentation • Innovation</strong>
              </div>
            </div>

            <div className="project-academic-note">
              <span className="project-academic-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 8.5 12 4l9 4.5L12 13 3 8.5Z" />
                  <path d="M6 11.5v4.2c3.7 2.5 8.3 2.5 12 0v-4.2" />
                </svg>
              </span>
              <span> Created for educational and academic purposes</span>
            </div>
          </div>

        </div>
      </section>

      {/* ================= Hero ================= */}
      <section className="hero-section" id="home">
        <div className="hero-background-overlay"></div>

        <div className="hero-container">
          {/* LEFT CONTENT */}
          <div className="hero-content">
            <div className="hero-badge">
              <span className="hero-badge-dot"></span>
              <span>AI SMART HEALTHCARE</span>
            </div>

            <h1 className="hero-title">
              Better Healthcare.
              <span className="highlight">
                Smarter Future.
              </span>
            </h1>

            <p className="hero-description">
              Experience modern healthcare powered by technology,
              intelligent medical systems and compassionate doctors.
              Manage appointments, medical records and healthcare
              services from one secure platform.
            </p>

<div className="hero-actions">
  {/* Book Appointment */}
  <a
    href="#contact"
    className="hero-primary"
    onClick={(e) => {
      e.preventDefault();
      openLogin("Patient");
    }}
  >
    <Icon name="appointment" size={17} />
    <span>Book Appointment</span>
  </a>

  {/* Mobile-only Meet Our Doctors */}
<a
  href="#doctors"
  className="hero-secondary mobile-doctors-btn"
>
  <span>Meet Our Doctors</span>
  <Icon name="arrow" size={17} />
</a>
</div>

            <div className="hero-features">
              <span className="hero-feature">
                <Icon name="shield" size={15} />
                AI Assisted Healthcare
              </span>

              <span className="hero-feature">
                <Icon name="records" size={15} />
                Secure Medical Records
              </span>

              <span className="hero-feature">
                <Icon name="clock" size={15} />
                24/7 Emergency Support
              </span>
            </div>
          </div>

          {/* RIGHT — SMART CARE CARD */}
          <div className="hero-card-wrapper">
            <div className="hero-card compact-hero-card">
              <div className="hero-card-texture"></div>

              <div className="hero-card-brand">
                <div className="hero-card-logo">
                  <img
                    src={`${import.meta.env.BASE_URL}github-logo.jpeg`}
                    alt="AI Smart Hospital"
                  />
                </div>

                <div className="hero-card-heading">
                  <span className="hero-card-label">
                    AI SMART HOSPITAL
                  </span>
                  <h2>Smart Care</h2>
                  <p>Intelligent healthcare management</p>
                </div>
              </div>

              <div className="hero-card-message">
                <div className="hero-card-message-icon">
                  <Icon
                    name="healthcare"
                    size={22}
                    strokeWidth={1.8}
                  />
                </div>

                <div className="hero-card-message-content">
                  <strong>Your Healthcare Platform</strong>
                  <p>
                    Appointments, records, doctors &amp; services.
                  </p>
                </div>
              </div>

              <div className="hero-assistants">
                <button
                  type="button"
                  className="hero-assistant-card hospital-assistant"
                  onClick={() => {
                    document
                      .getElementById("about")
                      ?.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                      });
                  }}
                >
                  <span className="assistant-icon hospital-icon">
                    <Icon
                      name="bot"
                      size={22}
                      strokeWidth={1.8}
                    />
                  </span>
                  <span className="assistant-content">
                    <strong>AI Hospital Management System</strong>
                  </span>
                  <span className="assistant-arrow">
                    <Icon name="arrow" size={17} />
                  </span>
                </button>

                <button
                  type="button"
                  className="hero-assistant-card health-assistant"
                  onClick={() => navigate("/ai-health-assistant")}
                >
                  <span className="assistant-icon health-icon">
                    <Icon
                      name="ai"
                      size={24}
                      strokeWidth={1.8}
                    />
                  </span>
                  <span className="assistant-content">
                    <strong>AI Healthcare Assistant</strong>
                  </span>
                  <span className="assistant-arrow">
                    <Icon name="arrow" size={17} />
                  </span>
                </button>
              </div>

              <div className="hero-card-footer">
                <div className="footer-status">
                  <span className="status-dot"></span>
                  <strong>2 Smart Healthcare Tools</strong>
                </div>
                <span className="footer-separator"></span>
                <span className="footer-text">
                  One connected healthcare experience
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

     
{/* =====================================================
    SERVICES
===================================================== */}
<section className="services-section" id="services">
  <div className="section-heading">
    <p>OUR SERVICES</p>

    <h2>
      Complete Healthcare
      <br />
      Under One Platform
    </h2>

    <span>
      Access essential healthcare services through our
      intelligent hospital management system.
    </span>
  </div>

  <div className="services-grid">

    {/* Online Appointments */}
    <div className="service-card">
      <div className="service-icon">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="4" y="5" width="16" height="15" rx="2" />
          <path d="M8 3v4M16 3v4M4 9h16" />
          <path d="M8 13h2M14 13h2M8 16h2" />
        </svg>
      </div>

      <h3>Online Appointments</h3>

      <p>
        Book appointments with doctors according to your
        preferred date and time.
      </p>

      <a
        href="#contact"
        onClick={(e) => {
          e.preventDefault();
          openLogin("Patient");
        }}
      >
        Book Appointment →
      </a>
    </div>

    {/* Doctor Consultation */}
    <div className="service-card">
      <div className="service-icon">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 4v5a7 7 0 0 0 14 0V4" />
          <path d="M5 4H3" />
          <path d="M19 4h2" />
          <path d="M12 16v1a4 4 0 0 0 4 4h1" />
          <circle cx="19" cy="21" r="2" />
        </svg>
      </div>

      <h3>Doctor Consultation</h3>

      <p>
        Connect with qualified doctors and receive
        professional medical guidance.
      </p>

      <a
        href="#doctors"
        onClick={(e) => {
          e.preventDefault();
          scrollToSection("doctors");
        }}
      >
        Find Doctor →
      </a>
    </div>

    {/* Medical Records */}
    <div className="service-card">
      <div className="service-icon">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="5" y="3" width="14" height="18" rx="2" />
          <path d="M8 8h8M8 12h6M8 16h5" />
        </svg>
      </div>

      <h3>Medical Records</h3>

      <p>
        Securely manage prescriptions, reports and
        important medical records.
      </p>

      <a
        href="#contact"
        onClick={(e) => {
          e.preventDefault();
          openLogin("Patient");
        }}
      >
        View Records →
      </a>
    </div>

    {/* Pharmacy Support */}
    <div className="service-card">
      <div className="service-icon">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M8 4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Z" />
          <path d="M8 9h4a2 2 0 0 1 0 4H8" />
          <path d="M8 9v6" />
          <path d="M12 13l4 4" />
          <path d="M15 9h2" />
        </svg>
      </div>

      <h3>Pharmacy Support</h3>

      <p>
        Manage prescriptions and get information about
        required medicines.
      </p>

      <a href="#contact">
        Learn More →
      </a>
    </div>

    {/* Diagnostic Services */}
<div className="service-card">
  <div className="service-icon">
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 3v7.5l-4.5 7A2.8 2.8 0 0 0 6.8 21h10.4a2.8 2.8 0 0 0 2.3-4.5l-4.5-7V3" />
      <path d="M7 3h8" />
      <path d="M8 14h8" />
      <path d="M9 17h6" />
    </svg>
  </div>

  <h3>Diagnostic Services</h3>

  <p>
    Access laboratory testing and diagnostic services
    through our hospital network.
  </p>

  <a href="#contact">
    Explore →
  </a>
</div>

    {/* AI Healthcare */}
    <div className="service-card ai-card">
      <div className="service-icon">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="5" y="6" width="14" height="13" rx="3" />
          <path d="M9 6V4M15 6V4M9 19v2M15 19v2" />
          <circle cx="9.5" cy="12" r="1" />
          <circle cx="14.5" cy="12" r="1" />
          <path d="M9 16h6" />
        </svg>
      </div>

      <h3>AI Healthcare</h3>

      <p>
        Use intelligent healthcare tools for symptom
        analysis, risk alerts and medical information.
      </p>

      <a
        href="#ai-healthcare"
        onClick={(e) => {
          e.preventDefault();
          navigate("/ai-health-assistant");
        }}
      >
        Explore AI →
      </a>
    </div>

  </div>
</section>

{/* =====================================================
    HEALTHCARE GALLERY
===================================================== */}
<section className="healthcare-gallery">
  <div className="section-heading">
    <p>MODERN HEALTHCARE</p>

    <h2>
      Healthcare Designed
      <span> Around You</span>
    </h2>

    <span>
      Modern infrastructure, expert professionals and
      technology working together.
    </span>
  </div>

  <div className="healthcare-gallery-grid">

    {/* Large Gallery */}
    <div className="gallery-large">
      <img
        src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1200&q=80"
        alt="Modern Hospital"
      />

      <div className="gallery-overlay">
        <div className="gallery-icon">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 21h18" />
            <path d="M5 21V9l7-5 7 5v12" />
            <path d="M9 21v-6h6v6" />
            <path d="M12 8v4M10 10h4" />
          </svg>
        </div>

        <div>
          <h3>Modern Hospital Infrastructure</h3>
          <p>Designed for safe and comfortable patient care.</p>
        </div>
      </div>
    </div>

    {/* Medical Team */}
    <div className="gallery-small">
      <img
        src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=900&q=80"
        alt="Medical Team"
      />

      <div className="gallery-caption">
        <strong>Expert Medical Team</strong>
        <span>Experienced healthcare professionals</span>
      </div>
    </div>

    {/* Healthcare Technology */}
    <div className="gallery-small">
      <img
        src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80"
        alt="Healthcare Technology"
      />

      <div className="gallery-caption">
        <strong>Smart Healthcare Technology</strong>
        <span>Technology-enabled medical services</span>
      </div>
    </div>

  </div>

  {/* Gallery Features */}
  <div className="gallery-features">

    {/* Qualified Staff */}
    <div>
      <span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="7" r="3" />
          <path d="M5 21a7 7 0 0 1 14 0" />
          <path d="M17 4v4M15 6h4" />
        </svg>
      </span>

      <div>
        <strong>Qualified Staff</strong>
        <small>Experienced medical professionals</small>
      </div>
    </div>

    {/* Patient Safety */}
    <div>
      <span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 3l8 4v5c0 4.8-3.2 7.9-8 9-4.8-1.1-8-4.2-8-9V7l8-4Z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      </span>

      <div>
        <strong>Patient Safety</strong>
        <small>Safety-focused healthcare environment</small>
      </div>
    </div>

    {/* Digital Healthcare */}
    <div>
      <span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="4" y="5" width="16" height="12" rx="2" />
          <path d="M8 21h8M12 17v4" />
          <path d="M8 9h8M8 12h5" />
        </svg>
      </span>

      <div>
        <strong>Digital Healthcare</strong>
        <small>Smart and connected medical services</small>
      </div>
    </div>

    {/* Patient First */}
    <div>
      <span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20.8 8.8c0 5-8.8 10.2-8.8 10.2S3.2 13.8 3.2 8.8A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.8 2.6Z" />
          <path d="M9 10h6M12 7v6" />
        </svg>
      </span>

      <div>
        <strong>Patient First</strong>
        <small>Care focused on patient needs</small>
      </div>
    </div>

  </div>
</section>

      {/* =====================================================
          INSURANCE (AYUSHMAN BHARAT)
      ===================================================== */}
      <section className="insurance-section" id="insurance">
        <div className="insurance-layout">
          <div className="insurance-content">
            <div className="insurance-title-row">
              <div>
                <div className="section-label">
  <span className="insurance-label-desktop">
    AYUSHMAN BHARAT • HEALTHCARE SUPPORT
  </span>

  <span className="insurance-label-mobile">
    AYUSHMAN BHARAT
  </span>
</div>
                <h2>
                  Get Free Healthcare
                  <br />
                  Treatment Up To ₹5 Lakh
                </h2>
              </div>
            </div>

            <p className="insurance-description">
              Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (PM-JAY)
              provides eligible families with health coverage of up to ₹5 lakh
              per family per year for eligible secondary and tertiary
              hospitalization.
            </p>

            <div className="insurance-features">
              <div>
                <span>✓</span>
                Up to ₹5 Lakh Coverage
              </div>
              <div>
                <span>✓</span>
                Cashless Hospitalization
              </div>
              <div>
                <span>✓</span>
                Eligible Family Members
              </div>
              <div>
                <span>✓</span>
                Hospital Treatment Support
              </div>
            </div>
          </div>

          <div className="ayushman-right">
            <div className="ayushman-image-wrap">
              <img
                src={`${import.meta.env.BASE_URL}ayushman.png`}
                alt="Ayushman Bharat"
                className="ayushman-main-image"
              />
            </div>

            <div className="ayushman-info-card">
              <div className="ayushman-info-content">
                <span className="ayushman-mini-label">
                  GOVERNMENT HEALTHCARE SCHEME
                </span>
                <h3>Ayushman Bharat</h3>
                <p>
                  Benefits and eligibility depend on applicable government
                  scheme rules and beneficiary eligibility. * The Official Government Portal.
                </p>
              </div>

              <a
                href="https://beneficiary.nha.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="insurance-btn card-btn"
              >
                🪪 Check Details →
              </a>
            </div>
          </div>
        </div>
      </section>

{/* =====================================================
    DEPARTMENTS
===================================================== */}
<section className="departments-section" id="departments">
  <div className="section-heading">
    <p>OUR DEPARTMENTS</p>

    <h2>Specialized Medical Care</h2>

    <span>
      Professional care across multiple medical specialties.
    </span>
  </div>

  <div className="departments-grid">

    {/* Cardiology */}
    <div className="department-card">
      <div>❤️</div>
      <h3>Cardiology</h3>
      <p>
        Diagnosis and treatment of heart-related conditions.
      </p>

      <a
        href="https://medlineplus.gov/heartdiseases.html"
        target="_blank"
        rel="noopener noreferrer"
        className="department-view-link"
      >
        View Department →
      </a>
    </div>

    {/* Neurology */}
    <div className="department-card">
      <div>🧠</div>
      <h3>Neurology</h3>
      <p>
        Specialized treatment for neurological disorders.
      </p>

      <a
        href="https://medlineplus.gov/brainandnerves.html"
        target="_blank"
        rel="noopener noreferrer"
        className="department-view-link"
      >
        View Department →
      </a>
    </div>

    {/* Orthopedics */}
    <div className="department-card">
      <div>🦴</div>
      <h3>Orthopedics</h3>
      <p>
        Bone, joint and musculoskeletal healthcare.
      </p>

      <a
        href="https://medlineplus.gov/ency/article/007455.htm"
        target="_blank"
        rel="noopener noreferrer"
        className="department-view-link"
      >
        View Department →
      </a>
    </div>

    {/* Pediatrics */}
    <div className="department-card">
      <div>👶</div>
      <h3>Pediatrics</h3>
      <p>
        Healthcare services focused on children.
      </p>

      <a
        href="https://medlineplus.gov/childrenshealth.html"
        target="_blank"
        rel="noopener noreferrer"
        className="department-view-link"
      >
        View Department →
      </a>
    </div>

    {/* Gynecology */}
    <div className="department-card">
      <div>👩</div>
      <h3>Gynecology</h3>
      <p>
        Comprehensive women's healthcare services.
      </p>

      <a
        href="https://medlineplus.gov/ency/article/007458.htm"
        target="_blank"
        rel="noopener noreferrer"
        className="department-view-link"
      >
        View Department →
      </a>
    </div>

    {/* Pulmonology */}
    <div className="department-card">
      <div>🫁</div>
      <h3>Pulmonology</h3>
      <p>
        Diagnosis and management of respiratory conditions.
      </p>

      <a
        href="https://medlineplus.gov/lungdiseases.html"
        target="_blank"
        rel="noopener noreferrer"
        className="department-view-link"
      >
        View Department →
      </a>
    </div>

    {/* Dermatology */}
    <div className="department-card">
      <div>🧴</div>
      <h3>Dermatology</h3>
      <p>
        Medical care for skin, hair and nail conditions.
      </p>

      <a
        href="https://medlineplus.gov/skinconditions.html"
        target="_blank"
        rel="noopener noreferrer"
        className="department-view-link"
      >
        View Department →
      </a>
    </div>

    {/* General Medicine */}
    <div className="department-card">
      <div>🩺</div>
      <h3>General Medicine</h3>
      <p>
        Primary diagnosis and comprehensive medical care.
      </p>

      <a
        href="https://medlineplus.gov/healthtopics.html"
        target="_blank"
        rel="noopener noreferrer"
        className="department-view-link"
      >
        View Department →
      </a>
    </div>

  </div>
</section>

      {/* =====================================================
          DOCTORS
      ===================================================== */}
      <section className="doctors-section" id="doctors">
        <div className="section-heading">
          <p>OUR DOCTORS</p>
          <h2>Meet Our Medical Experts</h2>
          <span>
            Experienced healthcare professionals committed to
            quality patient care.
          </span>
        </div>

        <div className="doctors-grid">
          <div className="doctor-card">
            <div className="doctor-photo">👨‍⚕️</div>
            <div className="doctor-info">
              <span className="doctor-available">● AVAILABLE TODAY</span>
              <h3>Dr. Rajesh Sharma</h3>
              <p>Cardiologist</p>
              <small>12+ years of experience in cardiovascular care.</small>
              <div className="doctor-bottom">
                <span>★★★★★</span>
                <span>12+ Years</span>
              </div>
              <button onClick={() => openLogin("Patient")}>
                Book Appointment
              </button>
            </div>
          </div>

          <div className="doctor-card">
            <div className="doctor-photo">👩‍⚕️</div>
            <div className="doctor-info">
              <span className="doctor-available">● AVAILABLE TODAY</span>
              <h3>Dr. Priya Mehta</h3>
              <p>Neurologist</p>
              <small>Specialist in neurological diagnosis and treatment.</small>
              <div className="doctor-bottom">
                <span>★★★★★</span>
                <span>10+ Years</span>
              </div>
              <button onClick={() => openLogin("Patient")}>
                Book Appointment
              </button>
            </div>
          </div>

          <div className="doctor-card">
            <div className="doctor-photo">👨‍⚕️</div>
            <div className="doctor-info">
              <span className="doctor-available">● AVAILABLE TODAY</span>
              <h3>Dr. Amit Patil</h3>
              <p>Orthopedic Surgeon</p>
              <small>Expert in bone, joint and musculoskeletal care.</small>
              <div className="doctor-bottom">
                <span>★★★★★</span>
                <span>11+ Years</span>
              </div>
              <button onClick={() => openLogin("Patient")}>
                Book Appointment
              </button>
            </div>
          </div>

          <div className="doctor-card">
            <div className="doctor-photo">👩‍⚕️</div>
            <div className="doctor-info">
              <span className="doctor-available">● AVAILABLE TODAY</span>
              <h3>Dr. Sneha Kulkarni</h3>
              <p>Pediatrician</p>
              <small>Dedicated to children's healthcare and wellbeing.</small>
              <div className="doctor-bottom">
                <span>★★★★★</span>
                <span>9+ Years</span>
              </div>
              <button onClick={() => openLogin("Patient")}>
                Book Appointment
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          DAY / NIGHT SHIFT DOCTOR AVAILABILITY
      ===================================================== */}
      <section className="shift-availability-section" id="shift-availability">
        <div className="section-heading">
          <p>DOCTOR AVAILABILITY</p>
          <h2>Who's On Duty Right Now</h2>
          <span>
            Check which doctors are available during day and night
            shifts before you plan your visit.
          </span>
        </div>

        {shiftLoading && (
          <div className="shift-status-message shift-loading">
            <span className="shift-spinner"></span>
            Loading doctor availability...
          </div>
        )}

        {!shiftLoading && shiftError && (
          <div className="shift-status-message shift-error">
            ⚠️ {shiftError}
          </div>
        )}

        {!shiftLoading && !shiftError && (
          <div className="shift-availability-grid">
            <div className="shift-column day-shift">
              <div className="shift-column-header">
                <span className="shift-column-icon">☀️</span>
                <div>
                  <h3>Day Shift Doctors</h3>
                  <span>Available during regular hospital hours</span>
                </div>
              </div>

              {dayDoctors.length === 0 ? (
                <p className="shift-empty-message">
                  No day shift doctors available right now.
                </p>
              ) : (
                <div className="shift-doctor-list">
                  {dayDoctors.map((doctor, index) =>
                    renderShiftDoctorCard(doctor, index)
                  )}
                </div>
              )}
            </div>

            <div className="shift-column night-shift">
              <div className="shift-column-header">
                <span className="shift-column-icon">🌙</span>
                <div>
                  <h3>Night Shift Doctors</h3>
                  <span>Available for overnight and emergency care</span>
                </div>
              </div>

              {nightDoctors.length === 0 ? (
                <p className="shift-empty-message">
                  No night shift doctors available right now.
                </p>
              ) : (
                <div className="shift-doctor-list">
                  {nightDoctors.map((doctor, index) =>
                    renderShiftDoctorCard(doctor, index)
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      {/* =====================================================
          ABOUT AI SMART HOSPITAL
      ===================================================== */}
      <section className="about-section" id="about">
        <div className="about-container">
          <div className="about-heading">
            <span className="about-badge">AI SMART HOSPITAL</span>
            <h2>About <span>AI Smart Hospital</span></h2>
            <p>
              A smarter digital healthcare platform connecting
              patients, doctors and hospital administration.
            </p>
          </div>

          <div className="about-main">
            <div className="about-information">
              <p className="about-small-title">OUR VISION</p>
              <h3>
                Building a smarter
                <span> future of healthcare.</span>
              </h3>
              <p className="about-text">
                AI Smart Hospital is a modern hospital management
                platform designed to connect patients, doctors and
                hospital administrators through one intelligent
                digital system.
              </p>
              <p className="about-text">
                Our goal is to simplify healthcare management,
                improve accessibility and use technology to support
                better medical decisions.
              </p>

              <div className="about-feature-list">
                <div className="about-feature-item">
                  <span className="feature-check">✓</span>
                  <div>
                    <strong>Digital Appointment Management</strong>
                    <small>Easy and organized appointment booking</small>
                  </div>
                </div>

                <div className="about-feature-item">
                  <span className="feature-check">✓</span>
                  <div>
                    <strong>Secure Medical Records</strong>
                    <small>Manage important healthcare information</small>
                  </div>
                </div>

                <div className="about-feature-item">
                  <span className="feature-check">✓</span>
                  <div>
                    <strong>Doctor Management</strong>
                    <small>Connect patients with medical professionals</small>
                  </div>
                </div>

                <div className="about-feature-item">
                  <span className="feature-check">✓</span>
                  <div>
                    <strong>AI Healthcare Assistance</strong>
                    <small>Intelligent healthcare information support</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="about-platform-card">
              <div className="platform-top">
                <div className="ai-symbol">AI</div>
                <div>
                  <span>INTELLIGENT PLATFORM</span>
                  <h3>Smart Healthcare</h3>
                </div>
              </div>

              <p className="platform-description">
                One connected platform for patients, doctors and
                hospital administration.
              </p>

              <div className="platform-divider"></div>

              <div className="platform-stat">
                <strong>50+</strong>
                <span>Medical Professionals</span>
              </div>

              <div className="platform-stat">
                <strong>15+</strong>
                <span>Medical Departments</span>
              </div>

              <div className="platform-stat">
                <strong>10K+</strong>
                <span>Patients</span>
              </div>

              <div className="platform-stat">
                <strong>24/7</strong>
                <span>Emergency Support</span>
              </div>

              <div className="platform-status">
                <span></span>
                Healthcare Platform Online
              </div>
            </div>
          </div>

          <div className="about-chat-area">
            <div className="chat-intro">
              <div className="chat-ai-icon">AI</div>
              <div>
                <span>AI HEALTHCARE ASSISTANT</span>
                <h3>Have a question?</h3>
                <p>
                  Ask our assistant about AI Smart Hospital,
                  services, doctors, departments and more.
                </p>
              </div>
            </div>

            <div className="ai-chatbot">
              <div className="ai-chat-header">
                <div className="ai-chat-profile">
                  <div className="chat-ai-logo">AI</div>
                  <div>
                    <strong>AI Healthcare Assistant</strong>
                    <span>Online • Smart Hospital Support</span>
                  </div>
                </div>

                <button
                  type="button"
                  className="chat-clear-button"
                  onClick={clearChat}
                  title="Clear chat"
                >
                  Clear
                </button>
              </div>

              <div className="ai-chat-body">
                {chatMessages.map((message, index) => (
                  <div
                    key={index}
                    className={
                      message.sender === "user"
                        ? "chat-message user-message"
                        : "chat-message bot-message"
                    }
                  >
                    {message.sender === "bot" && (
                      <div className="message-ai-icon">AI</div>
                    )}

                    <div className="message-content">
                      <span className="message-sender">
                        {message.sender === "user" ? "You" : "AI Assistant"}
                      </span>
                      <p>{message.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="chat-quick-section">
                <span>Try asking</span>
                <div className="chat-quick-buttons">
                  <button
                    type="button"
                    onClick={() => askChatQuestion("What is your website?")}
                  >
                    What is your website?
                  </button>

                  <button
                    type="button"
                    onClick={() => askChatQuestion("What services do you provide?")}
                  >
                    Our services
                  </button>

                  <button
                    type="button"
                    onClick={() => askChatQuestion("Who are your doctors?")}
                  >
                    Doctors
                  </button>

                  <button
                    type="button"
                    onClick={() => askChatQuestion("Tell me about Ayushman Bharat")}
                  >
                    Ayushman Bharat
                  </button>
                </div>
              </div>

              <div className="ai-chat-input-area">
                <input
                  type="text"
                  value={chatInput}
                  placeholder="Type your question..."
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      sendChatMessage();
                    }
                  }}
                />

                <button
                  type="button"
                  onClick={sendChatMessage}
                  disabled={!chatInput.trim()}
                >
                  Send
                </button>
              </div>

              <div className="ai-chat-footer">
                AI Smart Hospital • Healthcare Information Assistant
              </div>
            </div>
          </div>
        </div>
      </section>


 {/* =====================================================
          HOSPITAL INFO
      ===================================================== */}
      <section className="hospital-info-section">
        <div className="hospital-info-container">
          <div className="hospital-info-card hours-card">
            <div className="info-card-top">
              <div className="info-icon">◷</div>

              <div>
                <span className="info-label">HOSPITAL AVAILABILITY</span>
                <h2>Hospital Hours</h2>
              </div>
            </div>

            <p className="info-description">
              Our hospital provides 12-hour medical services on weekdays,
              half-day services on Saturday, with essential digital and
              emergency support available 24/7.
            </p>

            <div className="hours-list">

              <div className="hours-row">
                <span>Monday – Friday</span>
                <strong>8:00 AM – 8:00 PM</strong>
              </div>

              <div className="hours-row">
                <span>Saturday</span>
                <strong>8:00 AM – 2:00 PM</strong>
              </div>

              <div className="hours-row">
                <span>Sunday</span>
                <strong>Closed</strong>
              </div>

              <div className="hours-row emergency-row">
                <span>
                  <i></i>
                  AI Healthcare Assistant
                </span>
                <strong>24 / 7</strong>
              </div>

              <div className="hours-row emergency-row">
                <span>
                  <i></i>
                  Ambulance Service
                </span>
                <strong>24 / 7</strong>
              </div>

            </div>

            <div className="availability-status">
              <span className="status-dot"></span>
              Online Support &amp; Ambulance Service available 24/7
            </div>
          </div>

          <div className="hospital-info-card location-card">
            <div className="info-card-top">
              <div className="info-icon location-icon">+</div>
              <div>
                <span className="info-label">FIND OUR HOSPITAL</span>
                <h2>Hospital Location</h2>
              </div>
            </div>

            <div className="location-content">
              <div className="location-pin">+</div>
              <div>
                <h3>AI Smart Hospital</h3>
                <p>Pune, Maharashtra, India</p>
                <span>
                  Easily accessible healthcare services for
                  patients, families and visitors.
                </span>
              </div>
            </div>

            <div className="location-actions">
              <button
                className="map-button"
                onClick={() =>
                  window.open(
                    "https://www.google.com/maps/search/?api=1&query=Pune,Maharashtra,India",
                    "_blank"
                  )
                }
              >
                Open Google Maps →
              </button>
              <span className="distance-text"></span>
            </div>
          </div>
        </div>
      </section>

{/* =====================================================
    AI HEALTH ASSISTANT — REDIRECT CARD
===================================================== */}
<section className="home-ai-section" id="ai-healthcare">

  {/* LEFT SIDE */}
  <div className="home-ai-content">

    <span className="home-ai-label">
      AI HEALTHCARE
    </span>

    <h2>
      Smart Healthcare,
      <br />
      Powered by AI
    </h2>

    <p>
      Get general health guidance from our AI Health
      Assistant. Describe your symptoms and receive
      helpful information instantly.
    </p>

    <button
      type="button"
      className="home-ai-button"
      onClick={() => navigate("/ai-health-assistant")}
    >
      Open AI Health Assistant
    </button>

  </div>


  {/* RIGHT SIDE */}
  <button
    type="button"
    className="home-ai-card"
    onClick={() => navigate("/ai-health-assistant")}
  >

    <div className="home-ai-image">

      {/* Floating Features */}

      <div className="ai-feature ai-feature-guidance">
        <span className="ai-feature-icon guidance-icon"></span>
        <strong>Instant<br />Guidance</strong>
      </div>

      <div className="ai-feature ai-feature-symptom">
        <span className="ai-feature-icon symptom-icon"></span>
        <strong>Symptom<br />Analysis</strong>
      </div>

      <div className="ai-feature ai-feature-safe">
        <span className="ai-feature-icon safe-icon"></span>
        <strong>Safe &<br />Reliable</strong>
      </div>

      <div className="ai-feature ai-feature-support">
        <span className="ai-feature-icon support-icon"></span>
        <strong>24/7<br />Support</strong>
      </div>


      {/* Online Status */}

      <div className="ai-floating-card">
        <span>AI Assistant</span>
        <strong>Online</strong>
      </div>


      {/* AI Orb */}

      <div className="ai-orbit ai-orbit-one"></div>
      <div className="ai-orbit ai-orbit-two"></div>

      <div className="ai-glow-circle">
        <div className="ai-core-face">
          <span className="ai-core-eye left"></span>
          <span className="ai-core-eye right"></span>
          <span className="ai-core-smile"></span>
        </div>
      </div>

    </div>


    {/* CARD CONTENT */}

    <div className="home-ai-card-content">

      <span>AI HEALTH ASSISTANT</span>

      <h3>
        Your Smart Healthcare Helper
      </h3>

      <p>
        Click here to describe your symptoms and get
        AI-powered general health guidance.
      </p>

      <strong>
        Try AI Assistant
      </strong>

    </div>

  </button>

</section>


      {/* =====================================================
          CONTACT / SUPPORT CTA
      ===================================================== */}
      <section className="support-section" id="contact">
        <div className="support-container">
          <div className="support-heading">
            <span className="support-label">PATIENT SUPPORT</span>
            <h2>We're Here <span>To Help</span></h2>
            <p>
              Have questions about appointments, doctors, or healthcare
              services? Our support team is ready to assist you.
            </p>
          </div>

          <div className="support-options">
            <div className="support-card">
              <div className="support-icon phone-icon">☎</div>
              <div className="support-card-content">
                <span className="support-small">TALK TO US</span>
                <h3>Call Hospital</h3>
                <p>Speak directly with our hospital support team.</p>
                <a href="tel:+919999999999" className="support-button">
                  Call Hospital →
                </a>
              </div>
            </div>

            <div className="support-card">
              <div className="support-icon email-icon">✉</div>
              <div className="support-card-content">
                <span className="support-small">GET IN TOUCH</span>
                <h3>Email Support</h3>
                <p>Send us your questions and we'll get back to you.</p>
                <a href="mailto:support@aismarthospital.com" className="support-button">
                  Email Support →
                </a>
              </div>
            </div>

            <div className="support-card emergency-card">
              <div className="emergency-glow"></div>
              <div className="support-icon emergency-icon">!</div>
              <div className="support-card-content">
                <span className="support-small">EMERGENCY SERVICES</span>
                <h3>Emergency 108</h3>
                <p>
                  For urgent medical emergencies, get immediate assistance.
                </p>
                <a href="tel:108" className="emergency-button">
                  Call 108 →
                </a>
              </div>
            </div>
          </div>

          <div className="support-footer">
            <span className="online-dot"></span>
            <span>AI Smart Hospital Support is available 24/7</span>
          </div>
        </div>
      </section>
      
      {/* =====================================================
          FOOTER
      ===================================================== */}
      <footer className="home-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="logo-symbol">+</div>
              <div>
                <h3>AI Smart Hospital</h3>
                <p>Smart Hospital Management System</p>
              </div>
            </div>

            <p className="footer-description">
              A modern healthcare management platform connecting
              patients, doctors and hospital services through one
              intelligent digital system.
            </p>

            <div className="footer-status">
              <span></span>
              AI Healthcare System Online
            </div>
<div className="footer-social">
  <a href="#contact" aria-label="Facebook">f</a>
  <a href="#contact" aria-label="LinkedIn">in</a>
  <a href="#contact" aria-label="X">X</a>
  <a href="#contact" aria-label="YouTube">▶</a>
</div>
          </div>

          <div className="footer-column">
            <h4>Explore</h4>
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#departments">Departments</a>
            <a href="#doctors">Doctors</a>
            <a href="#about">About Us</a>
          </div>

          <div className="footer-column">
            <h4>Patient Care</h4>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                openLogin("Patient");
              }}
            >
              Book Appointment
            </a>
               <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  openLogin("Patient");
                }}
              >
                Medical Records
              </a>

              <a
                href="https://pmjay.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ayushman Bharat
              </a>

              <a href="#contact">
                Contact Support
              </a>
          </div>

          <div className="footer-contact">
            <h4>Get In Touch</h4>
            <div className="footer-contact-item">
              <span>⌖</span>
              <p>Pune, Maharashtra,<br />India</p>
            </div>

            <div className="footer-contact-item">
              <span>☎</span>
              <a href="tel:+919999999999">+91 99999 99999</a>
            </div>

            <div className="footer-contact-item">
              <span>✉</span>
              <a href="mailto:support@aismarthospital.com">
                support@aismarthospital.com
              </a>
            </div>

            <a href="tel:108" className="footer-emergency">
              <div className="emergency-icon">!</div>
              <div>
                <strong>Emergency Support</strong>
                <span>Call 108 • Available 24/7</span>
              </div>
              <b>→</b>
            </a>
          </div>
        </div>

        <div className="footer-project">
          <div className="project-left">
            
            <h3>
                  AI Smart Hospital
              <span> Management System</span>
            </h3>
            <p>
              A modern academic project focused on smarter,
              organized and technology-driven healthcare.
            </p>
          </div>

          <div className="project-actions">
            <Link to="/about" className="project-action-link">
              <span>About Us</span>
              <b>→</b>
            </Link>

            <Link to="/project" className="project-action-link">
              <span>Project Details</span>
              <b>→</b>
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-credit">
            <p>© 2026 <strong>AI Smart Hospital</strong></p>
            <span>Academic Project • TY BCA • Healthcare Technology</span>
          </div>

          <div className="footer-creators">
            <span>Created by</span>
            <strong>Prathmesh Panmand</strong>
            <span>&amp;</span>
            <strong>Radheshyam Wayal</strong>
          </div>

          <div className="footer-legal">
            <a href="#home">Privacy</a>
            <a href="#home">Terms</a>
            <a href="#home">Security</a>
          </div>
        </div>
      </footer>

      {/* =====================================================
          LOGIN MODAL
      ===================================================== */}
      {loginOpen && (
        <div
          className="login-overlay"
          onClick={() => {
            if (!loginLoading) setLoginOpen(false);
          }}
        >
          <div
            className="hospital-login"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="close-login"
              onClick={() => {
                if (!loginLoading) setLoginOpen(false);
              }}
              disabled={loginLoading}
            >
              ×
            </button>

            <div className="hospital-login-logo">
              <img
                src={`${import.meta.env.BASE_URL}github-logo.jpeg`}
                alt="AI Smart Hospital"
                className="login-hospital-logo"
              />
            </div>

            <h1>{loginRole} Login</h1>
            <p className="login-subtitle">Login to AI Smart Hospital</p>

            <div className="role-tabs">
              <button
                type="button"
                className={loginRole === "Patient" ? "active" : ""}
                onClick={() => {
                  setLoginRole("Patient");
                  setErrorMessage("");
                }}
                disabled={loginLoading}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="7" r="3" />
                  <path d="M5 21c.5-4 3-6 7-6s6.5 2 7 6" />
                </svg>
                <span>Patient</span>
              </button>

              <button
                type="button"
                className={loginRole === "Doctor" ? "active" : ""}
                onClick={() => {
                  setLoginRole("Doctor");
                  setErrorMessage("");
                }}
                disabled={loginLoading}
              >
                <svg
                  className="doctor-role-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 3v5a6 6 0 0 0 12 0V3" />
                  <path d="M6 3H4" />
                  <path d="M18 3h2" />
                  <path d="M12 14v2a4 4 0 0 0 4 4h1" />
                  <circle cx="19" cy="20" r="2" />
                </svg>
                <span>Doctor</span>
              </button>

              <button
                type="button"
                className={loginRole === "Admin" ? "active" : ""}
                onClick={() => {
                  setLoginRole("Admin");
                  setErrorMessage("");
                }}
                disabled={loginLoading}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3l7 3v5c0 4.5-2.8 8-7 10-4.2-2-7-5.5-7-10V6l7-3z" />
                  <path d="M9.5 12l1.7 1.7 3.5-3.7" />
                </svg>
                <span>Admin</span>
              </button>
            </div>

            <form
              ref={loginFormRef}
              onSubmit={async (e) => {
                e.preventDefault();

                if (loginLoading) return;

                setErrorMessage("");
            
                const formData = new FormData(e.currentTarget);
                const email = formData.get("email")?.toString().trim();
                const password = formData.get("password")?.toString();
                const submittedRole = formData.get("role")?.toString() || loginRole;

                if (!email || !password) {
                  setErrorMessage("Please enter email and password.");
                  return;
                }

                setLoginLoading(true);
                setLoginLoadingMessage("Connecting to hospital server...");

                const requestStartedAt = Date.now();

                const ensureMinimumLoadingTime = async () => {
                  const remaining = 650 - (Date.now() - requestStartedAt);

                  if (remaining > 0) {
                    await new Promise((resolve) =>
                      window.setTimeout(resolve, remaining)
                    );
                  }
                };

                const controller = new AbortController();

                const timeoutId = window.setTimeout(() => {
                  controller.abort();
                }, 60000);

                const slowMessageId = window.setTimeout(() => {
                  setLoginLoadingMessage(
                    "The server is taking longer than usual. Please wait..."
                  );
                }, 5000);

                try {
                  const response = await fetch(`${API_URL}/auth/login`, {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                      email,
                      password,
                      role: submittedRole,
                    }),
                    signal: controller.signal,
                  });

                  setLoginLoadingMessage("Verifying your account...");

                  const responseText = await response.text();

                  await ensureMinimumLoadingTime();

                  if (!response.ok) {
                    console.error("Login failed:", responseText);
                    setErrorMessage(
                      responseText || "Invalid email or password."
                    );
                    return;
                  }

                  let user;

                  try {
                    user = JSON.parse(responseText);
                  } catch {
                    setErrorMessage(
                      "Invalid response received from the hospital server."
                    );
                    return;
                  }

                  const userRole = user.role?.toLowerCase();

                  if (!["admin", "doctor", "patient"].includes(userRole)) {
                    setErrorMessage("Invalid user role received from server.");
                    return;
                  }

                  console.log("LOGIN SUCCESS:", user);

                  localStorage.removeItem("isLoggedIn");
                  localStorage.removeItem("role");
                  localStorage.removeItem("user");
                  localStorage.removeItem("userId");
                  localStorage.removeItem("patientId");
                  localStorage.removeItem("doctorId");

                  localStorage.setItem("isLoggedIn", "true");
                  localStorage.setItem("role", user.role);
                  localStorage.setItem("user", JSON.stringify(user));

                  if (user.userId != null) {
                    localStorage.setItem("userId", String(user.userId));
                  }

                  if (user.patientId != null) {
                    localStorage.setItem("patientId", String(user.patientId));
                  }

                  if (user.doctorId != null) {
                    localStorage.setItem("doctorId", String(user.doctorId));
                  }

                  // Close the login modal, navigate to the correct dashboard,
                  // then show the global success toast there.
                  setLoginOpen(false);
                  setLoginLoadingMessage("Opening your dashboard...");

                  if (userRole === "admin") {
                    navigate("/dashboard", { replace: true });
                  } else if (userRole === "doctor") {
                    navigate("/doctor", { replace: true });
                  } else {
                    navigate("/patient", { replace: true });
                  }

                  // App.jsx owns this toast, so it survives route changes.
                  window.requestAnimationFrame(() => {
                    onLoginSuccess?.();
                  });
                } catch (error) {
                  console.error("Login error:", error);

                  await ensureMinimumLoadingTime();

                  setErrorMessage(
                    error.name === "AbortError"
                      ? "The hospital server did not respond within 60 seconds. Please try again."
                      : "Unable to connect to the hospital server. Please check your connection and try again."
                  );
                } finally {
                  window.clearTimeout(timeoutId);
                  window.clearTimeout(slowMessageId);
                  setLoginLoading(false);
                  setLoginLoadingMessage("");
                }
              }}
            >
              <input type="hidden" name="role" value={loginRole} readOnly />

              <label htmlFor="login-email">Email / Username</label>
              <input
                id="login-email"
                type="email"
                name="email"
                placeholder="Enter email or username"
                autoComplete="username"
                disabled={loginLoading}
                required
              />

              <label htmlFor="login-password">Password</label>
              <div className="login-password-wrap">
                <input
                  id="login-password"
                  type={showLoginPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter password"
                  autoComplete="current-password"
                  disabled={loginLoading}
                  required
                />
                <button
                  type="button"
                  className="show-password-btn"
                  disabled={loginLoading}
                  onClick={() => setShowLoginPassword((previous) => !previous)}
                  aria-label={showLoginPassword ? "Hide password" : "Show password"}
                >
                  {showLoginPassword ? (
                    <>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M3 3l18 18" />
                        <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                        <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5 0 8.5 3.4 10 7-0.5 1.2-1.3 2.4-2.3 3.4" />
                        <path d="M6.2 6.2C4.7 7.2 3.5 8.6 2 12c1.5 3.6 5 7 10 7 1 0 2-.2 2.9-.5" />
                      </svg>
                      <span>Hide</span>
                    </>
                  ) : (
                    <>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                      <span>Show</span>
                    </>
                  )}
                </button>
              </div>

              {/* FORGOT PASSWORD */}
              <div className="forgot-password-link-wrap">
                <button
                  type="button"
                  className="forgot-password-link"
                  disabled={loginLoading}
                  onClick={() => {
                    setLoginOpen(false);
                    navigate("/forgot-password");
                  }}
                >
                  Forgot Password?
                </button>
              </div>

              <div className="demo-login-section">
                <div className="demo-login-heading">Quick Demo Login</div>
                <p className="demo-login-note">Choose a panel to autofill the demo account and sign in.</p>
                <div className="demo-login-actions">
                  <button
                    type="button"
                    className="demo-login-button"
                    onClick={() => useDemoLogin("Patient")}
                    disabled={loginLoading}
                  >
                    Patient Demo
                  </button>
                  <button
                    type="button"
                    className="demo-login-button"
                    onClick={() => useDemoLogin("Doctor")}
                    disabled={loginLoading}
                  >
                    Doctor Demo
                  </button>
                  <button
                    type="button"
                    className="demo-login-button"
                    onClick={() => useDemoLogin("Admin")}
                    disabled={loginLoading}
                  >
                    Admin Demo
                  </button>
                </div>
                <p className="demo-login-disclaimer">Demo accounts are for viewing sample project data only.</p>
              </div>

              <button
                type="submit"
                className="hospital-login-button"
                disabled={loginLoading}
              >
                {loginLoading ? (
                  <>
                    <span className="home-login-spinner" aria-hidden="true"></span>
                    Logging in...
                  </>
                ) : (
                  `Login as ${loginRole}`
                )}
              </button>

              {loginLoading && (
                <div className="home-login-loading-status" role="status" aria-live="polite">
                  {loginLoadingMessage}
                </div>
              )}
            </form>

            {errorMessage && (
              <div className="login-error">⚠️ {errorMessage}</div>
            )}

            <div className="login-or">
              <span>or</span>
            </div>

            <div className="register-text">
              <span>New to AI Smart Hospital?</span>
              <button
                type="button"
                onClick={openRegister}
              >
                Create an account
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================
          REGISTER MODAL
      ===================================================== */}
      {registerOpen && (
        <div
          className="login-overlay"
          onClick={() => setRegisterOpen(false)}
        >
          <div
            className="register-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-login"
              onClick={() => setRegisterOpen(false)}
              aria-label="Close registration"
            >
              ×
            </button>

            <div className="register-top">
              <div className="register-logo">
                <img
                  src={`${import.meta.env.BASE_URL}github-logo.jpeg`}
                  alt="AI Smart Hospital"
                />
              </div>
              <h1>Create Account</h1>
              <p>Join AI Smart Hospital</p>
            </div>

            <form
              
onSubmit={async (e) => {
  e.preventDefault();

  const form = e.currentTarget;

  setRegisterError("");
  setRegisterSuccess("");

  const formData = new FormData(form);

  const fullName = String(formData.get("fullName") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const mobile = String(formData.get("mobile") || "").trim();
  const dob = String(formData.get("dob") || "");
  const gender = String(formData.get("gender") || "");
  const bloodGroup = String(formData.get("bloodGroup") || "").trim();
  const address = String(formData.get("address") || "").trim();

  const isDoctor = registerRole === "Doctor";

  // -------------------------------------------------
  // BASIC VALIDATION
  // -------------------------------------------------

  if (!fullName || !email || !mobile || !dob || !gender || !address) {
    setRegisterError("Please fill in all required fields.");
    return;
  }

  if (registerRole === "Patient" && !bloodGroup) {
    setRegisterError("Please select your blood group.");
    return;
  }

  if (!/^[A-Za-z ]{2,50}$/.test(fullName)) {
    setRegisterError("Please enter a valid full name using letters only.");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setRegisterError("Please enter a valid email address.");
    return;
  }

  if (!/^[6-9][0-9]{9}$/.test(mobile)) {
    setRegisterError("Mobile number must be exactly 10 digits and start with 6-9.");
    return;
  }

  // -------------------------------------------------
  // DATE OF BIRTH AND AGE VALIDATION
  // -------------------------------------------------

  const [year, month, day] = dob.split("-").map(Number);

  const birthDate = new Date(year, month - 1, day);
  const today = new Date();

  if (
    birthDate.getFullYear() !== year ||
    birthDate.getMonth() !== month - 1 ||
    birthDate.getDate() !== day
  ) {
    setRegisterError("Please enter a valid date of birth.");
    return;
  }

  if (dob > [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-")) {
    setRegisterError("Date of birth cannot be in the future.");
    return;
  }

  let calculatedDoctorAge =
    today.getFullYear() - year;

  if (
    today.getMonth() + 1 < month ||
    (
      today.getMonth() + 1 === month &&
      today.getDate() < day
    )
  ) {
    calculatedDoctorAge--;
  }

  if (isDoctor && calculatedDoctorAge < 18) {
    setRegisterError("Doctors must be at least 18 years old.");
    return;
  }

  if (calculatedDoctorAge > 120) {
    setRegisterError("Please enter a valid date of birth.");
    return;
  }

  if (!gender) {
    setRegisterError("Please select your gender.");
    return;
  }

  // -------------------------------------------------
  // DOCTOR DETAILS VALIDATION
  // -------------------------------------------------

  const specialization = String(
    formData.get("specialization") || ""
  ).trim();

  const qualification = String(
    formData.get("qualification") || ""
  ).trim();

  const medicalRegistrationNo = String(
    formData.get("medicalRegistrationNo") || ""
  ).trim();

  const hospitalAssociation = String(
    formData.get("hospitalAssociation") || ""
  ).trim();

  if (isDoctor) {
    if (
      !specialization ||
      !qualification ||
      !medicalRegistrationNo ||
      !hospitalAssociation
    ) {
      setRegisterError("Please complete all professional details.");
      return;
    }
  }

  // -------------------------------------------------
  // PASSWORD VALIDATION
  // -------------------------------------------------

  const strongPassword =
    registerPassword.length >= 8 &&
    /[A-Z]/.test(registerPassword) &&
    /[a-z]/.test(registerPassword) &&
    /\d/.test(registerPassword) &&
    /[^A-Za-z0-9]/.test(registerPassword);

  if (!strongPassword) {
    setRegisterError(
      "Password must be 8+ characters and include uppercase, lowercase, number and special character."
    );
    return;
  }

  if (registerPassword !== confirmPassword) {
    setRegisterError("Passwords do not match.");
    return;
  }

  // -------------------------------------------------
  // API REQUEST
  // -------------------------------------------------

  try {
    const response = await fetch(
      isDoctor
        ? `${API_URL}/auth/register-doctor`
        : `${API_URL}/auth/register`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(
          isDoctor
            ? {
                fullName,
                email,
                password: registerPassword,
                mobile,
                dob,
                gender,
                specialization,
                qualification,
                medicalRegistrationNo,
                hospitalAssociation,
                address,
              }
            : {
                fullName,
                email,
                password: registerPassword,
                mobile,
                dob,
                gender,
                bloodGroup,
                address,
              }
        ),
      }
    );

    // -------------------------------------------------
    // SAFE RESPONSE PARSING
    // Supports both JSON and plain-text responses.
    // -------------------------------------------------

    const responseText = await response.text();

    let data = null;

    if (responseText) {
      try {
        data = JSON.parse(responseText);
      } catch {
        data = responseText;
      }
    }

    // -------------------------------------------------
    // HANDLE API ERRORS
    // -------------------------------------------------

    if (!response.ok) {
      const errorMessage =
        typeof data === "string"
          ? data
          : data?.message ||
            data?.error ||
            "Registration failed. Please try again.";

      throw new Error(errorMessage);
    }

    // -------------------------------------------------
    // SUCCESS
    // -------------------------------------------------

    if (isDoctor) {
      setRegisterSuccess(
        "Doctor application submitted successfully. Please wait for Admin approval."
      );
    } else {
      setRegisterSuccess(
        "Account created successfully. Please login."
      );
    }

    form.reset();

    setRegisterPassword("");
    setConfirmPassword("");
    setCalculatedAge("");
    setRegisterRole("Patient");

    setTimeout(() => {
      openLogin(isDoctor ? "Doctor" : "Patient");
    }, 2000);

  } catch (error) {
    console.error("Registration error:", error);

    setRegisterError(
      error.message || "Something went wrong. Please try again."
    );
  }
}}
>

              <div className="register-field">
                <label>Register As</label>

                <div className="register-role-selector">
                  <button
                    type="button"
                    className={registerRole === "Patient" ? "active" : ""}
                    onClick={() => setRegisterRole("Patient")}
                  >
                    Patient
                  </button>

                  <button
                    type="button"
                    className={registerRole === "Doctor" ? "active" : ""}
                    onClick={() => setRegisterRole("Doctor")}
                  >
                    Doctor
                  </button>
                </div>
              </div>
              
              <div className="register-field">
                      <label>Full Name</label>
                      <div className="register-input-wrap">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <circle cx="12" cy="7" r="3" />
                          <path d="M5 21c.5-4 3-6 7-6s6.5 2 7 6" />
                        </svg>

                        <input
                          type="text"
                          name="fullName"
                          placeholder="Enter your full name"
                          maxLength="50"
                          autoComplete="name"
                          required
                        />
                      </div>
                    </div>


                    <div className="register-field">
                      <label>Email</label>
                      <div className="register-input-wrap">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <rect x="3" y="5" width="18" height="14" rx="2" />
                          <path d="m3 7 9 6 9-6" />
                        </svg>

                        <input
                          type="email"
                          name="email"
                          placeholder="example@gmail.com"
                          autoComplete="email"
                          required
                        />
                      </div>
                    </div>


                    <div className="register-field">
                      <label>Mobile Number</label>

                      <div className="mobile-input">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <rect x="7" y="2" width="10" height="20" rx="2" />
                          <path d="M10 5h4" />
                          <circle cx="12" cy="18" r="1" />
                        </svg>

                        <span>+91</span>

                        <input
                          type="tel"
                          name="mobile"
                          placeholder="10-digit mobile number"
                          inputMode="numeric"
                          maxLength="10"
                          pattern="[6-9][0-9]{9}"
                          title="Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9"
                          onInput={(e) => {
                            e.target.value = e.target.value
                              .replace(/\D/g, "")
                              .slice(0, 10);
                          }}
                          required
                        />
                      </div>
                    </div>


                    <div className="register-field">
                      <label>Date of Birth</label>

                      <div className="register-input-wrap">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <rect x="3" y="5" width="18" height="16" rx="2" />
                          <path d="M8 3v4M16 3v4M3 10h18" />
                        </svg>

                        <input
                          type="date"
                          name="dob"
                          max={new Date().toISOString().split("T")[0]}
                          onChange={(e) => {
                            const dob = e.target.value;

                            if (!dob) {
                              setCalculatedAge("");
                              return;
                            }

                            const birthDate = new Date(dob);
                            const today = new Date();

                            let age =
                              today.getFullYear() -
                              birthDate.getFullYear();

                            const monthDifference =
                              today.getMonth() -
                              birthDate.getMonth();

                            if (
                              monthDifference < 0 ||
                              (
                                monthDifference === 0 &&
                                today.getDate() < birthDate.getDate()
                              )
                            ) {
                              age--;
                            }

                            setCalculatedAge(
                              age >= 0 ? age : ""
                            );
                          }}
                          required
                        />
                      </div>
                    </div>


                    <div className="register-field">
                      <label>Age</label>

                      <div className="register-input-wrap">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <circle cx="12" cy="7" r="3" />
                          <path d="M5 21c.5-4 3-6 7-6s6.5 2 7 6" />
                        </svg>

                        <input
                          type="text"
                          value={
                            calculatedAge
                              ? `${calculatedAge} years`
                              : "Calculated from DOB"
                          }
                          readOnly
                        />
                      </div>
                    </div>


                    <div className="register-field">
                      <label>Gender</label>

                      <div className="register-input-wrap">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <circle cx="12" cy="7" r="3" />
                          <path d="M5 21c.5-4 3-6 7-6s6.5 2 7 6" />
                        </svg>

                        <select name="gender" required>
                          <option value="">Select Gender</option>
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>


                    {registerRole === "Doctor" && (
                      <>
                        <div className="register-field">
                          <label>Specialization</label>
                          <div className="register-input-wrap">
                            <input
                              type="text"
                              name="specialization"
                              placeholder="e.g. Cardiology"
                              maxLength="100"
                              required
                            />
                          </div>
                        </div>

                        <div className="register-field">
                          <label>Qualification</label>
                          <div className="register-input-wrap">
                            <input
                              type="text"
                              name="qualification"
                              placeholder="e.g. MBBS, MD"
                              maxLength="100"
                              required
                            />
                          </div>
                        </div>

                        <div className="register-field">
                          <label>Medical Registration Number</label>
                          <div className="register-input-wrap">
                            <input
                              type="text"
                              name="medicalRegistrationNo"
                              placeholder="Enter medical registration number"
                              maxLength="100"
                              required
                            />
                          </div>
                        </div>

                        <div className="register-field">
                          <label>Hospital Association</label>
                          <div className="register-input-wrap">
                            <input
                              type="text"
                              name="hospitalAssociation"
                              placeholder="Enter hospital / organization"
                              maxLength="150"
                              required
                            />
                          </div>
                        </div>
                      </>
                    )}

                    {registerRole === "Patient" && (
                    <div className="register-field">
                      <label>Blood Group</label>

                      <div className="register-input-wrap">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M12 3s6 6.2 6 11a6 6 0 0 1-12 0c0-4.8 6-11 6-11Z" />
                          <path d="M9 15c.8 1.2 1.8 1.8 3 1.8" />
                        </svg>

                        <select name="bloodGroup" required>
                          <option value="">Select Blood Group</option>
                          <option value="A+">A+</option>
                          <option value="A-">A-</option>
                          <option value="B+">B+</option>
                          <option value="B-">B-</option>
                          <option value="AB+">AB+</option>
                          <option value="AB-">AB-</option>
                          <option value="O+">O+</option>
                          <option value="O-">O-</option>
                        </select>
                      </div>
                    </div>
                    )}


                    <div className="register-field">
                      <label>Address</label>

                      <div className="register-input-wrap">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                          <circle cx="12" cy="10" r="2.5" />
                        </svg>

                        <input
                          type="text"
                          name="address"
                          placeholder="Enter your residential address"
                          maxLength="200"
                          autoComplete="street-address"
                          required
                        />
                      </div>
                    </div>


                    <div className="register-field">
                      <label>Password</label>

                      <div className="login-password-wrap">
                        <input
                          type={
                            showRegisterPassword
                              ? "text"
                              : "password"
                          }
                          name="password"
                          value={registerPassword}
                          onChange={(e) =>
                            setRegisterPassword(e.target.value)
                          }
                          placeholder="Enter password"
                          autoComplete="new-password"
                          minLength="8"
                          pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}"
                          title="Password must be at least 8 characters and contain uppercase, lowercase, number, and special character"
                          required
                        />

                        <button
                            type="button"
                            className="show-password-btn"
                            onClick={() =>
                              setShowRegisterPassword((previous) => !previous)
                            }
                            aria-label={
                              showRegisterPassword
                                ? "Hide password"
                                : "Show password"
                            }
                          >
                            {showRegisterPassword ? (
                              <>
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                  <path d="M3 3l18 18" />
                                  <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                                  <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5 0 8.5 3.4 10 7-0.5 1.2-1.3 2.4-2.3 3.4" />
                                  <path d="M6.2 6.2C4.7 7.2 3.5 8.6 2 12c1.5 3.6 5 7 10 7 1 0 2-.2 2.9-.5" />
                                </svg>
                                <span>Hide</span>
                              </>
                            ) : (
                              <>
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                                  <circle cx="12" cy="12" r="3" />
                                </svg>
                                <span>Show</span>
                              </>
                            )}
                          </button>
                      </div>
                    </div>


                    <div className="register-field">
                      <label>Confirm Password</label>

                      <div className="login-password-wrap">
                        <input
                          type={
                            showConfirmPassword
                              ? "text"
                              : "password"
                          }
                          name="confirmPassword"
                          value={confirmPassword}
                          onChange={(e) =>
                            setConfirmPassword(e.target.value)
                          }
                          placeholder="Re-enter your password"
                          autoComplete="new-password"
                          minLength="8"
                          required
                        />

                        <button
                            type="button"
                            className="show-password-btn"
                            onClick={() =>
                              setShowConfirmPassword((previous) => !previous)
                            }
                            aria-label={
                              showConfirmPassword
                                ? "Hide password"
                                : "Show password"
                            }
                          >
                            {showConfirmPassword ? (
                              <>
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                  <path d="M3 3l18 18" />
                                  <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                                  <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5 0 8.5 3.4 10 7-0.5 1.2-1.3 2.4-2.3 3.4" />
                                  <path d="M6.2 6.2C4.7 7.2 3.5 8.6 2 12c1.5 3.6 5 7 10 7 1 0 2-.2 2.9-.5" />
                                </svg>
                                <span>Hide</span>
                              </>
                            ) : (
                              <>
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                                  <circle cx="12" cy="12" r="3" />
                                </svg>
                                <span>Show</span>
                              </>
                            )}
                          </button>
                      </div>
                    </div>


                    {registerError && (
                      <div className="register-error">
                        ⚠️ {registerError}
                      </div>
                    )}


                    {registerSuccess && (
                      <div className="login-success">
                        ✅ {registerSuccess}
                      </div>
                    )}


                    <button
                      type="submit"
                      className="register-submit"
                    >
                      Create Account
                    </button>

                    </form>


                    <div className="register-or">
                      <span>or</span>
                    </div>


                    <p className="already-account">
                      <span>Already have an account?</span>

                      <button
                        type="button"
                        onClick={() => {
                          setRegisterOpen(false);
                          openLogin("Patient");
                        }}
                      >
                        Login
                      </button>
                    </p>
            </div>
        </div>
      )}
    </div>
  );
}

export default Home;