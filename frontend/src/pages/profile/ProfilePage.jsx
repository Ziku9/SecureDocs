import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import {
  FaUserCircle,
  FaEnvelope,
  FaHashtag,
  FaFingerprint,
  FaShieldAlt,
  FaCopy,
  FaCheck,
  FaUserShield
} from "react-icons/fa";

function ProfilePage() {
  const { user } = useAuth();
  const [copiedField, setCopiedField] = useState(null);

  const copyToClipboard = (text, fieldName) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => {
      setCopiedField(null);
    }, 2000);
  };

  return (
    <div className="container-fluid py-3">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h2 className="fw-bold mb-1">User Profile</h2>
          <p className="text-muted mb-0">
            Account information and vulnerability lab credentials
          </p>
        </div>
        <span className="badge bg-primary fs-6 px-3 py-2">
          {user?.role?.toUpperCase() || "USER"}
        </span>
      </div>

      <div className="row g-4">
        {/* User Card */}
        <div className="col-lg-5">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body text-center p-4">
              <div className="mb-3 d-inline-block position-relative">
                <div
                  className="rounded-circle bg-gradient text-white d-flex align-items-center justify-content-center mx-auto shadow"
                  style={{
                    width: "90px",
                    height: "90px",
                    fontSize: "2.5rem",
                    background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
                  }}
                >
                  {user?.username ? user.username.charAt(0).toUpperCase() : <FaUserCircle />}
                </div>
              </div>

              <h4 className="fw-bold mb-1">{user?.username || "Guest User"}</h4>
              <p className="text-muted mb-3 d-flex align-items-center justify-content-center gap-2">
                <FaEnvelope className="text-primary" />
                <span>{user?.email || "N/A"}</span>
              </p>

              <hr />

              <div className="text-start">
                <div className="mb-3">
                  <label className="form-label text-muted small fw-semibold">ACCOUNT ROLE</label>
                  <div className="d-flex align-items-center gap-2">
                    <FaUserShield className="text-success fs-5" />
                    <span className="fw-bold text-dark">{user?.role || "standard user"}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Security Credentials Card for IDOR Labs */}
        <div className="col-lg-7">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-header bg-white py-3 border-bottom">
              <div className="d-flex align-items-center gap-2">
                <FaShieldAlt className="text-primary fs-5" />
                <h5 className="mb-0 fw-bold">IDOR Lab Identifiers</h5>
              </div>
            </div>

            <div className="card-body p-4">
              <div className="alert alert-info d-flex align-items-center gap-3 mb-4">
                <FaShieldAlt className="fs-3 flex-shrink-0" />
                <div>
                  <strong>Testing Tip:</strong> Use your Numeric ID or UUID in the Security Labs to test unauthorized object reference controls across accounts.
                </div>
              </div>

              {/* Numeric ID */}
              <div className="mb-4">
                <label className="form-label text-muted small fw-bold">
                  NUMERIC OWNER ID (Numeric IDOR)
                </label>
                <div className="input-group">
                  <span className="input-group-text bg-light">
                    <FaHashtag className="text-success" />
                  </span>
                  <input
                    type="text"
                    className="form-control font-monospace bg-light"
                    value={user?.numericId ?? "N/A"}
                    readOnly
                  />
                  <button
                    className="btn btn-outline-secondary d-flex align-items-center gap-1"
                    onClick={() => copyToClipboard(user?.numericId, "numericId")}
                  >
                    {copiedField === "numericId" ? (
                      <>
                        <FaCheck className="text-success" /> Copied
                      </>
                    ) : (
                      <>
                        <FaCopy /> Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* UUID */}
              <div>
                <label className="form-label text-muted small fw-bold">
                  USER UUID (UUID IDOR)
                </label>
                <div className="input-group">
                  <span className="input-group-text bg-light">
                    <FaFingerprint className="text-warning" />
                  </span>
                  <input
                    type="text"
                    className="form-control font-monospace bg-light"
                    value={user?.uuid ?? "N/A"}
                    readOnly
                  />
                  <button
                    className="btn btn-outline-secondary d-flex align-items-center gap-1"
                    onClick={() => copyToClipboard(user?.uuid, "uuid")}
                  >
                    {copiedField === "uuid" ? (
                      <>
                        <FaCheck className="text-success" /> Copied
                      </>
                    ) : (
                      <>
                        <FaCopy /> Copy
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
