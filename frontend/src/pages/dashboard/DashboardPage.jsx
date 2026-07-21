import { Link } from "react-router-dom";

function DashboardPage() {
  return (
    <div className="container mt-4">

      <div className="mb-4">
        <h2>Dashboard</h2>

        <p className="text-muted">
          Welcome to SecureDocs Dashboard.
        </p>
      </div>

      <div className="row">

        <div className="col-md-4 mb-4">

          <div className="card shadow-sm h-100">

            <div className="card-body d-flex flex-column">

              <h5 className="card-title">
                My Documents
              </h5>

              <p className="card-text">
                View and manage your secure documents.
              </p>

              <Link
                to="/documents"
                className="btn btn-primary mt-auto"
              >
                Open Documents
              </Link>

            </div>

          </div>

        </div>

        <div className="col-md-4 mb-4">

          <div className="card shadow-sm h-100">

            <div className="card-body d-flex flex-column">

              <h5 className="card-title">
                Profile
              </h5>

              <p className="card-text">
                Manage your account information.
              </p>

              <Link
                to="/profile"
                className="btn btn-success mt-auto"
              >
                View Profile
              </Link>

            </div>

          </div>

        </div>

        <div className="col-md-4 mb-4">

          <div className="card shadow-sm h-100">

            <div className="card-body d-flex flex-column">

              <h5 className="card-title">
                Security Labs
              </h5>

              <p className="card-text">
                Practice intentionally vulnerable IDOR labs.
              </p>

              <Link
                to="/labs"
                className="btn btn-warning mt-auto"
              >
                Open Security Labs
              </Link>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default DashboardPage;
