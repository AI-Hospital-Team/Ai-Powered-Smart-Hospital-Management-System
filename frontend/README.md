# AI-Powered Smart Hospital Management System

<p align="center">
  <b>A Full-Stack Healthcare Management Platform with AI Integration</b>
</p>

<p align="center">
  <a href="https://ai-powered-smart-hospital-managemen.vercel.app/">
    <img src="https://img.shields.io/badge/🌐_LIVE_DEMO-Open_Application-087F6E?style=for-the-badge" alt="Live Demo">
  </a>
  <a href="https://ai-smart-hospital-backend-oyuo.onrender.com">
    <img src="https://img.shields.io/badge/⚙️_BACKEND-Backend_Server-6546A5?style=for-the-badge" alt="Backend Server">
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React">
  <img src="https://img.shields.io/badge/Java-Backend-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white" alt="Java">
  <img src="https://img.shields.io/badge/Spring_Boot-Framework-6DB33F?style=for-the-badge&logo=springboot" alt="Spring Boot">
  <img src="https://img.shields.io/badge/MySQL-Database-4479A1?style=for-the-badge&logo=mysql" alt="MySQL">
  <img src="https://img.shields.io/badge/Ollama-AI_Integration-111111?style=for-the-badge&logo=ollama" alt="Ollama">
</p>

---

## 1. About the Project

The **AI-Powered Smart Hospital Management System** is a full-stack web application designed to make hospital management more organized and accessible.

The platform brings together hospital operations, patient information, appointment management, and AI-based health assistance in one system.

It provides separate dashboards for Admins, Doctors, and Patients, helping each user access relevant features.

## 2. Purpose

The main purpose of this project is to:

- Digitize common hospital management activities.
- Organize patient and doctor information.
- Simplify appointment management.
- Provide centralized access to medical records.
- Explore AI integration in healthcare applications.
- Build a practical full-stack application using modern technologies.

## 3. Key Features

| Module | Description |
|---|---|
| Admin Dashboard | Manage hospital operations |
| Doctor Dashboard | Access appointments and patient information |
| Patient Dashboard | Access patient-related services |
| Patient Management | Manage patient information |
| Doctor Management | Manage doctor information |
| Appointments | Handle appointment scheduling |
| Medical Records | Manage medical information |
| Prescriptions | Manage prescriptions |
| Billing | Handle billing-related activities |
| AI Health Assistant | Get general AI-based health information |

## 4. Application Workflow

```text
             USER
               |
               v
       Login / Authentication
               |
               v
        Role Identification
               |
       ---------------------
       |         |         |
       v         v         v
     ADMIN     DOCTOR    PATIENT
       |         |         |
       v         v         v
   Management  Appointments  Patient
   Activities  & Records     Services
       |         |         |
       ---------------------
               |
               v
         Backend APIs
               |
               v
       Spring Boot Services
               |
          -------------
          |           |
          v           v
        MySQL      AI Assistant
                    |
                    v
               Ollama + Llama 3.2
```

## 5. System Architecture

The application follows a frontend-backend architecture.

- **Frontend:** Provides the user interface and dashboards.
- **Backend:** Handles application logic and REST API requests.
- **Database:** Stores and manages application data.
- **AI Integration:** Connects the health assistant with Ollama and Llama 3.2.

```text
React + Vite
     |
     | HTTP Requests
     v
Java + Spring Boot
     |
     |----------------|
     v                v
   MySQL         Ollama AI
                      |
                  Llama 3.2
```

## 6. Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend development server and build tool |
| HTML, CSS, JavaScript | User interface |
| Java | Backend programming |
| Spring Boot | Backend framework |
| REST APIs | Frontend-backend communication |
| MySQL | Database |
| Ollama | AI model integration |
| Llama 3.2 | Language model |
| Git & GitHub | Version control |
| Vercel | Frontend deployment |
| Render | Backend deployment |

## 7. Project Structure

```text
AI-Powered-Smart-Hospital-Management-System/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── ...
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   └── pom.xml
│
└── README.md
```

*This is a simplified overview of the frontend and backend organization.*

## 8. AI Health Assistant

The project integrates an AI Health Assistant using:

- **Ollama** – Runs the AI model.
- **Llama 3.2** – Generates conversational responses.

The assistant is intended to provide general health-related information and symptom guidance.

It is an informational feature, not a medical diagnostic or treatment system.

## 9. Team Members

Developed collaboratively by:

**Radheshyam Subhash Wayal**

**Prathmesh Gavram Panmand**

## 10. Project Status

<badge color="warning">Ongoing Development</badge>

The project is under active development. Features, integrations, and improvements are being worked on.

## 11. Future Scope

- Improve security and authentication.
- Enhance appointment management.
- Add more reporting features.
- Improve AI assistant capabilities.
- Expand testing and performance.

---

<p align="center">
  <b>Built with teamwork, technology, and a vision for smarter healthcare.</b>
</p>

<p align="center">
  <i>Smarter Management. Better Healthcare.</i>
</p>

## Disclaimer

The AI Health Assistant provides general informational guidance only. It does not replace professional medical advice, diagnosis, or treatment.