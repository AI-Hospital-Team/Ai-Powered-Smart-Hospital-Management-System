
import { useEffect, useMemo, useState } from "react";
import {
  Users,
  Search,
  RefreshCw,
  Phone,
  Mail,
  Droplets,
  CalendarDays,
  VenusAndMars,
  X,
  ArrowRight,
  Trash2,
} from "lucide-react";

import ConfirmModal from "../../../components/ConfirmModal";
import SkeletonPatients from "../../../components/Skeleton/SkeletonPatients";
import API_URL from "../../../config/api";
import "./Patients.css";

const API_BASE_URL = API_URL;

function Patients() {
  const [patientToDelete, setPatientToDelete] = useState(null);
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  // ==========================================
  // LOAD PATIENTS
  // ==========================================

  const loadPatients = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_BASE_URL}/patients`);

      if (!response.ok) {
        throw new Error(
          `Failed to fetch patients. Status: ${response.status}`
        );
      }

      const data = await response.json();

      setPatients(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Patients error:", err);
      setError(
        err.message || "Unable to load patients. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPatients();
  }, []);

  // ==========================================
  // OPEN DEACTIVATION CONFIRMATION
  // ==========================================

  const handleDeletePatient = (patient) => {
    if (!patient || patient.patientId == null) {
      setError("Unable to identify this patient. Please refresh.");
      return;
    }

    if (patient.accountStatus === "INACTIVE") {
      setError("This patient's account is already inactive.");
      return;
    }

    setError("");
    setPatientToDelete(patient);
  };

  // ==========================================
  // DEACTIVATE PATIENT ACCOUNT
  // ==========================================

  const confirmDeletePatient = async () => {
    const patient = patientToDelete;
    const patientId = patient?.patientId;

    if (patientId == null || deletingId !== null) {
      return;
    }

    try {
      setDeletingId(patientId);
      setError("");

      const response = await fetch(
        `${API_BASE_URL}/patients/${patientId}/deactivate`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        const message = await response.text();

        throw new Error(
          message ||
            `Unable to deactivate account. Status: ${response.status}`
        );
      }

      // Update the patient card without deleting the patient record.
      setPatients((previous) =>
        previous.map((item) =>
          item.patientId === patientId
            ? { ...item, accountStatus: "INACTIVE" }
            : item
        )
      );

      // Update the details modal if it is open.
      setSelectedPatient((previous) =>
        previous?.patientId === patientId
          ? { ...previous, accountStatus: "INACTIVE" }
          : previous
      );

      setPatientToDelete(null);
    } catch (err) {
      console.error("Deactivate patient error:", err);

      setError(
        err.message || "Unable to deactivate patient. Please try again."
      );

      setPatientToDelete(null);
    } finally {
      // Always reset the loading state.
      setDeletingId(null);
    }
  };

  // ==========================================
  // FILTER PATIENTS
  // ==========================================

  const filteredPatients = useMemo(() => {
    if (!searchTerm.trim()) {
      return patients;
    }

    const search = searchTerm.toLowerCase();

    return patients.filter((patient) =>
      [
        patient.name,
        patient.email,
        patient.phone,
        patient.gender,
        patient.bloodGroup,
        patient.patientId,
      ]
        .map((value) => String(value ?? "").toLowerCase())
        .some((value) => value.includes(search))
    );
  }, [patients, searchTerm]);

  // ==========================================
  // HELPERS
  // ==========================================

  const getInitial = (name) =>
    name?.trim()?.charAt(0)?.toUpperCase() || "P";

  const formatDate = (date) => {
    if (!date) return "-";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="admin-patients-page">
        <SkeletonPatients />
      </div>
    );
  }

  // ==========================================
  // PAGE
  // ==========================================

  return (
    <div className="admin-patients-page">

      {/* PAGE HEADER */}

      <div className="patients-page-header">
        <div className="patients-page-title">
          <div className="patients-title-icon">
            <Users size={27} />
          </div>

          <div>
            <div className="patients-section-label">
              Patient Management
            </div>

            <h1>Patients</h1>

            <p>
              View and manage all registered hospital patients.
            </p>
          </div>
        </div>

        <button
          className="patients-refresh-button"
          onClick={loadPatients}
          disabled={loading}
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {/* ERROR */}

      {error && (
        <div className="patients-error">
          <div>
            <strong>Patient operation failed</strong>
            <p>{error}</p>
          </div>

          <button onClick={loadPatients}>
            Try Again
          </button>
        </div>
      )}

      {/* SUMMARY */}

      <div className="patients-summary-card">
        <div className="patients-summary-icon">
          <Users size={24} />
        </div>

        <div>
          <span>Total Registered Patients</span>
          <strong>{patients.length}</strong>

          <small>
            {filteredPatients.length} patients currently displayed
          </small>
        </div>
      </div>

      {/* SEARCH */}

      <div className="patients-toolbar">
        <div className="patients-toolbar-heading">
          <h2>Patient Directory</h2>
          <p>Search and view patient information.</p>
        </div>

        <div className="patients-search">
          <Search size={17} />

          <input
            type="text"
            placeholder="Search patients..."
            value={searchTerm}
            onChange={(event) =>
              setSearchTerm(event.target.value)
            }
          />

          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm("")}
              className="patients-clear-search"
            >
              <X size={15} />
            </button>
          )}
        </div>
      </div>

      {/* EMPTY STATES */}

      {patients.length === 0 ? (
        <div className="patients-empty">
          <div className="patients-empty-icon">
            <Users size={36} />
          </div>

          <h3>No Patients Found</h3>

          <p>
            There are no registered patients in the hospital system yet.
          </p>

          <button onClick={loadPatients}>
            <RefreshCw size={15} />
            Refresh
          </button>
        </div>
      ) : filteredPatients.length === 0 ? (
        <div className="patients-empty">
          <div className="patients-empty-icon">
            <Search size={34} />
          </div>

          <h3>No Matching Patients</h3>

          <p>
            Try searching with a different name, email, phone or patient ID.
          </p>

          <button onClick={() => setSearchTerm("")}>
            Clear Search
          </button>
        </div>
      ) : (

        /* PATIENT GRID */

        <div className="patients-grid">
          {filteredPatients.map((patient, index) => {
            const isDeleting =
              deletingId === patient.patientId;

            const isInactive =
              patient.accountStatus === "INACTIVE";

            return (
              <div
                className="admin-patient-card"
                key={patient.patientId ?? index}
                style={{
                  animationDelay: `${index * 0.05}s`,
                }}
              >

                {/* CARD HEADER */}

                <div className="patient-card-top">
                  <div className="patient-avatar">
                    {getInitial(patient.name)}
                  </div>

                  <div className="patient-card-name">
                    <h3>
                      {patient.name ||
                        `Patient #${patient.patientId}`}
                    </h3>

                    <span>
                      Patient ID: #{patient.patientId ?? "-"}
                    </span>
                  </div>

                  <span
                    style={{
                      padding: "6px 10px",
                      borderRadius: "20px",
                      fontSize: "11px",
                      fontWeight: "700",
                      background: isInactive
                        ? "#fee2e2"
                        : "#dcfce7",
                      color: isInactive
                        ? "#b91c1c"
                        : "#15803d",
                    }}
                  >
                    {patient.accountStatus || "UNKNOWN"}
                  </span>
                </div>

                {/* PATIENT INFORMATION */}

                <div className="patient-info-grid">

                  <div className="patient-info-item">
                    <VenusAndMars size={15} />

                    <div>
                      <small>Gender</small>
                      <strong>{patient.gender || "-"}</strong>
                    </div>
                  </div>

                  <div className="patient-info-item">
                    <CalendarDays size={15} />

                    <div>
                      <small>Age</small>
                      <strong>
                        {patient.age
                          ? `${patient.age} years`
                          : "-"}
                      </strong>
                    </div>
                  </div>

                  <div className="patient-info-item">
                    <Droplets size={15} />

                    <div>
                      <small>Blood Group</small>
                      <strong>{patient.bloodGroup || "-"}</strong>
                    </div>
                  </div>

                  <div className="patient-info-item">
                    <Phone size={15} />

                    <div>
                      <small>Phone</small>
                      <strong>{patient.phone || "-"}</strong>
                    </div>
                  </div>

                </div>

                {/* EMAIL */}

                <div className="patient-email">
                  <Mail size={14} />

                  <span>
                    {patient.email || "No email available"}
                  </span>
                </div>

                {/* ACTIONS */}

                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    marginTop: "12px",
                  }}
                >
                  <button
                    className="patient-view-button"
                    onClick={() => setSelectedPatient(patient)}
                    disabled={isDeleting}
                    style={{ flex: 1 }}
                  >
                    View Patient
                    <ArrowRight size={15} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDeletePatient(patient)}
                    disabled={isDeleting || isInactive}
                    title={
                      isInactive
                        ? "Account already inactive"
                        : "Deactivate patient account"
                    }
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "6px",
                      border: "none",
                      borderRadius: "10px",
                      padding: "0 14px",
                      background:
                        isDeleting || isInactive
                          ? "#9ca3af"
                          : "#dc2626",
                      color: "#ffffff",
                      fontWeight: "700",
                      cursor:
                        isDeleting || isInactive
                          ? "not-allowed"
                          : "pointer",
                      opacity:
                        isDeleting || isInactive ? 0.7 : 1,
                    }}
                  >
                    <Trash2 size={16} />

                    <span>
                      {isDeleting
                        ? "Deactivating..."
                        : isInactive
                          ? "Inactive"
                          : "Deactivate"}
                    </span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* PATIENT DETAILS MODAL */}

      {selectedPatient && (
        <div
          className="patient-modal-overlay"
          onClick={() => setSelectedPatient(null)}
        >
          <div
            className="patient-modal"
            onClick={(event) => event.stopPropagation()}
          >

            <div className="patient-modal-header">
              <div className="patient-modal-title">
                <div className="patient-modal-avatar">
                  {getInitial(selectedPatient.name)}
                </div>

                <div>
                  <h2>{selectedPatient.name || "Patient"}</h2>

                  <p>
                    Patient ID: #{selectedPatient.patientId ?? "-"}
                  </p>
                </div>
              </div>

              <button
                className="patient-modal-close"
                onClick={() => setSelectedPatient(null)}
              >
                <X size={19} />
              </button>
            </div>

            <div className="patient-modal-content">
              <div className="patient-detail-section">
                <h3>Personal Information</h3>

                <div className="patient-detail-grid">

                  <div>
                    <small>Full Name</small>
                    <strong>{selectedPatient.name || "-"}</strong>
                  </div>

                  <div>
                    <small>Email</small>
                    <strong>{selectedPatient.email || "-"}</strong>
                  </div>

                  <div>
                    <small>Phone</small>
                    <strong>{selectedPatient.phone || "-"}</strong>
                  </div>

                  <div>
                    <small>Gender</small>
                    <strong>{selectedPatient.gender || "-"}</strong>
                  </div>

                  <div>
                    <small>Age</small>
                    <strong>
                      {selectedPatient.age
                        ? `${selectedPatient.age} years`
                        : "-"}
                    </strong>
                  </div>

                  <div>
                    <small>Blood Group</small>
                    <strong>{selectedPatient.bloodGroup || "-"}</strong>
                  </div>

                  <div>
                    <small>Date of Birth</small>
                    <strong>
                      {formatDate(selectedPatient.dateOfBirth)}
                    </strong>
                  </div>

                  <div>
                    <small>Patient ID</small>
                    <strong>
                      #{selectedPatient.patientId ?? "-"}
                    </strong>
                  </div>

                  <div>
                    <small>Account Status</small>
                    <strong>
                      {selectedPatient.accountStatus || "UNKNOWN"}
                    </strong>
                  </div>

                </div>
              </div>

              <div className="patient-address">
                <small>Address</small>

                <p>
                  {selectedPatient.address ||
                    "No address available."}
                </p>
              </div>
            </div>

            <div className="patient-modal-footer">
              <button
                onClick={() => setSelectedPatient(null)}
              >
                Close
              </button>

              <button
                type="button"
                onClick={() => handleDeletePatient(selectedPatient)}
                disabled={
                  deletingId === selectedPatient.patientId ||
                  selectedPatient.accountStatus === "INACTIVE"
                }
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "7px",
                  border: "none",
                  borderRadius: "8px",
                  padding: "10px 16px",
                  background:
                    selectedPatient.accountStatus === "INACTIVE"
                      ? "#9ca3af"
                      : "#dc2626",
                  color: "#ffffff",
                  fontWeight: "700",
                  cursor: "pointer",
                }}
              >
                <Trash2 size={16} />

                {selectedPatient.accountStatus === "INACTIVE"
                  ? "Account Inactive"
                  : "Deactivate Account"}
              </button>
            </div>

          </div>
        </div>
      )}

      {/* CONFIRMATION MODAL */}

      <ConfirmModal
        isOpen={!!patientToDelete}
        variant="danger"
        title="Deactivate Patient Account?"
        message={
          patientToDelete
            ? `Deactivate the login account for ${patientToDelete.name}?`
            : ""
        }
        warning="The patient record and medical history will be preserved. The patient will no longer be able to log in."
        confirmText="Deactivate Account"
        cancelText="Cancel"
        onConfirm={confirmDeletePatient}
        onCancel={() => {
          if (deletingId === null) {
            setPatientToDelete(null);
          }
        }}
        loading={deletingId !== null}
      />

    </div>
  );
}

export default Patients;
