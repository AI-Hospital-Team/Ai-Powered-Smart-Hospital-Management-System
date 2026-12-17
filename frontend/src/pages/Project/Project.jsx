
import { useEffect, useState } from "react";
import "../../components/Skeleton/Skeleton.css";
import "./Project.css";

function ProjectSkeleton() {
  return (
    <div
      className="project-page project-skeleton-page"
      aria-busy="true"
      aria-label="Loading project details"
    >
      <header className="project-page-header">
        <div className="project-skeleton-block project-skeleton-back" />
        <span className="project-skeleton-block project-skeleton-header-label" />
      </header>

      <main className="project-container">
        <section className="project-hero project-skeleton-hero">
          <div className="project-skeleton-block project-skeleton-badge" />
          <div className="project-skeleton-block project-skeleton-hero-title" />
          <div className="project-skeleton-block project-skeleton-hero-title second" />
          <div className="project-skeleton-block project-skeleton-hero-text" />
          <div className="project-skeleton-block project-skeleton-hero-text short" />
        </section>

        <section className="project-content project-skeleton-content">
          {/* 1. Project Overview */}
          <article className="project-card project-skeleton-card">
            <div className="project-skeleton-block project-skeleton-card-title" />
            <div className="project-skeleton-paragraph">
              <div className="project-skeleton-block project-skeleton-line" />
              <div className="project-skeleton-block project-skeleton-line" />
              <div className="project-skeleton-block project-skeleton-line medium" />
            </div>
          </article>

          {/* 2. Project Objectives */}
          <article className="project-card project-skeleton-card">
            <div className="project-skeleton-block project-skeleton-card-title" />
            <ul className="project-skeleton-objectives">
              {[1, 2, 3, 4, 5].map((item) => (
                <li key={item}>
                  <div
                    className={`project-skeleton-block project-skeleton-line objective objective-${item}`}
                  />
                </li>
              ))}
            </ul>
          </article>

          {/* 3. Technologies Used */}
          <article className="project-card project-skeleton-card">
            <div className="project-skeleton-block project-skeleton-card-title" />
            <div className="technology-list project-skeleton-technologies">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item) => (
                <span
                  className={`project-skeleton-block project-skeleton-tag tag-${item}`}
                  key={item}
                />
              ))}
            </div>
          </article>

          {/* 4. Theory & Documentation */}
          <article className="project-card project-skeleton-card">
            <div className="project-skeleton-block project-skeleton-card-title" />
            <div className="project-skeleton-paragraph">
              <div className="project-skeleton-block project-skeleton-line" />
              <div className="project-skeleton-block project-skeleton-line" />
              <div className="project-skeleton-block project-skeleton-line medium" />
            </div>
            <div className="document-buttons project-skeleton-document-buttons">
              <div className="project-skeleton-block project-skeleton-button" />
              <div className="project-skeleton-block project-skeleton-button" />
              <div className="project-skeleton-block project-skeleton-button" />
            </div>
          </article>

          {/* 5. Future Scope */}
          <article className="project-card project-skeleton-card">
            <div className="project-skeleton-block project-skeleton-card-title" />
            <div className="project-skeleton-paragraph">
              <div className="project-skeleton-block project-skeleton-line" />
              <div className="project-skeleton-block project-skeleton-line" />
              <div className="project-skeleton-block project-skeleton-line short" />
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}

function Project() {
  const [viewDocument, setViewDocument] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <ProjectSkeleton />;
  }

  return (
    <div className="project-page">
      {/* Header */}
      <header className="project-page-header">
        <a href="/" className="project-back">
          ← AI Smart Hospital
        </a>

        <span>Our Project</span>
      </header>

      <main className="project-container">
        {/* Hero */}
        <section className="project-hero">
          <span className="project-badge">
            ✨ OUR PROJECT
          </span>

          <h1>
            AI Smart Hospital
            <span> Management System</span>
          </h1>

          <p>
            A modern healthcare management system designed
            to connect patients, doctors and hospital services
            through smart digital technology.
          </p>
        </section>

        {/* Project Content */}
        <section className="project-content">
          {/* Project Overview */}
          <div className="project-card">
            <h2>Project Overview</h2>

            <p>
              Our project focuses on developing a smart hospital
              management platform that helps organize healthcare
              services and provides a better digital experience
              for patients, doctors and hospital staff.
            </p>
          </div>

          {/* Objectives */}
          <div className="project-card">
            <h2>Project Objectives</h2>

            <ul>
              <li>Improve hospital management and organization.</li>
              <li>Provide convenient digital healthcare services.</li>
              <li>Manage appointments and medical records.</li>
              <li>Connect patients with healthcare professionals.</li>
              <li>Improve the accessibility of digital healthcare services.</li>
            </ul>
          </div>

          {/* Technologies */}
          <div className="project-card">
            <h2>Technologies Used</h2>

            <div className="technology-list">
              <span>React</span>
              <span>Java</span>
              <span>Spring Boot</span>
              <span>MySQL</span>
              <span>Git</span>
              <span>GitHub</span>
              <span>REST API</span>
              <span>Vite</span>
            </div>
          </div>

          {/* Documentation */}
          <div className="project-card">
            <h2>Theory & Documentation</h2>

            <p>
              This section contains our project theory,
              documentation, research work, system design,
              objectives and other academic materials.
            </p>

            <div className="document-buttons">
              <div className="project-document-group">
                <span className="project-document-title">
                  📄 Project Report
                </span>

                <div className="project-document-actions">
                  <button
                    type="button"
                    className="project-document-link"
                    onClick={() => setViewDocument("report")}
                  >
                    View
                  </button>

                  <a
                    className="project-document-link"
                    href="/documents/AI-Smart-Hospital-Project-Report.pdf"
                    download="AI-Smart-Hospital-Project-Report.pdf"
                  >
                    Download
                  </a>
                </div>
              </div>

              <div className="project-document-group">
                <span className="project-document-title">
                  📊 Project Presentation
                </span>

                <div className="project-document-actions">
                  <button
                    type="button"
                    className="project-document-link"
                    onClick={() => setViewDocument("presentation")}
                  >
                    View
                  </button>

                  <a
                    className="project-document-link"
                    href="/documents/AI-Smart-Hospital-Project-Presentation.pptx"
                    download="AI-Smart-Hospital-Project-Presentation.pptx"
                  >
                    Download PPTX
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Future Scope */}
          <div className="project-card">
            <h2>Future Scope</h2>

            <p>
              The system can be further enhanced with improved
              analytics, online payment integration, video
              consultations, mobile application support and
              additional digital healthcare services.
            </p>
          </div>
        </section>
      </main>

      {/* Document Viewer */}
      {viewDocument && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={
            viewDocument === "report"
              ? "Project Report viewer"
              : "Project Presentation viewer"
          }
          onClick={() => setViewDocument(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99999,
            background: "rgba(0, 0, 0, 0.82)",
            display: "flex",
            flexDirection: "column",
            padding: "16px",
          }}
        >
          <div
            onClick={(event) => event.stopPropagation()}
            style={{
              width: "min(1100px, 100%)",
              height: "100%",
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              background: "#ffffff",
              borderRadius: "14px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                minHeight: "56px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                padding: "8px 16px",
                color: "#123746",
                borderBottom: "1px solid #dce7eb",
              }}
            >
              <strong>
                {viewDocument === "report"
                  ? "Project Report"
                  : "Project Presentation"}
              </strong>

              <button
                type="button"
                onClick={() => setViewDocument(null)}
                aria-label="Close document viewer"
                style={{
                  border: 0,
                  borderRadius: "8px",
                  padding: "8px 14px",
                  cursor: "pointer",
                  background: "#eaf4f6",
                  color: "#123746",
                  fontWeight: 700,
                }}
              >
                ✕ Close
              </button>
            </div>

            <iframe
              title={
                viewDocument === "report"
                  ? "Project Report PDF"
                  : "Project Presentation PDF"
              }
              src={
                viewDocument === "report"
                  ? "/documents/AI-Smart-Hospital-Project-Report.pdf"
                  : "/documents/AI-Smart-Hospital-Project-Presentation.pdf"
              }
              style={{
                flex: 1,
                width: "100%",
                minHeight: 0,
                border: 0,
                background: "#ffffff",
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default Project;
