import { useState } from "react";
import Form from "../components/Form";

function Contact() {
  const [submittedData, setSubmittedData] = useState(null);

  return (
    <section className="page">
      <h1>Contact Us</h1>
      <p>Have a question about a listing or partnership? Send a note below.</p>
      <Form onSubmitSuccess={(data) => setSubmittedData(data)} />
      {submittedData && (
        <div className="success-box">
          Thanks, {submittedData.name}! Your message has been recorded.
        </div>
      )}
    </section>
  );
}

export default Contact;