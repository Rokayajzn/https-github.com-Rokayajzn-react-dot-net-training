import React, { useState, useRef } from "react";

function RegistrationForm() {
  const [formData, setFormData] = useState({ username: "", email: "" });
  const [formErrors, setFormErrors] = useState({ username: "", email: "" });
  const [message, setMessage] = useState("");

  const usernameInputRef = useRef(null);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault(); // 🚫 prevent page reload

    let errors = { username: "", email: "" };

    // Username validation
    if (formData.username.trim().length < 5) {
      errors.username = "Username must be at least 5 characters long.";
    }

    // Email validation
    if (
      !/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(formData.email.trim())
    ) {
      errors.email = "Please enter a valid email address.";
    }

    setFormErrors(errors);

    // Show success or failure message
    if (errors.username || errors.email) {
      setMessage("❌ Please fix the errors before submitting.");
      // focus username if it has an error
      if (errors.username && usernameInputRef.current) {
        usernameInputRef.current.focus();
      }
    } else {
      setMessage("✅ Registration successful!");
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            id="username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            ref={usernameInputRef}
          />
          {formErrors.username && (
            <p style={{ color: "red" }}>{formErrors.username}</p>
          )}
        </div>

        <div>
          <label htmlFor="email">Email:</label>
          <input
            type="text"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          {formErrors.email && (
            <p style={{ color: "red" }}>{formErrors.email}</p>
          )}
        </div>

        <button type="submit">Register</button>
      </form>

      {message && <p style={{ marginTop: "10px" }}>{message}</p>}
    </>
  );
}

export default RegistrationForm;
