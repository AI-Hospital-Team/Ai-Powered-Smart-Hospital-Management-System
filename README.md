# AI-Powered Smart Hospital Management System

<p align="center">
  <strong>A Full-Stack Healthcare Management Platform with AI Integration</strong>
</p>

<p align="center">
  <a href="https://ai-powered-smart-hospital-managemen.vercel.app/">
    <img src="https://img.shields.io/badge/Frontend-Live_Demo-087F6E?style=for-the-badge&logo=vercel&logoColor=white" alt="Frontend Live Demo">
  </a>
  <a href="https://ai-smart-hospital-backend-oyuo.onrender.com">
    <img src="https://img.shields.io/badge/Backend-Server-6546A5?style=for-the-badge&logo=springboot&logoColor=white" alt="Backend Server">
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React">
  <img src="https://img.shields.io/badge/Java-Backend-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white" alt="Java">
  <img src="https://img.shields.io/badge/Spring_Boot-Framework-6DB33F?style=for-the-badge&logo=springboot&logoColor=white" alt="Spring Boot">
  <img src="https://img.shields.io/badge/MySQL-Database-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL">
  <img src="https://img.shields.io/badge/Ollama-AI_Integration-111111?style=for-the-badge&logo=ollama&logoColor=white" alt="Ollama">
</p>

---

## About the Project

The **AI-Powered Smart Hospital Management System** is a full-stack web application designed to simplify and organize hospital operations through a centralized digital platform.

The system connects administrators, doctors, and patients through dedicated dashboards. It helps manage patient information, doctor details, appointments, medical records, prescriptions, and billing.

It also integrates an AI Health Assistant powered by **Ollama and Llama 3.2**, providing users with general health-related information and symptom guidance.

The main goal is to make hospital management more organized, accessible, and efficient.

## Key Features

- **Role-Based Dashboards:** Separate interfaces for Admin, Doctor, and Patient.
- **Patient Management:** Maintain and access patient information.
- **Doctor Management:** Manage doctor profiles and related information.
- **Appointment Management:** Book, view, reschedule, cancel, and manage appointments.
- **Medical Records:** Access and manage patient medical information.
- **Prescription Management:** Create and manage patient prescriptions.
- **Billing Management:** Handle patient billing information.
- **Notifications:** Support appointment-related notifications and reminders.
- **AI Health Assistant:** Get general health information through an AI-powered conversational assistant.
- **Centralized Database:** Store and manage application data using MySQL.

## Three Dedicated Dashboards

### 1. Admin Dashboard

The Admin Dashboard provides centralized control over hospital operations.

- Manage doctor and patient information.
- Monitor hospital activities.
- Manage appointment operations.
- Review doctor-related requests and information.
- Oversee system management activities.

### 2. Doctor Dashboard

The Doctor Dashboard helps doctors manage their patients and daily activities.

- View and manage appointments.
- Access patient information.
- Review medical records.
- Create and manage prescriptions.
- Manage appointment-related activities.

### 3. Patient Dashboard

The Patient Dashboard gives patients access to their healthcare information.

- Manage personal profile information.
- Book and view appointments.
- Reschedule or cancel appointments.
- Access available medical records.
- View prescriptions and billing information.
- Interact with the AI Health Assistant.

## AI Health Assistant

The project integrates an AI-powered Health Assistant using:

- **Ollama** – AI model runtime.
- **Llama 3.2** – Language model.

The assistant allows users to interact conversationally and receive general health-related information and symptom guidance.

**Important:** The AI Health Assistant is intended for informational purposes only. It does not replace professional medical advice, diagnosis, or treatment.

## Application Workflow

The application follows a role-based workflow:

```text
                    USER LOGIN
                        |
                        v
                ROLE IDENTIFICATION
                        |
          +-------------+-------------+
          |             |             |
          v             v             v
        ADMIN         DOCTOR        PATIENT
          |             |             |
          v             v             v
     Hospital       Appointments   Patient Services
     Management     & Records      & Appointments
          |             |             |
          +-------------+-------------+
                        |
                        v
                 FRONTEND SERVICES
                        |
                        v
                 SPRING BOOT APIs
                        |
              +---------+---------+
              |                   |
              v                   v
          MySQL Database      AI Assistant
                                  |
                                Ollama
                                  |
                               Llama 3.2
```

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, HTML, CSS, JavaScript |
| Backend | Java, Spring Boot, REST APIs |
| Database | MySQL |
| ORM | Spring Data JPA |
| Security | Spring Security |
| AI Integration | Ollama, Llama 3.2 |
| HTTP Client | Axios |
| Deployment | Vercel, Render |
| Build Tool | Maven |
| Version Control | Git, GitHub |

## Project Architecture

The project follows a frontend-backend architecture.

- **Frontend:** Handles the user interface, dashboards, navigation, and communication with backend APIs.
- **Backend:** Handles application logic, API requests, validation, security, and database operations.
- **Database:** MySQL stores application information and supports centralized data management.
- **AI Integration:** Ollama with Llama 3.2 provides conversational health-related assistance.

## Project Structure

```text
AI-Powered-Smart-Hospital-Management-System/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   │
│   └── package.json
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   │
│   └── pom.xml
│
└── README.md
```

*Note: This is a simplified view of the project structure. MySQL is used as the database and is not represented as a separate repository folder.*


| Component | Link |
|---|---|
| Frontend Application | [Open Live Application](https://ai-powered-smart-hospital-managemen.vercel.app/) |
| Backend Server | [Open Backend Server](https://ai-smart-hospital-backend-oyuo.onrender.com) |

## Team Members

- **Radheshyam Subhash Wayal**
- **Prathmesh Gavram Panmand**

## Project Status

**Ongoing Development**

The project is being developed and improved with the aim of providing a centralized hospital management experience with AI integration.

---

<p align="center">
  <strong>Smarter Management. Better Healthcare.</strong>
</p>
