import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import styles from "./Contact.module.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [statusMessage, setStatusMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);
    setStatusMessage("");

    emailjs
      .sendForm("service_xwl368n", "template_xxupd2m", e.target, "4uRoRRRpFUZhjMTd6")
      .then(
        () => {
          setStatusMessage("Thanks, your message has been sent.");
          setFormData({
            name: "",
            email: "",
            message: "",
          });
        },
        (error) => {
          console.log("Error:", error.text);
          setStatusMessage("Something went wrong. Please try again in a moment.");
        }
      )
      .finally(() => setIsSending(false));
  };

  return (
    <div className={styles.contactContainer}>
      <div className={styles.contactIntro}>
        <p className={styles.eyebrow}>Get in touch</p>
        <h1 className={styles.contactHeader}>Have a project, idea, or opportunity?</h1>
        <p>Send a note and I will get back to you as soon as I can.</p>
      </div>

      <form className={styles.contactForm} onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <label className={styles.formLabel} htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={styles.formInput}
            autoComplete="name"
            required
          />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.formLabel} htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={styles.formInput}
            autoComplete="email"
            required
          />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.formLabel} htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            className={styles.formTextarea}
            required
          />
        </div>
        <button type="submit" className={styles.formButton} disabled={isSending}>
          {isSending ? "Sending..." : "Send message"}
        </button>
        {statusMessage && <p className={styles.statusMessage}>{statusMessage}</p>}
      </form>
    </div>
  );
};

export default Contact;

