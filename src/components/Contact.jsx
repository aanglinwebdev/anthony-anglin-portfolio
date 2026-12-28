import { useState } from "react";
import styles from "./Contact.module.css";

const FORM_ENDPOINT = "https://formspree.io/f/xdaweakp";

function Contact() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    if (status === "sending") return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    setError("");

    for (const field of ["name", "email", "message"]) {
      const value = String(
        formData.get(field) || ""
      ).trim();

      if (!value) {
        setError("Please complete all fields.");
        setStatus("error");
        return;
      }

      formData.set(field, value);
    }

    setStatus("sending");

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        form.reset();
        setStatus("success");
      } else {
        setError(
          "Your message could not be submitted. " +
          "Please try again or contact me through LinkedIn."
        );
        setStatus("error");
      }
    } catch {
      setError(
        "A connection error occurred. " +
        "Please try again shortly."
      );
      setStatus("error");
    }
  }

  return (
    <section className={styles.contactSection}>
      <div className={styles.container}>

        <header className={styles.intro}>
          <h1>Get in Touch</h1>

          <p>
            I welcome opportunities to connect with
            recruiters, technology professionals and
            organizations seeking technical support
            and IT capabilities.
          </p>
        </header>

        <div className={styles.layout}>

          <div className={styles.formCard}>
            <h2>Send a Message</h2>

            <form
              action={FORM_ENDPOINT}
              method="POST"
              onSubmit={handleSubmit}
              aria-busy={status === "sending"}
            >
              <div className={styles.formGroup}>
                <label htmlFor="contact-name">
                  Full Name
                </label>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  maxLength={100}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="contact-email">
                  Email Address
                </label>

                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Your email address"
                  maxLength={254}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="contact-message">
                  Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  placeholder="How can I help?"
                  maxLength={3000}
                  required
                />
              </div>

              <button
                type="submit"
                className={styles.submitBtn}
                disabled={status === "sending"}
              >
                {status === "sending"
                  ? "Sending..."
                  : "Send Message →"}
              </button>

              {status === "success" && (
                <p
                  className={styles.success}
                  role="status"
                >
                  Thank you! Your message has been
                  successfully submitted.
                </p>
              )}

              {status === "error" && (
                <p
                  className={styles.error}
                  role="alert"
                >
                  {error}
                </p>
              )}

              <p className={styles.privacy}>
                Form submissions are processed through
                Formspree.
              </p>
            </form>
          </div>

          <aside className={styles.sidebar}>

            <div className={styles.infoCard}>
              <h2>Location</h2>

              <p>Mississauga, Ontario, Canada</p>

              <p className={styles.availability}>
                Open to remote opportunities and
                hybrid roles in Mississauga.
              </p>
            </div>

            <div className={styles.infoCard}>
              <h2>Professional Profiles</h2>

              <div className={styles.socialLinks}>
                <a
                  href="https://www.linkedin.com/in/anthonyanglin/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn ↗
                </a>

                <a
                  href="https://github.com/aanglinwebdev"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>
              </div>
            </div>

          </aside>
        </div>
      </div>
    </section>
  );
}

export default Contact;