import { useEffect, useState } from "react";

import {
  getContacts,
  deleteContact,
} from "../services/contact.service";

import ContactTable from "../components/ContactTable";

function AdminLogin({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const correctUsername = import.meta.env.VITE_ADMIN_USERNAME || "admin";
    const correctPassword = import.meta.env.VITE_ADMIN_PASSWORD || "admin";

    if (username === correctUsername && password === correctPassword) {
      onLogin();
    } else {
      setError("Invalid username or password.");
    }
  };

  return (
    <div className="contact-card admin-login-card">
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <span style={{ fontSize: "40px" }}>🔐</span>
      </div>
      <h2 style={{ textAlign: "center", marginBottom: "5px" }}>Admin Login</h2>
      <p style={{ textAlign: "center", color: "#666", fontSize: "14px", marginBottom: "24px" }}>
        Enter your credentials to access the dashboard.
      </p>

      {error && <div className="alert alert-error" style={{ marginBottom: "20px" }}>{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            placeholder="admin"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <div style={{ position: "relative" }}>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ paddingRight: "50px" }}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute",
                right: "15px",
                top: "50%",
                transform: "translateY(-50%)",
                background: "none",
                border: "none",
                fontSize: "18px",
                padding: "4px",
                cursor: "pointer"
              }}
            >
              👁️
            </button>
          </div>
        </div>

        <button className="submit-btn" type="submit" style={{ background: "var(--blue)" }}>
          Sign In →
        </button>
      </form>
    </div>
  );
}

function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    sessionStorage.getItem("adminAuth") === "true"
  );

  const [contacts, setContacts] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");

  const fetchContacts = async () => {
    try {
      setLoading(true);

      const response = await getContacts();

      setContacts(response.data);

      setError("");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchContacts();
    }
  }, [isAuthenticated]);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Delete this contact?"
    );

    if (!confirmed) return;

    try {
      await deleteContact(id);

      setContacts((prev) =>
        prev.filter(
          (contact) => contact._id !== id
        )
      );
    } catch (error) {
      alert(error.message);
    }
  };

  const handleLogin = () => {
    setIsAuthenticated(true);
    sessionStorage.setItem("adminAuth", "true");
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem("adminAuth");
  };

  const totalCount = contacts.length;
  const withImageCount = contacts.filter((c) => c.image).length;

  const filteredContacts = contacts.filter((contact) => {
    const matchesSearch =
      contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.message.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter =
      filterType === "all" || (filterType === "image" && contact.image);

    return matchesSearch && matchesFilter;
  });

  if (!isAuthenticated) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  if (loading) {
    return (
      <div className="contact-card">
        <h2>Loading contacts...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="contact-card">
        <div className="alert alert-error">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="contact-card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
        <h2 style={{ margin: 0 }}>Admin Dashboard</h2>
        <button 
          className="delete-btn" 
          onClick={handleLogout}
          style={{ 
            padding: "10px 18px", 
            fontSize: "14px", 
            boxShadow: "4px 4px 0 #111",
            margin: 0,
            cursor: "pointer"
          }}
        >
          Logout
        </button>
      </div>

      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <div className="admin-stat-number stat-number-blue">{totalCount}</div>
          <div className="admin-stat-label">Total Submissions</div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-number stat-number-yellow">{withImageCount}</div>
          <div className="admin-stat-label">With Attachments</div>
        </div>
      </div>

      <div className="admin-controls-panel">
        <div className="search-input-wrapper">
          <svg
            className="search-icon-svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input
            type="text"
            placeholder="Search name, email, message..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <button
          className={`filter-badge-btn ${filterType === "all" ? "active" : ""}`}
          onClick={() => setFilterType("all")}
        >
          All Submissions
        </button>

        <button
          className={`filter-badge-btn ${filterType === "image" ? "active" : ""}`}
          onClick={() => setFilterType("image")}
        >
          With Images
        </button>
      </div>

      <ContactTable
        contacts={filteredContacts}
        onDelete={handleDelete}
      />

    </div>
  );
}

export default Admin;