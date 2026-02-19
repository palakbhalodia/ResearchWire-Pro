import { NavLink } from "react-router-dom";
import { useState } from "react";
import "../styles/sidebar.css";

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-header">
        {!collapsed && <h2>PatentAI</h2>}
        <button
          className="collapse-btn"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? "→" : "←"}
        </button>
      </div>

      <nav>
        <NavLink to="/" end>
          Dashboard
        </NavLink>

        <NavLink to="/search">
          Search
        </NavLink>

        <NavLink to="/projects">
          Projects
        </NavLink>

        <NavLink to="/history">
          History
        </NavLink>

        <NavLink to="/profile">
          Profile
        </NavLink>
      </nav>
    </div>
  );
};

export default Sidebar;
