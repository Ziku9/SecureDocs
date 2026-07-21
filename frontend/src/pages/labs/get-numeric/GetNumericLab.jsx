import { useState } from "react";
import { getDocumentById } from "../../../services/labService";

function GetNumericLab() {
  const [documentId, setDocumentId] = useState("");
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFetch = async () => {
    if (!documentId) {
      setResponse({
        success: false,
        message: "Please enter a Document ID.",
      });
      return;
    }

    try {
      setLoading(true);

      const data = await getDocumentById(documentId);

      setResponse(data);
    } catch (error) {
      setResponse(
        error.response?.data || {
          success: false,
          message: "Something went wrong.",
        }
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">

      <div className="mb-4">
        <h2>GET Numeric IDOR</h2>

        <span className="badge bg-success">
          Easy
        </span>
      </div>

      <div className="card shadow">

        <div className="card-body">

          <h5>Description</h5>

          <p className="text-muted">
            Try to access another user's document by supplying a numeric
            document ID.
          </p>

          <hr />

          <h6>Target Endpoint</h6>

          <code>
            GET /api/documents/id/:id
          </code>

          <hr />

          <div className="mb-3">

            <label className="form-label">
              Document ID
            </label>

            <input
              type="number"
              className="form-control"
              placeholder="Enter Document ID"
              value={documentId}
              onChange={(e) => setDocumentId(e.target.value)}
            />

          </div>

          <button
            className="btn btn-primary"
            onClick={handleFetch}
            disabled={loading}
          >
            {loading ? "Fetching..." : "Fetch Document"}
          </button>

          <hr />

          <h5>Response</h5>

          <pre className="bg-light p-3 rounded border">
{response
  ? JSON.stringify(response, null, 2)
  : "No response yet."}
          </pre>

        </div>

      </div>

    </div>
  );
}

export default GetNumericLab;
