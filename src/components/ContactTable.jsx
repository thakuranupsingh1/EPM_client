import { useState } from "react";

function ContactTable({
  contacts,
  onDelete,
}) {
  const [expandedId, setExpandedId] = useState(null);

  if (contacts.length === 0) {
    return (
      <div className="empty-state">
        <h3>No Contacts Found</h3>

        <p>
          No users have submitted the contact
          form yet.
        </p>
      </div>
    );
  }

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="table-wrapper">

      <table className="contact-table">

        <thead>

          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Subject</th>
            <th>Date</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody>

          {contacts.map((contact) => (
            <tr key={contact._id} style={{ borderBottom: "none" }}>
              <td colSpan="5" style={{ padding: 0, border: "none" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <tbody>
                    <tr 
                      onClick={() => toggleExpand(contact._id)}
                      style={{ cursor: "pointer" }}
                    >
                      <td style={{ width: "20%", border: "2px solid #111" }}>{contact.name}</td>
                      <td style={{ width: "25%", border: "2px solid #111" }}>{contact.email}</td>
                      <td style={{ width: "25%", border: "2px solid #111" }}>{contact.subject}</td>
                      <td style={{ width: "15%", border: "2px solid #111" }}>
                        {new Date(contact.createdAt).toLocaleDateString()}
                      </td>
                      <td style={{ width: "15%", border: "2px solid #111" }} onClick={(e) => e.stopPropagation()}>
                        <button
                          className="nav-btn"
                          style={{
                            padding: "6px 12px",
                            fontSize: "13px",
                            marginRight: "10px",
                            boxShadow: "3px 3px 0 #111",
                            borderWidth: "2px",
                            cursor: "pointer"
                          }}
                          onClick={() => toggleExpand(contact._id)}
                        >
                          {expandedId === contact._id ? "Hide" : "View"}
                        </button>
                        <button
                          className="delete-btn"
                          style={{
                            padding: "6px 12px",
                            fontSize: "13px",
                            boxShadow: "3px 3px 0 #111",
                            borderWidth: "2px",
                            cursor: "pointer"
                          }}
                          onClick={() => onDelete(contact._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                    {expandedId === contact._id && (
                      <tr>
                        <td colSpan="5" className="expanded-detail-box" style={{ padding: "20px", border: "2px solid #111" }}>
                          <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                            <div>
                              <strong style={{ fontSize: "14px", display: "block", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.5px" }}>Message Content:</strong>
                              <p style={{ whiteSpace: "pre-wrap", color: "#222", lineHeight: "1.7", background: "white", padding: "16px", border: "3px solid #111", boxShadow: "4px 4px 0 #111" }}>
                                {contact.message}
                              </p>
                            </div>
                            {contact.image && (
                              <div>
                                <strong style={{ fontSize: "14px", display: "block", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.5px" }}>Attached Image:</strong>
                                <div style={{ marginTop: "10px" }}>
                                  <a href={contact.image} target="_blank" rel="noopener noreferrer" className="attached-image-link">
                                    <img
                                      src={contact.image}
                                      alt="Attachment preview"
                                      style={{
                                        maxWidth: "100%",
                                        maxHeight: "350px",
                                        border: "3px solid #111",
                                        boxShadow: "6px 6px 0 #111"
                                      }}
                                    />
                                  </a>
                                </div>
                              </div>
                            )}
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default ContactTable;