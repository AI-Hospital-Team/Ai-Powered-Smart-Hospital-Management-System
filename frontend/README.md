# AI-Powered Smart Hospital Management System

<p align="center">
  **A Centralized Hospital Management Platform with AI Assistance**
</p>

<p align="center">
  <a href="https://ai-powered-smart-hospital-managemen.vercel.app/">
    <img src="https://img.shields.io/badge/FRONTEND-Live_Demo-087F6E?style=for-the-badge&logo=vercel&logoColor=white" alt="Frontend Live Demo">
  </a>
  <a href="https://ai-smart-hospital-backend-oyuo.onrender.com">
    <img src="https://img.shields.io/badge/BACKEND-Server-6546A5?style=for-the-badge&logo=springboot&logoColor=white" alt="Backend Server">
  </a>
</p>

---

## Overview

A full-stack web application developed to simplify hospital operations by bringing patient management, doctor management, appointments, medical records, and AI assistance into one platform.

The system provides dedicated dashboards for three types of users: Admin, Doctor, and Patient.

## Core Modules

| Module | Functionality |
|---|---|
| Admin | Hospital and user management |
| Doctor | Appointments and patient records |
| Patient | Profile and appointment management |
| Medical Records | Patient health information |
| Prescriptions | Prescription management |
| Billing | Billing-related operations |
| AI Assistant | General health information using AI |

## Application Flow

```text
             ADMIN / DOCTOR / PATIENT
                       |
                       v
                React Frontend
                       |
                       v
                REST API Requests
                       |
                       v
               Spring Boot Backend
                    /       \
                   v         v
                MySQL     AI Assistant
                              |
                              v
                       Ollama + Llama 3.2
```

## Project Architecture

- **Frontend:** React.js and Vite for the user interface.
- **Backend:** Java and Spring Boot for application logic and REST APIs.
- **Database:** MySQL for storing application data.
- **AI Integration:** Ollama with Llama 3.2 for general health-related responses.

## AI Health Assistant

An integrated AI assistant that provides general health information and symptom-related guidance using the Llama 3.2 model.

*It is an informational tool, not a substitute for professional medical advice or diagnosis.*

## Team

**Radheshyam Subhash Wayal**  
**Prathmesh Gavram Panmand**

## Project Status

**Currently in Development**

---

<p align="center">
  **Smarter Hospital Management Through Technology.**
</p>