import { useEffect, useState } from "react";
import { getMyDocuments, createDocument } from "../../services/documentService";
import {
  FaPlus,
  FaSearch,
  FaFileAlt,
  FaHashtag,
  FaFingerprint,
  FaCopy,
  FaCheck,
  FaCalendarAlt,
  FaExclamationCircle
} from "react-icons/fa";

function DocumentsPage() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  // Create Modal State
  const [showModal, setShowModal] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [creating, setCreating] = useState(false);
  const [modalError, setModalError] = useState("");

  // Copy Feedback State
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getMyDocuments();
      setDocuments(data.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load documents. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCreateDocument = async (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) {
      setModalError("Both Title and Content are required.");
      return;
    }

    try {
      setCreating(true);
      setModalError("");
      await createDocument({
        title: newTitle,
        content: newContent,
      });

      setNewTitle("");
      setNewContent("");
      setShowModal(false);
      loadDocuments();
    } catch (err) {
      setModalError(
        err.response?.data?.message || "Failed to create document."
      );
    } finally {
      setCreating(false);
    }
  };

  const copyToClipboard = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedId(key);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  const filteredDocuments = documents.filter(
    (doc) =>
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="container-fluid py-3">
      {/* Header Bar */}
      <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1">My Documents</h2>
          <p className="text-muted mb-0">
            View, manage, and create your secure system documents
          </p>
        </div>

        <button
          className="btn btn-primary d-flex align-items-center justify-content-center gap-2 px-4 py-2 fw-semibold shadow-sm"
          onClick={() => setShowModal(true)}
        >
          <FaPlus /> New Document
        </button>
      </div>

      {/* Search Bar */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body p-3">
          <div className="input-group">
            <span className="input-group-text bg-white border-end-0 text-muted">
              <FaSearch />
            </span>
            <input
              type="text"
              className="form-control border-start-0 ps-0"
              placeholder="Search documents by title or content..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Loading & Error Indicators */}
      {loading && (
        <div className="alert alert-info d-flex align-items-center gap-2">
          <div className="spinner-border spinner-border-sm" role="status"></div>
          <span>Loading documents...</span>
        </div>
      )}

      {error && (
        <div className="alert alert-danger d-flex align-items-center gap-2">
          <FaExclamationCircle />
          <span>{error}</span>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && filteredDocuments.length === 0 && (
        <div className="card shadow-sm border-0 text-center py-5">
          <div className="card-body">
            <FaFileAlt className="text-muted display-4 mb-3" />
            <h5 className="fw-bold">No Documents Found</h5>
            <p className="text-muted mb-4">
              {searchQuery
                ? "No documents match your search criteria."
                : "You haven't created any documents yet."}
            </p>
            {!searchQuery && (
              <button
                className="btn btn-outline-primary"
                onClick={() => setShowModal(true)}
              >
                Create Your First Document
              </button>
            )}
          </div>
        </div>
      )}

      {/* Document Grid */}
      {!loading && !error && filteredDocuments.length > 0 && (
        <div className="row g-4">
          {filteredDocuments.map((doc) => (
            <div className="col-lg-6" key={doc._id}>
              <div className="card shadow-sm border-0 h-100 position-relative">
                <div className="card-body d-flex flex-column p-4">
                  <div className="d-flex align-items-start justify-content-between gap-2 mb-3">
                    <h5 className="fw-bold text-dark mb-0">{doc.title}</h5>
                    <span className="badge bg-light text-secondary border">
                      Doc #{doc.numericId}
                    </span>
                  </div>

                  <p className="text-secondary flex-grow-1 mb-4" style={{ whiteSpace: "pre-wrap" }}>
                    {doc.content}
                  </p>

                  <hr className="text-muted opacity-25 mt-auto" />

                  {/* ID & UUID Details for IDOR Testing */}
                  <div className="bg-light p-3 rounded-3">
                    <div className="d-flex align-items-center justify-content-between mb-2">
                      <small className="text-muted d-flex align-items-center gap-2 font-monospace">
                        <FaHashtag className="text-success" />
                        <span>ID: <strong>{doc.numericId}</strong></span>
                      </small>
                      <button
                        className="btn btn-link btn-sm text-decoration-none p-0 text-muted"
                        onClick={() => copyToClipboard(doc.numericId, `id-${doc._id}`)}
                        title="Copy Numeric ID"
                      >
                        {copiedId === `id-${doc._id}` ? (
                          <FaCheck className="text-success" />
                        ) : (
                          <FaCopy />
                        )}
                      </button>
                    </div>

                    <div className="d-flex align-items-center justify-content-between">
                      <small className="text-muted d-flex align-items-center gap-2 font-monospace text-truncate me-2">
                        <FaFingerprint className="text-warning flex-shrink-0" />
                        <span className="text-truncate">UUID: {doc.uuid}</span>
                      </small>
                      <button
                        className="btn btn-link btn-sm text-decoration-none p-0 text-muted flex-shrink-0"
                        onClick={() => copyToClipboard(doc.uuid, `uuid-${doc._id}`)}
                        title="Copy UUID"
                      >
                        {copiedId === `uuid-${doc._id}` ? (
                          <FaCheck className="text-success" />
                        ) : (
                          <FaCopy />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Document Modal */}
      {showModal && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg">
              <div className="modal-header border-bottom py-3">
                <h5 className="modal-title fw-bold">Create New Document</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>

              <form onSubmit={handleCreateDocument}>
                <div className="modal-body p-4">
                  {modalError && (
                    <div className="alert alert-danger mb-3">{modalError}</div>
                  )}

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Title</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. Confidential Q3 Report"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Content</label>
                    <textarea
                      className="form-control"
                      rows="4"
                      placeholder="Enter document text..."
                      value={newContent}
                      onChange={(e) => setNewContent(e.target.value)}
                      required
                    ></textarea>
                  </div>
                </div>

                <div className="modal-footer border-top py-3">
                  <button
                    type="button"
                    className="btn btn-light"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary px-4"
                    disabled={creating}
                  >
                    {creating ? "Saving..." : "Create Document"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DocumentsPage;
