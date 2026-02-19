import { useState } from "react";
import "../styles/header.css";

const Header = () => {
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    alert("Logged out successfully!");
    // Later you can clear auth here
  };

  return (
    <div className="header">
      <h1 className="header-title">ResearchWire Pro</h1>

      <div className="user-section">
        <div
          className="user-avatar"
          onClick={() => setOpen(!open)}
        >
          U
        </div>

        {open && (
          <div className="dropdown">
            <p className="user-name">User Account</p>
            <button onClick={handleLogout}>Logout</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;
