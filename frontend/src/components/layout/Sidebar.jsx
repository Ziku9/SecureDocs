import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  FaChevronDown,
  FaChevronRight,
  FaFileAlt,
  FaFingerprint,
  FaFlask,
  FaHashtag,
  FaPlusCircle,
  FaShieldAlt,
  FaTachometerAlt,
  FaUser,
} from "react-icons/fa";

function Sidebar({ isOpen, onNavigate }) {
  const { user } = useAuth();
  const [labsOpen, setLabsOpen] = useState(true);

  const getInitials = (name) => {
    if (!name) return "U";
    return name.charAt(0).toUpperCase();
  };

  const mainLinks = [
    { to: "/dashboard", label: "Dashboard", icon: FaTachometerAlt },
    { to: "/documents", label: "Documents", icon: FaFileAlt },
    { to: "/profile", label: "Profile", icon: FaUser },
  ];

  const labLinks = [
    { to: "/labs/get-numeric", label: "GET Numeric", icon: FaHashtag, tone: "success" },
    { to: "/labs/get-uuid", label: "GET UUID", icon: FaFingerprint, tone: "warning" },
    { to: "/labs/post-numeric", label: "POST Numeric", icon: FaPlusCircle, tone: "warning" },
    { to: "/labs/post-uuid", label: "POST UUID", icon: FaFingerprint, tone: "danger" },
  ];

  return (
    <aside className={`sidebar ${isOpen ? "open" : "collapsed"}`} aria-label="Primary navigation">
      <div className="sidebar-brand">
        <span className="brand-mark" aria-hidden="true">
          <FaShieldAlt />
        </span>
        <span className="brand-text">SecureDocs</span>
      </div>

      <nav className="sidebar-nav">
        <ul className="nav-list">
          {mainLinks.map(({ to, label, icon: Icon, end }) => (
            <li className="nav-item" key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `nav-link-custom ${isActive ? "active" : ""}`
                }
                end={end}
                onClick={onNavigate}
              >
                <Icon className="nav-icon" />
                <span className="nav-text">{label}</span>
              </NavLink>
            </li>
          ))}

          <li className="nav-divider" aria-hidden="true" />
          <li className="nav-section-title">Security Labs</li>

          <li className="nav-item">
            <button
              className="nav-link-custom nav-dropdown-toggle"
              type="button"
              aria-expanded={labsOpen}
              onClick={() => setLabsOpen((current) => !current)}
            >
              <FaFlask className="nav-icon text-warning" />
              <span className="nav-text flex-grow-1">IDOR Labs</span>
              {labsOpen ? (
                <FaChevronDown className="dropdown-arrow" />
              ) : (
                <FaChevronRight className="dropdown-arrow" />
              )}
            </button>

            {labsOpen && (
              <ul className="sub-nav-list">
                {labLinks.map(({ to, label, icon: Icon, tone }) => (
                  <li className="sub-nav-item" key={to}>
                    <NavLink
                      to={to}
                      className={({ isActive }) =>
                        `sub-nav-link ${isActive ? "active" : ""}`
                      }
                      onClick={onNavigate}
                    >
                      <Icon className={`sub-nav-icon text-${tone}`} />
                      <span className="nav-text">{label}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            )}
          </li>
        </ul>
      </nav>

      {user && (
        <div className="sidebar-footer">
          <div className="user-badge">
            <div className="user-avatar" aria-hidden="true">
              {getInitials(user.username)}
            </div>
            <div className="user-info">
              <span className="user-name">{user.username}</span>
              <span className="user-role">{user.role || "User"}</span>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}

export default Sidebar;

