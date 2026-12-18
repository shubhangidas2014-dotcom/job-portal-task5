import { useState } from "react";

function Form({ onSubmitSuccess }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    setError("");
    onSubmitSuccess({ name, email, message });
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      {error && <p className="error-text">{error}</p>}

      <label>
        Name
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
        />
      </label>

      <label>
        Email
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
        />
      </label>

      <label>
        Message
        <textarea
          rows="4"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask about roles or applications..."
        />
      </label>

      <button type="submit">Send Message</button>
    </form>
  );
}

export default Form;