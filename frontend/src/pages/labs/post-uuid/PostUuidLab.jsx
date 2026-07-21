import { useState } from "react";
import { createDocumentWithOwnerUuid } from "../../../services/labService";

function PostUuidLab() {
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    ownerUuid: "",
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
    if (!formData.title || !formData.content || !formData.ownerUuid) {
      setResponse({
        success: false,
        message: "All fields are required.",
      });
      return;
    }

    try {
      setLoading(true);

      const data = await createDocumentWithOwnerUuid({
        title: formData.title,
        content: formData.content,
        ownerUuid: formData.ownerUuid,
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
        <h2>POST UUID IDOR</h2>

        <span className="badge bg-danger">
          High
        </span>
      </div>

      <div className="card shadow">
        <div className="card-body">

          <h5>Description</h5>

          <p className="text-muted">
            Create a document by supplying another user's UUID.
          </p>

          <hr />

          <h6>Target Endpoint</h6>

          <code>
            POST /api/documents/owner-uuid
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
              Owner UUID
            </label>

            <input
              type="text"
              className="form-control"
              name="ownerUuid"
              placeholder="e.g. e4ba7d51-e98f-4e01-975a-2cc9ecf3445c"
              value={formData.ownerUuid}
              onChange={handleChange}
            />
          </div>

          <button
            className="btn btn-danger"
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

export default PostUuidLab;
