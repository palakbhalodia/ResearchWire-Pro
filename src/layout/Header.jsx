import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { logoutUser, getUser } from "../utils/auth";
import "../styles/header.css";

const Header = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  const user = getUser();

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="header">
      <h1 className="header-title">ResearchWire Pro</h1>

      <div className="user-section" ref={dropdownRef}>
        <div
          className="user-avatar"
          onClick={() => setOpen(!open)}
        >
          {user?.email?.charAt(0).toUpperCase() || "U"}
        </div>

        {open && (
          <div className="dropdown">
            <p className="user-email">{user?.email}</p>

            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;
