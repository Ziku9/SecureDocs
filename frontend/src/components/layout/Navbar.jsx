import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { FaBars, FaShieldAlt, FaSignOutAlt } from "react-icons/fa";

function Navbar({ onToggleSidebar, sidebarOpen = false }) {
  const navigate = useNavigate();
  const { isAuthenticated, logout, user } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand navbar-dark app-navbar px-3">
      <div className="container-fluid gap-3">
        <div className="d-flex align-items-center gap-2 gap-md-3 min-w-0">
          {onToggleSidebar && (
            <button
              className="btn btn-outline-light btn-sm sidebar-toggle"
              type="button"
              onClick={onToggleSidebar}
              aria-label="Toggle sidebar"
              aria-expanded={sidebarOpen}
            >
              <FaBars />
            </button>
          )}

          <Link className="navbar-brand d-flex align-items-center gap-2 fw-bold m-0" to={isAuthenticated ? "/dashboard" : "/"}>
            <FaShieldAlt className="text-primary" />
            <span>SecureDocs</span>
          </Link>
        </div>

        <div className="navbar-actions ms-auto d-flex align-items-center flex-row gap-2 gap-sm-3">
          {!isAuthenticated ? (
            <>
              <Link className="nav-link text-light" to="/login">
                Login
              </Link>
              <Link className="btn btn-primary btn-sm px-3" to="/register">
                Register
              </Link>
            </>
          ) : (
            <>
              {user?.username && <span className="navbar-user">{user.username}</span>}
              <button
                className="btn btn-outline-danger btn-sm d-flex align-items-center gap-2"
                type="button"
                onClick={handleLogout}
              >
                <FaSignOutAlt />
                <span className="logout-text">Logout</span>
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
