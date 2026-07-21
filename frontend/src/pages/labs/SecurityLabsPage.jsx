import { Link } from "react-router-dom";

function SecurityLabsPage() {
  const labs = [
    {
      title: "GET Numeric IDOR",
      difficulty: "Easy",
      badge: "success",
      description:
        "Access another user's document using a numeric document ID.",
      path: "/labs/get-numeric",
    },
    {
      title: "GET UUID IDOR",
      difficulty: "Medium",
      badge: "warning",
      description:
        "Access another user's document using a UUID identifier.",
      path: "/labs/get-uuid",
    },
    {
      title: "POST Numeric IDOR",
      difficulty: "Medium",
      badge: "warning",
      description:
        "Modify document ownership by supplying another user's numeric ID.",
      path: "/labs/post-numeric",
    },
    {
      title: "POST UUID IDOR",
      difficulty: "Hard",
      badge: "danger",
      description:
        "Modify document ownership by supplying another user's UUID.",
      path: "/labs/post-uuid",
    },
  ];

  return (
    <div className="container py-5">

      <div className="text-center mb-5">
        <h1 className="fw-bold">Security Labs</h1>

        <p className="text-muted">
          Practice vulnerable endpoints in a safe training environment.
        </p>
      </div>

      <div className="row">

        {labs.map((lab, index) => (

          <div className="col-lg-6 mb-4" key={index}>

            <div className="card shadow h-100">

              <div className="card-body d-flex flex-column">

                <div className="d-flex justify-content-between align-items-center mb-3">

                  <h5 className="mb-0">
                    {lab.title}
                  </h5>

                  <span className={`badge bg-${lab.badge}`}>
                    {lab.difficulty}
                  </span>

                </div>

                <p className="text-muted flex-grow-1">
                  {lab.description}
                </p>

                <Link
                  to={lab.path}
                  className="btn btn-primary mt-auto"
                >
                  Start Lab
                </Link>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default SecurityLabsPage;
