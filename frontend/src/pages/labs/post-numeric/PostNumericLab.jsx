import { useState } from "react";
import { createDocumentWithOwnerId } from "../../../services/labService";

function PostNumericLab() {
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    ownerId: "",
  });

  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCreate = async () => {
    if (!formData.title || !formData.content || !formData.ownerId) {
      setResponse({
        success: false,
        message: "All fields are required.",
      });
      return;
    }

    try {
      setLoading(true);

      const data = await createDocumentWithOwnerId({
        title: formData.title,
        content: formData.content,
        ownerId: Number(formData.ownerId),
      });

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
        <h2>POST Numeric IDOR</h2>

        <span className="badge bg-warning text-dark">
          Medium
        </span>
      </div>

      <div className="card shadow">

        <div className="card-body">

          <h5>Description</h5>

          <p className="text-muted">
            Create a document by supplying another user's numeric owner ID.
          </p>

          <hr />

          <h6>Target Endpoint</h6>

          <code>
            POST /api/documents/owner
          </code>

          <hr />

          <div className="mb-3">
            <label className="form-label">
              Title
            </label>

            <input
              type="text"
              className="form-control"
              name="title"
              value={formData.title}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Content
            </label>

            <textarea
              className="form-control"
              rows="5"
              name="content"
              value={formData.content}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Owner Numeric ID
            </label>

            <input
              type="number"
              className="form-control"
              name="ownerId"
              value={formData.ownerId}
              onChange={handleChange}
            />
          </div>

          <button
            className="btn btn-warning"
            onClick={handleCreate}
            disabled={loading}
          >
            {loading ? "Creating..." : "Create Document"}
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

export default PostNumericLab;
