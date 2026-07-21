import { useEffect, useState } from "react";
import { getMyDocuments } from "../../services/documentService";

function DocumentsPage() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = async () => {
    try {
      setLoading(true);

      const data = await getMyDocuments();

      setDocuments(data.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load documents."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">

      <h2 className="mb-4">My Documents</h2>

      {loading && (
        <div className="alert alert-info">
          Loading documents...
        </div>
      )}

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      {!loading && !error && documents.length === 0 && (
        <div className="alert alert-secondary">
          No documents found.
        </div>
      )}

      {!loading && !error && documents.length > 0 && (
        <div className="row">

          {documents.map((doc) => (

            <div
              className="col-md-6 mb-4"
              key={doc._id}
            >

              <div className="card shadow-sm h-100">

                <div className="card-body">

                  <h5 className="card-title">
                    {doc.title}
                  </h5>

                  <p className="card-text">
                    {doc.content}
                  </p>

                  <hr />

                  <small className="text-muted d-block">
                    Numeric ID: {doc.numericId}
                  </small>

                  <small className="text-muted d-block">
                    UUID: {doc.uuid}
                  </small>

                </div>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}

export default DocumentsPage;
