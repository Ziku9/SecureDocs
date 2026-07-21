import { useState } from "react";
import { getDocumentByUUID } from "../../../services/labService";

function GetUuidLab() {
  const [documentUUID, setDocumentUUID] = useState("");
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFetch = async () => {
    if (!documentUUID) {
      setResponse({
        success: false,
        message: "Please enter a Document UUID.",
      });
      return;
    }

    try {
      setLoading(true);

      const data = await getDocumentByUUID(documentUUID);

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
        <h2>GET UUID IDOR</h2>

        <span className="badge bg-warning text-dark">
          Medium
        </span>
      </div>

      <div className="card shadow">

        <div className="card-body">

          <h5>Description</h5>

          <p className="text-muted">
            Try to access another user's document using its UUID.
          </p>

          <hr />

          <h6>Target Endpoint</h6>

          <code>
            GET /api/documents/uuid/:uuid
          </code>

          <hr />

          <div className="mb-3">

            <label className="form-label">
              Document UUID
            </label>

            <input
              type="text"
              className="form-control"
              placeholder="Enter Document UUID"
              value={documentUUID}
              onChange={(e) => setDocumentUUID(e.target.value)}
            />

          </div>

          <button
            className="btn btn-warning"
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

export default GetUuidLab;
