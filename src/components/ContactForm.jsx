import { useState } from "react";
import { submitContact } from "../services/contact.service";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
  image: "",
};

function ContactForm() {
  const [formData, setFormData] = useState(initialForm);

  const [errors, setErrors] = useState([]);

  const [serverMessage, setServerMessage] = useState("");

  const [success, setSuccess] = useState(false);

  const [loading, setLoading] = useState(false);

  const [fileName, setFileName] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Remove error of current field while typing
    setErrors((prev) => prev.filter((error) => error.field !== name));

    setServerMessage("");
  };

  const getFieldError = (fieldName) => {
    return errors.find((error) => error.field === fieldName)?.message;
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("File size exceeds 5MB limit.");
        return;
      }
      setFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({
          ...prev,
          image: reader.result, // base64 string
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveFile = () => {
    setFileName("");
    setFormData((prev) => ({
      ...prev,
      image: "",
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setErrors([]);
    setSuccess(false);
    setServerMessage("");

    try {
      const response = await submitContact(formData);

      setSuccess(true);

      setServerMessage(response.message);

      setFormData(initialForm);
      setFileName("");
    } catch (error) {
      if (error.errors) {
        setErrors(error.errors);
      }

      setServerMessage(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-card">
      <h2>Send us a Message</h2>

      <p className="form-description">
        Fill out the form below and we'll get back to you as soon as possible.
      </p>

      {serverMessage && (
        <div className={`alert ${success ? "alert-success" : "alert-error"}`}>
          {serverMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="name">Full Name</label>

          <input
            id="name"
            type="text"
            name="name"
            placeholder="John Doe"
            value={formData.name}
            onChange={handleChange}
          />

          {getFieldError("name") && (
            <small className="error-text">{getFieldError("name")}</small>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>

          <input
            id="email"
            type="email"
            name="email"
            placeholder="john@example.com"
            value={formData.email}
            onChange={handleChange}
          />

          {getFieldError("email") && (
            <small className="error-text">{getFieldError("email")}</small>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="subject">Subject</label>

          <input
            id="subject"
            type="text"
            name="subject"
            placeholder="Need assistance"
            value={formData.subject}
            onChange={handleChange}
          />

          {getFieldError("subject") && (
            <small className="error-text">{getFieldError("subject")}</small>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="message">Message</label>

          <textarea
            id="message"
            name="message"
            rows="6"
            placeholder="Write your message..."
            value={formData.message}
            onChange={handleChange}
          />

          {getFieldError("message") && (
            <small className="error-text">{getFieldError("message")}</small>
          )}
        </div>

        <div className="file-upload-wrapper">
          <label>Attach Image <span style={{ fontWeight: "normal", color: "#666" }}>(optional)</span></label>
          
          {!formData.image ? (
            <div className="file-upload-dropzone">
              <span className="file-upload-icon">📎</span>
              <div className="file-upload-text">Click to upload an image</div>
              <div className="file-upload-info">JPEG, PNG, WebP, GIF — max 5MB</div>
              <input 
                type="file" 
                accept="image/*" 
                onChange={handleFileChange} 
              />
            </div>
          ) : (
            <div className="file-preview-container">
              <img 
                src={formData.image} 
                alt="Upload preview" 
                className="file-preview-img" 
              />
              <div className="file-preview-details">
                <div className="file-preview-name">{fileName || "Selected Image"}</div>
                <div className="file-preview-info">Ready to upload</div>
              </div>
              <button 
                type="button" 
                className="file-remove-btn" 
                onClick={handleRemoveFile}
              >
                Remove
              </button>
            </div>
          )}
        </div>

        <button className="submit-btn" type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Send Message"}
        </button>
      </form>
    </div>
  );
}

export default ContactForm;
